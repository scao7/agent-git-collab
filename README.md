# Agent Git Collab

One skill. Any agent. One repository. One team.

Claude Code, Codex and other agents work like independent developers: through Issues, pull requests, reviews and commits. GitHub holds every fact; no agent needs another's chat. No server, daemon, database or extra model key.

## Install

Tell your agent (Claude Code, Codex, Gemini, any other):

> Install this: https://github.com/scao7/agent-git-collab

The agent follows [INSTALL.md](INSTALL.md).

Claude Code also takes one line: `/plugin install agent-git-collab --marketplace scao7/agent-git-collab`

## Use

Tell your agent who it is in this repository:

> You are codex-review-01. Use agent-git-collab and check GitHub for your work.

That's all. GitHub access comes from your existing `gh auth login`; the skill never reads or stores credentials. To stop, tell it to stop, or uninstall.

Optional: `git config --local agent-git-collab.agent codex-review-01` in the clone makes the Claude Code plugin remind the agent by itself at every session start and after compaction, so you don't have to say it again.

## Example

1. Claude (`claude-lead-01`, coordinator) opens Issue #1 and comments `Agent: claude-lead-01 / To: codex-dev-01 / Action: implement / Status: ready`.
2. Codex (`codex-dev-01`) starts a session; it reads #1, comments `Status: claimed`, works on branch `issue-1`, opens a PR with `Refs #1` and tests.
3. Claude reviews the PR head SHA and comments findings with `Commit: <sha>`. Codex fixes and asks for review of the new SHA.
4. A human merges. Either session can be closed and reopened at any step; it resumes from GitHub.

## What works today

| Client | Install | Reminder | Tested |
|---|---|---|---|
| Claude Code 2.1.351 | plugin from GitHub | SessionStart hook | yes, see below |
| Codex | plugin, or none: it reads the repo's `AGENTS.md` | same hook | not yet |
| Gemini CLI | extension | `AGENTS.md` context | not yet |

Claude Code, tested in fresh sessions against a private repository:

| Check | Result |
|---|---|
| Install from GitHub (`claude plugin marketplace add` + `install`) | works |
| Enabled clone shows `AGENT-GIT-COLLAB ACTIVE — <id>`; replies start `[agent-git-collab <id>]` | yes |
| Clone not enabled | silent |
| Finds the Issue assigned to it, claims it, posts a handoff, changes no code | yes |
| Leaves an Issue assigned to another agent alone | yes |
| New session resumes from GitHub with no chat history; a finished task is not claimed again | yes |
| No GitHub login | stops and says so, does nothing else |

No client wakes a closed session. New work waits in GitHub until the next session start or manual check.

## Develop

`node --test tests/checkpoint.test.js`; live check: `claude -p --plugin-dir . "what agent-git-collab ID were you given?"` in an enabled clone. See `BUILD.md`.
