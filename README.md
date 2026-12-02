
# n8n Standalone

![Node.js](https://img.shields.io/badge/Node.js-22_LTS-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![n8n](https://img.shields.io/badge/n8n-Automation-EA4B71?logo=n8n&logoColor=white)
![n8n-as-code](https://img.shields.io/badge/n8n--as--code-2.7.0-8B5CF6)
![VS Code](https://img.shields.io/badge/VS_Code-Ready-007ACC)

A lightweight, reusable, and unofficial development starter kit
for managing n8n workflows as TypeScript using n8n-as-code.

Designed to be integrated into existing n8n projects without
replacing their infrastructure, workflows, or credentials.

> This project is an independent community starter kit.
> It is not affiliated with or endorsed by n8n or n8n-as-code.

## Overview

n8n Standalone provides a standardized development environment
for developers who want to manage n8n workflows using code,
version control, and AI-assisted development tools.

The project was created after encountering dependency audit
findings, setup difficulties, and limitations in the visibility
of synchronization changes during local development.

Rather than replacing n8n-as-code, this starter kit builds on
top of it by providing a reproducible configuration, additional
utility scripts, and development conventions.

## Features

- Reusable configuration for existing n8n projects.
- Pinned n8n-as-code dependency.
- Reproducible installations through npm ci.
- Dependency overrides addressing known audit findings.
- Bidirectional workflow synchronization.
- TypeScript-based workflow management.
- Improved workflow status visibility.
- Local and remote change detection.
- Potential synchronization conflict detection.
- Shared Visual Studio Code configuration.
- Four-space indentation.
- Git-friendly development conventions.
- AI-assisted development support.
- No additional npm dependencies required for the status script.
- Compatible with independently configured n8n instances.

## Architecture

```text
┌───────────────────────────────────────┐
│              GitHub                   │
│       Version control and reviews     │
└───────────────────┬───────────────────┘
                    ↕
                Git operations
                    ↕
┌───────────────────────────────────────┐
│           Local repository            │
│                                       │
│   TypeScript workflows                │
│   Development scripts                 │
│   Editor configuration                │
│   AI development instructions         │
└───────────────────┬───────────────────┘
                    ↕
                 n8n-as-code
                 Pull / Push
                    ↕
┌───────────────────────────────────────┐
│             n8n instance              │
│                                       │
│   Workflows                           │
│   Credentials                         │
│   Executions                          │
│   Persistent storage                  │
└───────────────────────────────────────┘
```

n8n Standalone does not require a dedicated n8n instance.
It connects to an existing instance through its API.

## Project structure

```text
n8n-standar-alone/
├── .agents/
│   └── skills/
├── .github/
│   └── agents/
├── .vscode/
│   ├── extensions.json
│   ├── settings.json
│   └── tasks.json
├── scripts/
│   └── status.mjs
├── .env.example
├── .gitignore
├── AGENTS.md
├── package.json
├── package-lock.json
└── README.md
```

After connecting to an n8n instance, additional files may
be generated:

```text
├── workflows/
│   ├── .n8n-state.json
│   ├── .n8n-sync-events.jsonl
│   ├── n8n-workflows.d.ts
│   ├── tsconfig.json
│   └── example.workflow.ts
└── n8nac-config.json
```

Local synchronization state and sensitive files must
remain excluded from version control.

## Requirements

- Node.js 22 LTS, initially tested with Node.js 22.15.0.
- npm.
- Git.
- A running n8n instance.
- An n8n API key.
- Visual Studio Code (recommended).
- Docker (optional, depending on your infrastructure).

Download links:

- Node.js: https://nodejs.org/
- Git: https://git-scm.com/
- VS Code: https://code.visualstudio.com/
- Docker: https://www.docker.com/

## Installation

### 1. Integrate the starter kit

Copy the following files and directories into your
existing n8n project:

```text
.agents/
.github/
.vscode/
scripts/
.gitignore
AGENTS.md
package.json
package-lock.json
```

Copy only the relevant configuration files.

Review AI agent instructions and editor tasks before
integrating them into your project.

If your project already contains a package.json,
merge the required scripts, dependencies, and overrides
instead of replacing your existing configuration.

Keep your existing Docker Compose configuration,
environment variables, and persistent volumes.

### 2. Configure the project name

```bash
npm pkg set name="your-n8n-project"
npm install --package-lock-only
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Verify the installation

```bash
npm audit
npx n8nac --version
```

The initially tested n8n-as-code version is 2.7.0.

At the time of initial validation, npm audit reported
zero known vulnerabilities for the configured npm
dependency tree.

Audit results may change as new vulnerabilities
are disclosed.

### 5. Prepare the workflows directory

Windows PowerShell:

```powershell
New-Item -ItemType Directory -Path workflows -Force
```

Linux and macOS:

```bash
mkdir -p workflows
```

## Connect an existing n8n instance

### 1. Verify your instance

Make sure your n8n instance is running.

For example:

```text
http://localhost:5678
```

If using Docker Compose:

```bash
docker compose ps
```

An existing instance does not need to be recreated.

### 2. Generate an API key

Open the n8n web interface:

1. Navigate to Settings.
2. Open the n8n API section.
3. Generate an API key.
4. Store the key securely.

Never commit API keys to Git.

### 3. Register an environment

```bash
npx n8nac env add Dev --base-url http://localhost:5678 --workflows-path workflows
```

Replace the URL with your actual n8n instance URL.

The environment name can also be customized.

### 4. Configure authentication

Windows PowerShell 7:

```powershell
$apiKey = Read-Host "Enter your n8n API Key" -MaskInput
$apiKey | npx n8nac env auth set Dev --api-key-stdin
Remove-Variable apiKey
```

Linux and macOS (Bash):

```bash
read -rs -p "Enter your n8n API Key: " apiKey
printf '\n'
printf '%s\n' "$apiKey" | npx n8nac env auth set Dev --api-key-stdin
unset apiKey
```

### 5. Select the environment

```bash
npx n8nac env use Dev
```

### 6. Verify connectivity

```bash
npm run n8n:status
```

Existing workflows should appear in the status report.

## Workflow management

### List workflows

```bash
npm run n8n:list
```

### Check synchronization status

```bash
npm run n8n:status
```

The custom status script uses the JSON output provided
by n8n-as-code to display synchronization information
in a readable format.

Example:

```text
Workflow        Status                 Action
------------------------------------------------
Social Media    SYNCED                 NONE
Document RAG    MODIFIED_LOCALLY       PUSH
Chatbot         MODIFIED_REMOTELY      PULL
Test Workflow   CONFLICT               REVIEW

Total workflows: 4
Synced: 1
Pending pull: 1
Pending push: 1
Conflicts: 1
```

### Available statuses

| Status              | Description                     | Suggested action |
| ------------------- | ------------------------------- | ---------------- |
| SYNCED              | No detected changes             | NONE             |
| MODIFIED_LOCALLY    | Local TypeScript changes        | PUSH             |
| MODIFIED_REMOTELY   | Changes in n8n                  | PULL             |
| EXIST_ONLY_LOCALLY  | Workflow exists locally         | PUSH             |
| EXIST_ONLY_REMOTELY | Workflow exists in n8n          | PULL             |
| CONFLICT            | Potential changes on both sides | REVIEW           |

### Understanding TRACKED

The default n8n-as-code list command may display
TRACKED even when a workflow has pending changes.

TRACKED indicates that the workflow is registered
for synchronization.

Detailed information is available through:

```bash
npx n8nac list --json
```

Example:

```json
{
    "status": "TRACKED",
    "drift": {
        "local": true,
        "remote": false
    }
}
```

The included status script interprets this information
and displays a more explicit synchronization status.

This is a convenience layer over the existing
n8n-as-code functionality, not a replacement
for its synchronization engine.

### Pull a workflow

Download a workflow from n8n into the local repository:

```bash
npm run n8n:pull -- WORKFLOW_ID
```

Check the synchronization status before pulling.

### Push a workflow

Upload a local TypeScript workflow to n8n as a draft:

```bash
npm run n8n:push -- "workflows/example.workflow.ts" --draft
```

Review the changes in the n8n editor before publishing
or activating the workflow.

### Download all remote-only workflows

Windows PowerShell:

```powershell
$workflows = npx n8nac list --json | ConvertFrom-Json

foreach ($workflow in $workflows) {
    if ($workflow.status -eq "EXIST_ONLY_REMOTELY") {
        npx n8nac pull $workflow.id

        if ($LASTEXITCODE -ne 0) {
            throw "Failed to pull workflow $($workflow.id)"
        }
    }
}
```

This downloads workflows that do not yet exist locally.

### Check raw synchronization data

```bash
npx n8nac list --json
```

## Recommended development workflow

### Working from the n8n editor

1. Open your n8n instance.
2. Modify a workflow.
3. Save and test the workflow.
4. Run npm run n8n:status.
5. Pull the modified workflow.
6. Review the TypeScript changes.
7. Commit the changes to Git.

### Working from TypeScript

1. Open the corresponding workflow file.
2. Modify the TypeScript code.
3. Save the file.
4. Run npm run n8n:status.
5. Push the workflow as a draft.
6. Review and test the workflow in n8n.
7. Commit the changes to Git.

### Collaboration with Git

```bash
git switch main
git pull origin main
git switch -c feat/workflow-improvement
```

After completing and testing the changes:

```bash
git status
git diff
git add workflows/
git diff --cached
git commit -m "feat: improve workflow processing"
git push -u origin feat/workflow-improvement
```

Create a Pull Request for review before merging
into the main branch.

Git synchronization and n8n synchronization are
independent operations.

Always check both when working collaboratively.

## Dependency management

The project includes a pinned n8n-as-code dependency
and npm overrides targeting dependency audit findings
encountered during initial setup.

The initially tested overrides include:

| Dependency        | Override |
| ----------------- | -------- |
| minimatch         | 11.0.8   |
| uuid              | 11.1.1   |
| zod               | 4.6.6    |
| @hono/node-server | 2.1.6    |

Refer to package.json and package-lock.json for
the actual dependency configuration.

These overrides are maintained independently
from the upstream n8n-as-code project.

Some overrides may introduce major-version changes.
Compatibility must be reevaluated when updating
dependencies or using additional features.

Always run:

```bash
npm ci
npm audit
npm run n8n:status
```

Do not blindly run:

```bash
npm audit fix --force
```

Test workflow synchronization before accepting
dependency upgrades.

Zero reported npm vulnerabilities does not guarantee
that the application or the n8n instance is secure.

## VS Code configuration

The included editor configuration promotes consistent
development practices:

- Four-space indentation.
- Spaces instead of tabs.
- UTF-8 encoding.
- LF line endings.
- Consistent code formatting.
- Shared development tasks.
- Recommended extensions.

Automatically generated files may retain the
formatting used by their respective tools.

Avoid unrelated formatting changes in workflow files.

### VS Code tasks

Open the Command Palette:

```text
Ctrl + Shift + P
```

Select:

```text
Tasks: Run Task
```

Available tasks may include:

- Start n8n.
- Stop n8n.
- View Docker logs.
- Check workflow changes.
- Pull a workflow.
- Push a workflow.
- Audit dependencies.

Docker tasks assume that the target repository
contains a compatible Docker Compose configuration.

## AI-assisted development

The starter kit includes optional agent configuration
and development instructions.

These can assist compatible AI development tools
when reviewing, creating, or modifying n8n workflows.

Review the included skills, agent definitions,
and AGENTS.md before using them.

AI-generated workflow changes must be reviewed
and tested before deployment.

AI agents should not receive unrestricted access
to production credentials or sensitive workflows.

## Security

Never commit:

- API keys.
- Access tokens.
- Private keys.
- Environment files containing secrets.
- Local credentials.
- Database files.
- Persistent Docker data.
- Local synchronization state.
- Sensitive workflow data.
- Execution logs.

Review n8nac-config.json before committing it.

It may be shared when it contains only non-sensitive
project configuration.

Do not hardcode credentials in TypeScript workflows
or HTTP Request node parameters.

Use the credential management system provided by n8n.

## Compatibility

The initial configuration was validated using:

| Component        | Tested configuration |
| ---------------- | -------------------- |
| Operating system | Windows              |
| Node.js          | 22.15.0              |
| n8n-as-code      | 2.7.0                |
| Environment      | Docker-hosted n8n    |
| Editor           | Visual Studio Code   |
| Shell            | PowerShell           |

Other environments may work but have not yet been
fully validated.

This starter kit is intended to support different
n8n projects, not to guarantee compatibility with
every version or deployment configuration.

## Troubleshooting

### TRACKED does not indicate pending changes

Use the custom status command:

```bash
npm run n8n:status
```

### Workflow not found on remote

Check the workflow ID:

```bash
npm run n8n:list
```

Workflow identifiers are case-sensitive.

### Projects API unavailable or restricted

Some n8n configurations may restrict access
to project-related API endpoints.

n8n-as-code may use the Personal project as
a fallback.

Verify whether list, pull, and push operations
still work before changing your configuration.

### Authentication failed

Verify:

- The n8n instance is running.
- The instance URL is correct.
- The API key is valid.
- The intended environment is selected.

### Conflicting changes

Do not immediately force a pull or push.

Back up both versions, review the differences,
and decide which modifications should be retained.

### Existing workflows are not visible

Check that the correct environment is selected
and that the workflows directory is configured
correctly.

## Project status

- [X] Reproducible npm installation.
- [X] Initial dependency audit.
- [X] Workflow listing.
- [X] Workflow pull.
- [X] Workflow push.
- [X] Local modification detection.
- [X] Remote modification detection.
- [X] Custom synchronization status command.
- [X] Connection to multiple independent n8n projects.
- [ ] Full synchronization conflict validation.
- [ ] Automated integration tests.
- [ ] Cross-platform testing.
- [ ] Continuous integration.
- [ ] Expanded compatibility testing.

## Roadmap

- Automated installation scripts.
- Cross-platform setup commands.
- Improved terminal output.
- Workflow synchronization tests.
- Safer conflict resolution utilities.
- Automated dependency checks.
- Reusable GitHub Actions.
- Improved development documentation.

## Contributing

Contributions, suggestions, and bug reports are welcome.

For issues related specifically to this starter kit,
open an issue in this repository.

For confirmed issues in n8n-as-code itself, consider
reporting them to the upstream project with a
minimal reproducible example.

When submitting changes:

- Keep commits focused.
- Document relevant changes.
- Test workflow synchronization.
- Do not include credentials.
- Respect upstream licenses and attribution.

## Acknowledgements

This project builds on the work of the following projects:

### n8n-as-code

Created by Etienne Lescot and its contributors.

- Repository: https://github.com/EtienneLescot/n8n-as-code
- Documentation: https://n8nascode.dev/
- License: MIT

### n8n

The workflow automation platform used by this starter kit.

- Website: https://n8n.io/
- Repository: https://github.com/n8n-io/n8n
- Documentation: https://docs.n8n.io/

Special thanks to the maintainers and contributors
of these projects for their work.

n8n Standalone is intended to complement these tools
and improve the development experience.

## License

The upstream n8n-as-code project is distributed under
the MIT License.

Third-party components retain their respective
licenses and copyright notices.

See the accompanying license files for applicable
license terms.

---

Built for developers who want reproducible,
maintainable, and collaborative n8n projects.
