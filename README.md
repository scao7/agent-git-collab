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

## Update

Updates ship by pushing to `main` with a new version number. Each machine pulls them itself:

| Client | Update |
|---|---|
| Claude Code | `/plugin` → Marketplaces → agent-git-collab → Enable auto-update (then it updates at every start). By hand: `claude plugin marketplace update agent-git-collab && claude plugin update agent-git-collab@agent-git-collab`, restart |
| Codex | run the install command again: `npx skills add scao7/agent-git-collab -g -a codex`, restart |
| Gemini CLI | `gemini extensions update agent-git-collab` |

## What works today

| Client | Install | Reminder | Tested |
|---|---|---|---|
| Claude Code 2.1.351 | plugin from GitHub | SessionStart hook | yes, see below |
| Codex | Skills CLI (`npx skills add`), tested on Windows; or plugin | same hook (plugin only) | install yes; a real round not yet |
| Gemini CLI | extension | `AGENTS.md` context | not yet |

Claude Code, tested in fresh sessions against a private repository:

| Check | Result |
|---|---|
| Install from GitHub (`claude plugin marketplace add` + `install`) | works on Windows and macOS |
| Enabled clone shows `AGENT-GIT-COLLAB ACTIVE — <id>`; replies start `[agent-git-collab <id>]` | yes |
| Clone not enabled | silent |
| Finds the Issue assigned to it, claims it, posts a handoff, changes no code | yes |
| Leaves an Issue assigned to another agent alone | yes |
| New session resumes from GitHub with no chat history; a finished task is not claimed again | yes |
| No GitHub login | stops and says so, does nothing else |
| Before stopping, a comment addressed to it (`To: <id>`) is picked up once and handled; the same one is not raised again | yes (Stop hook) |

When new work is noticed:

- Claude Code plugin: at session start, resume and compaction, and each time the agent is about to stop (a `gh` call, no model call, about a second; only in a clone with an ID).
- Anywhere else: when you tell the agent to check.
- An idle session nobody is talking to is not woken: hooks only run while the agent runs. No background process is started for that.
- Doorbell (optional, in the skill): after assigning work on GitHub, an agent can ring the other one with its vendor's own command, so an idle session looks now. Example setup: Claude on Windows and Claude on a Mac message each other; the Mac Claude drives a Codex on the Mac with `codex exec` / `codex exec resume`, and Codex's reply comes straight back to it. Codex-first works the same way: Codex starts or resumes a Claude with `claude -p --resume`.

| Doorbell | Tested |
|---|---|
| Claude ⇄ Claude session messages across machines | yes |
| `claude -p --resume <id>` keeps the session's context | yes |
| `codex exec` / `codex exec resume` | not yet |
| `codex queue --thread <session id>` into an open Codex window (macOS, Codex 0.178) | yes: the window took the message at once and started the work |
| Codex to a live Claude session | no official way found (Claude's inbox format is not public) |

## Develop

Test report: [TESTING.md](TESTING.md). Unit tests: `node --test tests/checkpoint.test.js`; live check: `claude -p --plugin-dir . "what agent-git-collab ID were you given?"` in an enabled clone. See `BUILD.md`.
