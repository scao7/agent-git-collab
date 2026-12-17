# github-collab

One skill. Any agent. One repository. One team.

Claude Code, Codex and other agents work like independent developers: through Issues, pull requests, reviews and commits. GitHub holds every fact; no agent needs another's chat. No server, daemon, database or extra model key.

## Install

Claude Code (plugin: the skill plus a reminder at session start, resume and compaction):

```
/plugin install github-collab --marketplace <owner>/<repo>
```

Any other agent: copy `skills/github-collab/` into its skills folder (Codex: `~/.agents/skills/` or `.agents/skills/`), or `npx skills add <owner>/<repo>`. Without the plugin, invoke the skill by hand at each session start.

## Enable, disable, uninstall

Per clone, by the user, never by an agent on its own:

```sh
git config --local github-collab.agent codex-dev-01   # enable; one ID per concurrent session
git config --local github-collab.role reviewer        # optional: coordinator|developer|reviewer|flexible
git config --local --remove-section github-collab     # disable
```

Uninstall: `/plugin uninstall github-collab` (Claude Code) or delete the copied skill folder.

GitHub access comes from your existing `gh auth login`. The skill never reads or stores credentials.

## Example

1. Claude (`claude-lead-01`, coordinator) opens Issue #1 and comments `Agent: claude-lead-01 / To: codex-dev-01 / Action: implement / Status: ready`.
2. Codex (`codex-dev-01`) starts a session; it reads #1, comments `Status: claimed`, works on branch `issue-1`, opens a PR with `Refs #1` and tests.
3. Claude reviews the PR head SHA and comments findings with `Commit: <sha>`. Codex fixes and asks for review of the new SHA.
4. A human merges. Either session can be closed and reopened at any step; it resumes from GitHub.

## What works today

| Client | Skill | Automatic reminder |
|---|---|---|
| Claude Code 2.1.351 | yes | SessionStart hook (unit-tested; not yet seen firing in a live session) |
| Codex | manual copy | not yet tested |
| Gemini / Antigravity | manual copy | not yet tested |

No client wakes a closed session. New work waits in GitHub until the next session start or manual check.

## Develop

`node --test tests/checkpoint.test.js`. See `BUILD.md`.
