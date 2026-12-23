---
title: Jaspy Software Environments (Python 3, R and other tools)
description: Jaspy Software Environments (Python 3, R and other tools)
slug: jaspy-envs
aliases: /article/4729-jaspy-envs
weight: null
tags: []
---

{{<alert alert-type="danger">}}
Important changes took place in September 2024 affecting what software can be used on JASMIN.
Please read [this announcement](https://www.ceda.ac.uk/news/updates/2024/2024-08-29-important-software-changes-autumn/) carefully.

The information below **has** been updated in line with this announcement.
{{</alert>}}

This page provides details of the "Jaspy" software environments that provide
access to Python 3, R and a range of other tools on JASMIN.

## Overview

Jaspy is a toolkit for managing and deploying Conda environments that include
Python, R and other packages. Jaspy is used to provide software environments
of common packages on the scientific analysis servers and LOTUS cluster on
JASMIN.

One advantage of Jaspy is that multiple environments can co-exist on the same
platform. This allows us to retain previous environments and provide new ones
simultaneously. This may be particularly useful for scientists undertaking
long-running studies that require a consistent software environment to ensure
reproducibility and continuity.

## Working with Jaspy environments

### Quickstart for Python 3 environment

If you want to get on, you can select a Jaspy environment to "activate". This
means that once you have run these commands then the various tools and
libraries will be available in your current session.

{{<command user="user" host="sci-vm-02">}}
module load jaspy
{{</command>}}

### Activating the environment in scripts

If you want a particular script to activate a Jaspy environment then add the
"module" command to it, e.g.:

```bash
#!/bin/bash
module load jaspy
python do-something.py
```

### Setting your profile to always use a Jaspy environment

If you want all your JASMIN sessions to use a particular Jaspy environment
then you can add the `module load jaspy` command to your `$HOME/.bashrc` file.
In order to avoid issues with using "module load" on
unsupported servers, please wrap the call in an "if" clause, such as:

```bash
if [[ $(hostname) =~ ^(sci-vm-|cylc|host)[0-9]+\. ]] ; then
    module load jaspy
fi
```

(Note: this pattern is also valid for the physical sci nodes, because they were LOTUS nodes which have been
repurposed for interactive use.)

## Discover which environments are available

You can list the currently available Jaspy environments using:

{{<command user="user" host="sci-vm-02">}}
module avail jaspy
{{</command>}}

This lists all jaspy modules (i.e. environments) that can be loaded.

### Jaspy Python (plus other tools) environments

The packages available in the Jaspy environments can be found by searching the
GitHub repository where the Conda environment files are defined. This table
lists all the Jaspy Python 3 environments provided on JASMIN and specifies
the current (default) version.

Jaspy Python Environment |  Versioned list of software packages |  Default? |  Comments / Issues
---|---|---|---
jaspy/3.11/v20240815 | [List of packages including versions](https://github.com/cedadev/ceda-jaspy-envs/blob/main/environments/py3.12/mf3-25.3.0-3/jaspy3.12-mf3-25.3.0-3-v20250704/final-spec.yml) | until 2027-01-15 | [Release notes](https://github.com/cedadev/ceda-jaspy-envs/releases/tag/jaspy3.12_v20250704)
jaspy/3.14/v20261214 | [List of packages including versions](https://github.com/cedadev/ceda-jaspy-envs/blob/main/environments/py3.14/mf3-26.9.4-2/jaspy3.14-mf3-26.9.4-2-v20261214/final-spec.yml) | from 2027-01-15  | [Release notes](https://github.com/cedadev/ceda-jaspy-envs/releases/tag/jaspy3.14_v20261214)
{.table .table-striped}

### JasML Python (plus other tools) environments for machine learning

The JasML enviroments are based on Jaspy but add extra Python packages relevant to machine learning.
This table lists all the Jaspy Python 3 environments provided on JASMIN and specifies
the current (default) version.

JasML Python Environment |  Versioned list of software packages |  Default? |  Comments / Issues
---|---|---|---
jasml/3.13/v20261214 | [List of packages including versions](https://github.com/cedadev/ceda-jaspy-envs/blob/main/environments/py3.14/mf3-26.9.4-2/jasml3.13-mf3-26.9.4-2-v20261214/final-spec.yml) | YES | [Release notes](https://github.com/cedadev/ceda-jaspy-envs/releases/tag/jaspy3.14_v20261214)

{.table .table-striped}

### Jaspy Python 2.7 (plus other tools) environments

Python 2.7 environments are no longer supported.

### JasR R environments

Environments for the "R" programming language are packaged into separate
software environments, known as "JasR". This table lists all the Jaspy R
environments provided on JASMIN and specifies the current (default) version.

Jaspy R Environment ("JasR") |  Versioned list of software packages|  Default? |  Comments / Issues
---|---|---|---
jasr/4.4/v20250704  |  [List of packages including versions](https://github.com/cedadev/ceda-jaspy-envs/blob/main/environments/r4.4/mf3-23.11.0-0/jasr4.4-mf3-23.11.0-0-v20250704/final-spec.yml)| No               | [Release notes](https://github.com/cedadev/ceda-jaspy-envs/releases/tag/jaspy3.12_v20250704)
jasr/4.4/v20250902  |  [List of packages including versions](https://github.com/cedadev/ceda-jaspy-envs/blob/main/environments/r4.4/mf3-23.11.0-0/jasr4.4-mf3-23.11.0-0-v20250902/final-spec.yml)| No               | [Release notes](https://github.com/cedadev/ceda-jaspy-envs/releases/tag/jasr4.4_v20250902)
jasr/4.4/v20251122  |  [List of packages including versions](https://github.com/cedadev/ceda-jaspy-envs/blob/main/environments/r4.4/mf3-23.11.0-0/jasr4.4-mf3-23.11.0-0-v20251122/final-spec.yml)| until 2027-01-15 | [Release notes](https://github.com/cedadev/ceda-jaspy-envs/releases/tag/jasr4.4_v20251122)
jasr/4.5/v20261217  |  [List of packages including versions](https://github.com/cedadev/ceda-jaspy-envs/blob/main/environments/r4.5/mf3-26.9.4-2/jasr5.1-mf3-26.9.4-2-v20261217/final-spec.yml)| from 2027-01-15  | [Release notes](https://github.com/cedadev/ceda-jaspy-envs/releases/tag/jaspy3.14_v20261214)
{.table .table-striped}

The available R environments can be listed with:

{{<command user="user" host="sci-vm-02">}}
module avail jasr
{{</command>}}

## Understanding versioning with Jaspy/JasR

Jaspy environments are labelled as "jaspy/&#60;python_version>/<release>". The
environment is selected and activated using the "module load" command:

{{<command user="user" host="sci-vm-02">}}
module load jaspy/3.14/v20261214
{{</command>}}

However, if you wish to get the latest environment for a given Python version
you can omit the "<release>", as follows:

{{<command user="user" host="sci-vm-02">}}
module load jaspy/3.10
{{</command>}}

And if you just want the most up-to-date Python you can even omit the
`<python_version>`, as follows:

{{<command user="user" host="sci-vm-02">}}
module load jaspy
{{</command>}}

{{<alert alert-type="info" >}}
If you choose to omit the `<release>` and `<python_version>`
components then it is important to be aware that the resulting environment may
differ over time. For continuity, you ay wish to use the full
environment specification.
{{< /alert >}}

## How Jaspy works: managing Python and non-Python packages using conda

[Jaspy](https://github.com/cedadev/jaspy-manager) is a framework for managing
multiple Python (and other) environments simultaneously on a single platform.
It was created in order to meet the requirements tabulated below.

**Requirement** |  **Details** |  **Jaspy solution** |  **Further info**
---|---|---|---
Reproducibility  | 1. Generate a specific set of packages and versions from a generic set of requirements. | 1. Conda has a powerful package-management workflow:<br>a. Begin with a minimal set of package/version requirements.<br>b. Generate a consistent environment.<br>c. Provide a detailed description of all exact packages/versions in the environment.|  Conda: [https://docs.conda.io](https://docs.conda.io/)  jaspy-manager: <https://github.com/cedadev/jaspy-manager/blob/master/README.md>  CEDA jaspy environments: <https://github.com/cedadev/ceda-jaspy-envs>
Documentation  |  Provide an appropriate level of documentation detailing which software packages exist in each release.  |  We use Conda "environment files" to build the environments. These list the packages and versions and are stored in public GitHub repositories, so each environment is documented as a collection of packages/versions.  |  See: <https://github.com/cedadev/jaspy-manager/blob/master/README.md>  Example package list: <https://github.com/cedadev/ceda-jaspy-envs/blob/master/environments/py3.7/m3-4.5.11/jaspy3.7-m3-4.5.11-r20181219/packages.txt>
Multiple simultaneous environments  |  Allow multiple, but separate, software environments to co-exist on a single operating system.  |  Conda is designed to allow multiple environments to co-exist. Within jaspy it is possible to document each environment. Therefore, multiple environments can be deployed on one system. Key advantages are:<br>- Supporting multiple versions of Python and side-by-side.<br>- Releasing an update to an environment as a "pre-release" so that users can adapt their code and test it whilst still having access to the "current" (production) environment.|
Manageability  |  Provide tools to easily construct, test, deploy, document and reproduce software environments.  |  Jaspy builds upon a set of excellent Conda command-line tools that simplify the package management process. Jaspy wraps the Conda functionality so that command-line tools can be used to build, test, deploy and distribute Conda environments for use by our community.  |
{.table .table-striped}

## Updates and tracking of Jaspy/JasR environments

### History of environments on JASMIN

Please see the [Jaspy Python (and other tools) environments](#jaspy-python-plus-other-tools-environments) section
above for information about releases on JASMIN.

### Which environment is "current"?

Please refer to the [Jaspy Python (and other tools) environments](#jaspy-python-plus-other-tools-environments) section
above for information about the current release on JASMIN.

## Citing Jaspy environments

### Can I cite a jaspy (conda) environment?

We do not yet have an agreed approach for citing a Jaspy environment. However,
you can refer to the environment description URLs given in the table above.
These provide a definitive list of the software packages, their versions and
other information.

## Requesting updates to a Jaspy environment

If you would like us to add a new package, or an updated version, to the Jaspy
environments on JASMIN then please use one of the following approaches:

1. Contact the JASMIN helpdesk with the subject: "Request for Jaspy update: <package name>"
2. Get a GitHub account and add an issue to the `ceda-jaspy-envs` repository at:
3. <https://github.com/cedadev/ceda-jaspy-envs/issues/new>

## Conda method of "activating" Jaspy environments

Jaspy environments can also be activated in a more traditional way using
the standard conda approach, for example:

List the available environments:

{{<command>}}
conda info --envs
(out)# conda environments:
(out)#
(out)base                  \*  /apps/jasmin/jaspy/miniforge_envs/jaspy3.11/mf3-23.11.0-0
(out)jaspy3.11-mf3-23.11.0-0-v20240302     /apps/jasmin/jaspy/miniforge_envs/jaspy3.11/mf3-23.11.0-0/envs/jaspy3.11-mf3-23.11.0-0-v20240302
(out)jaspy3.11-mf3-23.11.0-0-v20240508     /apps/jasmin/jaspy/miniforge_envs/jaspy3.11/mf3-23.11.0-0/envs/jaspy3.11-mf3-23.11.0-0-v20240508
(out)jaspy3.11-mf3-23.11.0-0-v20240815     /apps/jasmin/jaspy/miniforge_envs/jaspy3.11/mf3-23.11.0-0/envs/jaspy3.11-mf3-23.11.0-0-v20240815
{{</command>}}

Select one of them, e.g. `jaspy3.11-mf3-23.11.0-0-v20240302` and set up to activate it:

{{<command>}}
export PATH=/apps/jasmin/jaspy/miniforge_envs/jaspy3.11/mf3-23.11.0-0/envs/jaspy3.11-mf3-23.11.0-0-v20240302:$PATH
source activate
conda activate jaspy3.11-mf3-23.11.0-0-v20240302
{{</command>}}

Prompt changes to:

{{<command prompt="(jaspy3.11-mf3-23.11.0-0-v20240302) user@host:~$">}}
#
{{</command>}}

This has the same result as the `module load` approach. The naming of the
environment identifiers includes the "miniforge" version used to generate the
environment. The `module load` approach is recommended as the standard method
for activating Jaspy environments.

## Using Jaspy beyond JASMIN

Jaspy is a versatile and generic tool for managing multiple conda
environments. The code is open source, and more information is available at:

<https://github.com/cedadev/jaspy-manager>
