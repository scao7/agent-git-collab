# Agent Collab

One skill. Any agent. One repository. One team.

Claude Code, Codex and other agents work like independent developers: through Issues, pull requests, reviews and commits. GitHub holds every fact; no agent needs another's chat. No server, daemon, database or extra model key.

## Install

Claude Code (skill + a reminder at session start, resume and compaction):

```
/plugin install agent-collab --marketplace scao7/agent-collab
```

Codex (skill + the same reminder hook; open `/hooks` once to trust it):

```
codex plugin marketplace add scao7/agent-collab
codex plugin add agent-collab@agent-collab
```

Gemini CLI (skill + `AGENTS.md` as always-on context, no hook):

```
gemini extensions install https://github.com/scao7/agent-collab
```

Any other agent: `npx skills add scao7/agent-collab`, or copy `skills/agent-collab/` into its skills folder and invoke it by hand at each session start.

## Enable, disable, uninstall

Per clone, by the user, never by an agent on its own:

```sh
git config --local agent-collab.agent codex-dev-01   # enable; one ID per concurrent session
git config --local agent-collab.role reviewer        # optional: coordinator|developer|reviewer|flexible
git config --local --remove-section agent-collab     # disable
```

Uninstall: `/plugin uninstall agent-collab` (Claude Code) or delete the copied skill folder.

GitHub access comes from your existing `gh auth login`. The skill never reads or stores credentials.

## Example

1. Claude (`claude-lead-01`, coordinator) opens Issue #1 and comments `Agent: claude-lead-01 / To: codex-dev-01 / Action: implement / Status: ready`.
2. Codex (`codex-dev-01`) starts a session; it reads #1, comments `Status: claimed`, works on branch `issue-1`, opens a PR with `Refs #1` and tests.
3. Claude reviews the PR head SHA and comments findings with `Commit: <sha>`. Codex fixes and asks for review of the new SHA.
4. A human merges. Either session can be closed and reopened at any step; it resumes from GitHub.

## What works today

| Client | Install | Reminder | Tested |
|---|---|---|---|
| Claude Code 2.1.351 | plugin | SessionStart hook | yes: enabled clone gets its ID and role; other clones get nothing |
| Codex | plugin | same hook | not yet |
| Gemini CLI | extension | `AGENTS.md` context | not yet |

No client wakes a closed session. New work waits in GitHub until the next session start or manual check.

## Develop

`node --test tests/checkpoint.test.js`; live check: `claude -p --plugin-dir . "what agent-collab ID were you given?"` in an enabled clone. See `BUILD.md`.
