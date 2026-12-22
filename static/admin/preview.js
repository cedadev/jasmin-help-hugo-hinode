(() => {
  const escapeHtml = (value) =>
    String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  const parseArgs = (source) => {
    const args = { positional: [] };
    const tokens = source.match(/"[^"]*"|'[^']*'|\S+/g) || [];

    tokens.forEach((token) => {
      const separator = token.indexOf('=');
      if (separator > 0 && /^[\w-]+=/.test(token)) {
        const key = token.slice(0, separator);
        const value = token.slice(separator + 1).replace(/^['"]|['"]$/g, '');
        args[key] = value;
      } else {
        args.positional.push(token.replace(/^['"]|['"]$/g, ''));
      }
    });

    return args;
  };

  const safeUrl = (value, image = false) => {
    if (!value) {
      return '#';
    }

    const url =
      /^[a-z][a-z\d+.-]*:/i.test(value) || value.startsWith('/') || value.startsWith('#')
        ? value
        : `/${value}`;
    try {
      const parsed = new URL(url, window.location.origin);
      const allowedProtocols = image ? ['http:', 'https:'] : ['http:', 'https:', 'mailto:', 'tel:'];
      return allowedProtocols.includes(parsed.protocol) ? url : '#';
    } catch {
      return '#';
    }
  };

  const getHref = (args) => args.href || args.url || args.name || args.positional[0] || '#';

  const renderReference = (args) => {
    const target = args.path || args.ref || args.positional[0] || '';
    if (!target || target === '/') {
      return '/';
    }

    if (target.startsWith('#') || target.startsWith('/')) {
      return target;
    }

    const suffixIndex = target.search(/[?#]/);
    const path = suffixIndex < 0 ? target : target.slice(0, suffixIndex);
    const suffix = suffixIndex < 0 ? '' : target.slice(suffixIndex);
    const normalized = path
      .replace(/^docs\//, '')
      .replace(/^\/+|\/+$/g, '')
      .replace(/\.md$/, '');
    return `/docs/${normalized ? `${normalized}/` : ''}${suffix}`;
  };

  const renderMarkdown = (source, depth = 0) => {
    if (depth > 8) {
      return '<p class="hinode-preview-shortcode">Nested shortcode preview limit reached</p>';
    }

    let markdown = String(source || '');
    const placeholders = [];
    let nextPlaceholder = 0;

    const store = (html, block = false) => {
      const token = `HINODECMSPREVIEWTOKEN${nextPlaceholder++}END`;
      placeholders.push({ token, html, block });
      return block ? `\n\n${token}\n\n` : token;
    };

    const renderInline = (value) => window.marked.parseInline(value || '');
    const paired = (name, callback) => {
      const expression = new RegExp(
        `\\{\\{<\\s*${name}\\b([^>]*)>\\}\\}([\\s\\S]*?)\\{\\{<\\s*\\/\\s*${name}\\s*>\\}\\}`,
        'gi',
      );
      markdown = markdown.replace(expression, (_match, rawArgs, inner) =>
        callback(parseArgs(rawArgs), inner),
      );
    };

    markdown = markdown.replace(
      /(^|\n)(`{3,}|~{3,})[^\n]*\n[\s\S]*?\n\2[ \t]*(?=\n|$)/g,
      (match, prefix) => `${prefix}${store(window.marked.parse(match.trim()), true)}`,
    );

    paired('command', (args, inner) => {
      const shell = args.shell || 'bash';
      const prompts = { bash: '$', powershell: 'PS>', sql: 'sql>' };
      const prompt = args.prompt || prompts[shell] || '$';
      const prefix =
        shell === 'bash' && args.user && args.host
          ? `[${args.user}@${args.host}] ${prompt}`
          : prompt;
      const lines = inner.trim().split(/\r?\n/).map((line) => {
        const trimmed = line.trim();
        if (trimmed.startsWith('(out)')) {
          return `<span class="line command-output"><span class="cl">${escapeHtml(trimmed.slice(5).trimStart())}</span></span>`;
        }
        return `<span class="line"><span class="command-line-prompt">${escapeHtml(prefix)}</span><span class="cl">${escapeHtml(trimmed)}</span></span>`;
      });
      return store(
        `<div class="command syntax-highlight mb-3"><pre class="mb-0"><code>${lines.join('\n')}</code></pre></div>`,
        true,
      );
    });

    markdown = markdown.replace(/(`+)([^`\n]+?)\1/g, (match) =>
      store(window.marked.parseInline(match)),
    );

    paired('alert', (args, inner) => {
      const color = args.color || args['alert-type'] || args.alertType || 'info';
      const allowedColors = [
        'primary',
        'secondary',
        'success',
        'danger',
        'warning',
        'info',
        'light',
        'dark',
      ];
      const safeColor = allowedColors.includes(color) ? color : 'info';
      return store(
        `<div class="d-flex alert alert-${safeColor}"><div class="flex-grow-1 my-auto">${renderMarkdown(inner, depth + 1)}</div></div>`,
        true,
      );
    });

    paired('table', (_args, inner) => store(renderMarkdown(inner, depth + 1), true));

    markdown = markdown.replace(/\{\{<\s*image\b([^>]*)>\}\}/gi, (_match, rawArgs) => {
      const args = parseArgs(rawArgs);
      const sourcePath = args.src || args.url || args.positional[0] || '';
      const imagePath = safeUrl(sourcePath, true);
      const caption = args.caption || args.title || '';
      const image = `<img class="figure-img img-fluid" src="${escapeHtml(imagePath)}" alt="${escapeHtml(args.title || caption)}">`;
      return store(
        `<figure class="figure">${image}${caption ? `<figcaption class="figure-caption">${escapeHtml(caption)}</figcaption>` : ''}</figure>`,
        true,
      );
    });

    paired('link', (args, inner) =>
      store(`<a href="${escapeHtml(safeUrl(getHref(args)))}">${renderInline(inner.trim())}</a>`),
    );
    paired('button', (args, inner) => {
      const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];
      const color = colors.includes(args.color) ? args.color : 'primary';
      return store(
        `<a class="btn btn-${color}" href="${escapeHtml(safeUrl(getHref(args)))}">${renderInline(inner.trim())}</a>`,
      );
    });
    paired('mark', (_args, inner) => store(`<mark>${renderInline(inner.trim())}</mark>`));
    paired('kbd', (_args, inner) => store(`<kbd>${renderInline(inner.trim())}</kbd>`));
    paired('abbr', (args, inner) =>
      store(`<abbr title="${escapeHtml(args.title || args.name || '')}">${renderInline(inner.trim())}</abbr>`),
    );

    markdown = markdown.replace(
      /\{\{%\s*ref\b([^%]*)%\}\}|\{\{<\s*ref\b([^>]*)>\}\}/gi,
      (_match, percentArgs, angleArgs) => safeUrl(renderReference(parseArgs(percentArgs || angleArgs))),
    );

    markdown = markdown.replace(/\{\{<\s*icon\b([^>]*)>\}\}/gi, (_match, rawArgs) => {
      const args = parseArgs(rawArgs);
      const icon = [args.positional[0], args.positional[1]].filter(Boolean).join(' ');
      return store(
        `<span class="hinode-preview-icon">Icon: ${escapeHtml(icon || 'Hinode')}</span>`,
      );
    });

    markdown = markdown.replace(
      /\{\{[%<]\s*\/?[\w-]+[\s\S]*?[%>]\}\}/g,
      (match) =>
        store(`<span class="hinode-preview-shortcode">${escapeHtml(match)}</span>`),
    );

    let html = window.marked.parse(markdown, { gfm: true });
    placeholders.forEach(({ token, html: replacement, block }) => {
      if (block) {
        html = html.replace(new RegExp(`<p>\\s*${token}\\s*<\\/p>`, 'g'), replacement);
      }
      html = html.split(token).join(replacement);
    });

    return window.DOMPurify.sanitize(html);
  };

  const DocPreview = createClass({
    render() {
      const data = this.props.entry.get('data');
      const title = data.get('title') || 'Untitled';
      const description = data.get('description');
      const body = data.get('body') || '';

      return h(
        'main',
        { className: 'container py-4' },
        h(
          'p',
          { className: 'hinode-preview-note' },
          'Approximate preview: common shortcodes are emulated in the browser; Hugo templates and reference resolution are not run.',
        ),
        h('h1', {}, title),
        description && h('p', { className: 'lead' }, description),
        h('div', {
          className: 'content',
          dangerouslySetInnerHTML: { __html: renderMarkdown(body) },
        }),
      );
    },
  });

  CMS.registerPreviewStyle('/css/main.css');
  CMS.registerPreviewStyle('/admin/preview.css');
  [
    'docs-general',
    'batch-computing',
    'data-transfer',
    'for-cloud-tenants',
    'getting-started',
    'interactive-computing',
    'long-term-archive-storage',
    'mass',
    'short-term-project-storage',
    'software-on-jasmin',
    'uncategorized',
    'workflow-management',
  ].forEach((collection) => CMS.registerPreviewTemplate(collection, DocPreview));
})();
