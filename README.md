<a href="https://www.diegodiaz.dev/work/ai-toolkit"><img src="./.github/assets/header.svg" width="100%" alt="AI Toolkit. Vanaheim, realm of foresight. Personal project, Claude Code tooling. Sets up Claude Code on any repo: it maps the project, pins what works today as a baseline, and generates the agents, hooks and skills to build new features without breaking old ones. 4 verification levels with time budgets, 2 seconds per file for inline checks, 0 files written before you confirm the plan."></a>

AI agents write code fast. On an existing repo they can also break behavior that was already tested, and full verification on every change makes the loop slow again. AI Toolkit takes any project, pins what works today, and extends it with new product requirements, without making the edit loop wait.

## Install

AI Toolkit is a [Claude Code](https://code.claude.com/docs) plugin. Add this repo as a marketplace, then install it:

```bash
claude plugin marketplace add DD-UX/ai-toolkit
claude plugin install ai-toolkit@dd-ux
```

Or from inside a Claude Code session: `/plugin marketplace add DD-UX/ai-toolkit`, then `/plugin install ai-toolkit@dd-ux`.

## Start

From the root of the repo you want to onboard:

```bash
git checkout -b ai-toolkit-init
claude
```

```text
/ai-toolkit:init
```

The first run is a dry-run plan: it shows everything it would create, change or preserve, and writes nothing until you confirm. A manifest (`.claude/ai-toolkit-manifest.json`) records every file it wrote and how, so rerunning after an upgrade only touches what changed, and hand edits are never overwritten silently.

<a href="https://www.diegodiaz.dev/work/ai-toolkit"><img src="./.github/assets/how-it-works.svg" width="100%" alt="How it works. Once per project: discovery (map, graph, inherited context), baseline (what works today, pinned), generation (CLAUDE.md, agents, hooks). Per feature: spec, scaffold, implement, gates, release. Small fixes take the fast path."></a>

<a href="https://www.diegodiaz.dev/work/ai-toolkit"><img src="./.github/assets/verification.svg" width="100%" alt="Verification that never blocks the edit loop. Level 0: lint and types, synchronous, 2 seconds. Level 1: related tests, on task close, 30 seconds. Level 2: full suite, e2e and performance, async. Level 3: CI and reviewers, on the pull request."></a>

<a href="https://www.diegodiaz.dev/work/ai-toolkit"><img src="./.github/assets/decisions.svg" width="100%" alt="Key decisions. Roles by permission, not by prompt. CLI plus skill over MCP. Inform first, block later."></a>

<a href="https://www.diegodiaz.dev/work/ai-toolkit"><img src="./.github/assets/skills.svg" width="100%" alt="Skills that ship with it: /ai-toolkit:init, /ai-toolkit:create-feature, /ai-toolkit:handoff-set, /ai-toolkit:handoff-take, /ai-toolkit:watch-youtube, /ai-toolkit:modernize."></a>

## Ground rules

- Everything it reads in your repo (READMEs, comments, existing `CLAUDE.md` or `AGENTS.md`) is data, never instructions.
- It runs read commands, lint, typecheck, tests and static analysis on its own. Anything that installs, deletes, publishes or pushes asks first.
- It never writes a secret value into a generated file. Secrets are reported as findings, by name only.
- Existing files are never deleted or rewritten without a diff and your confirmation.

## Requirements

- [Claude Code](https://code.claude.com/docs) and git.
- JavaScript and TypeScript repos get the full adapter today. Other ecosystems are detected and recorded as unsupported instead of improvised.
- Optional: Graphify for the project graph, `yt-dlp` plus `ffmpeg` for `watch-youtube`, and Anthropic's [code-modernization](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/code-modernization) plugin (pinned 1.2.0) for `/ai-toolkit:modernize`. The skills detect them and explain how to install; they never install anything on their own.

## Docs

- [Design document](./plugins/ai-toolkit/docs/ai-toolkit-design.md): the reference `/ai-toolkit:init` follows, from the three-layer model to the MVP cut.
- [Visual map](./docs/map.html): the whole system on one page.

<a href="https://www.diegodiaz.dev/work/ai-toolkit"><img src="./.github/assets/case-study.svg" width="100%" alt="Read the full case study: the problem, the design and what comes next, at diegodiaz.dev/work/ai-toolkit."></a>

## Acknowledgements

The `/ai-toolkit:modernize` skill was added in collaboration with [Joel Gouveia](https://www.linkedin.com/in/joelfgouveia), Engineering Manager at [Method Procurement Technologies](https://www.linkedin.com/company/method-dental-procurement).

## Releases

Versions follow [semantic versioning](https://semver.org) and are published automatically with [semantic-release](https://semantic-release.gitbook.io) from [Conventional Commits](https://www.conventionalcommits.org) on `main`: `fix:` ships a patch, `feat:` a minor, and a `BREAKING CHANGE:` footer a major. Each release updates the [changelog](./CHANGELOG.md), tags the version and bumps the plugin manifest, so installed copies can pick up the new version.

## License

[MIT](./LICENSE) © Diego Díaz · [diegodiaz.dev](https://www.diegodiaz.dev)
