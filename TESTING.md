# Test report — agent-git-collab 0.5.1

Tested 2026-12-17 on Windows 11 (Claude Code 2.1.351, Codex CLI 0.178.0-alpha.5) and macOS (Claude Code, Codex CLI 0.172.0), against private repositories `scao7/al-mcp` and `scao7/agent-git-collab-test`. Short runs used Claude Haiku.

## Passed

| Check | How | Result |
|---|---|---|
| Claude Code install from GitHub | `claude plugin marketplace add` + `install`, Windows and macOS | works |
| Codex install | `npx skills add scao7/agent-git-collab -g -a codex` (Windows) | installed to `~/.agents/skills`, same file as GitHub |
| Shows it is on | enabled clone: `AGENT-GIT-COLLAB ACTIVE — <id>` at start, replies begin `[agent-git-collab <id>]`; other clones: nothing | yes |
| Takes its own work | fresh session as `claude-test-01`: found the Issue assigned to it, claimed it, posted a handoff, changed no code | yes |
| Leaves others' work | the same session left an Issue for `codex-review-01` alone | yes |
| Resumes from GitHub | new session, no chat history: read the finished task, did not claim it again | yes |
| No GitHub login | stopped and said so, did nothing else | yes |
| Picks up work before stopping (Stop hook) | a comment `To: claude-test-02` arrived; at its next stop the session was held once and read it; the same comment not raised again; no loop | yes |
| Real review round, Claude ⇄ Codex | `scao7/al-mcp` #102: Codex (codex-review-01) reviewed merged code, found 3 real bugs with reproductions; Claude claimed, fixed in PR #107, asked for review of the new SHA | yes; Codex re-review pending |
| Busy agent not interrupted | Mac Claude got a new task while deploying: kept it queued, answered it comes after the deploy | yes |
| Only approved repositories | Mac Claude asked the user before working a new repository | yes |
| Doorbell, Claude ⇄ Claude across machines | session messages between Windows and Mac sessions | yes |
| Doorbell, resume a Claude session | `claude -p --resume <id>` kept the session's context | yes |
| Claude assigns, Codex implements (MVP 1) | agent-git-collab-test #1: Codex on the Mac (codex-mac-01, visible window, `--approve-for-me`) claimed it, branched, opened PR #4 with tests and asked claude-win-01 to review; Claude reviewed the SHA, no findings | yes |
| Codex reviews Claude, fix round (MVP 2) | agent-git-collab-test PR #5 (claude-mac-01): codex-mac-01 reviewed 3ddcf96 (one optional test), Claude added it in 26a69cd, Codex re-reviewed the new SHA: no findings | yes |
| Doorbell, Claude to an open Codex window | Mac Claude ran `codex queue --thread <session id> --message "...review PR #5..."`; the window took it at once and started the review | yes |

## Not yet tested

- `codex exec` / `codex exec resume` as a doorbell (Mac Claude driving Mac Codex): next round in `scao7/agent-git-collab-test`.
- Codex plugin install with its hook; Gemini CLI at all.
- Renaming sessions after agent IDs (Claude Code `/rename`, Codex threads).

## Found along the way

- Codex on Windows cannot use the `gh` login inside its sandbox (credentials are in the Windows credential store); run Codex on macOS or Linux for now.
- `--approve-for-me` cannot be combined with `-s`; it implies the workspace-write sandbox. It adds a guardian reviewer sub-session: ring the main session's id.
- An agent ID must say which machine it is on (`codex-mac-01`, not `codex-review-01`), or another agent cannot tell where to ring it.

- Codex on Windows hung on every command while setting up its sandbox when started in the home folder; start it inside a project folder.
- An idle session nobody talks to is not woken by hooks. `@claude` / `@codex` on GitHub start new cloud agents, not a local session.
- Agents share one GitHub account here, so reviews are comments, not approvals; the owner merges.
