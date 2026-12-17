# Install (for the agent doing it)

The user gave you this repository's link and asked you to install it. Run the steps for the client you are, then tell the user it is installed and what to say to use it (README, "Use").

**Claude Code** (tested):

```sh
claude plugin marketplace add scao7/agent-git-collab
claude plugin install agent-git-collab@agent-git-collab
```

**Codex:**

```sh
npx skills add scao7/agent-git-collab -g -a codex   # Windows PowerShell: npx.cmd
```

or, as a plugin with the session-start reminder:

```sh
codex plugin marketplace add scao7/agent-git-collab
codex plugin add agent-git-collab@agent-git-collab
```

Codex asks the user once to trust the plugin's hook; say so. If the plugin commands fail, copy `skills/agent-git-collab/` into `~/.agents/skills/`.

**Gemini CLI:**

```sh
gemini extensions install https://github.com/scao7/agent-git-collab
```

**Any other agent:** copy `skills/agent-git-collab/` into your skills folder.

A new session picks the skill up. Uninstall the same way: `claude plugin uninstall agent-git-collab`, `codex plugin remove agent-git-collab`, `gemini extensions uninstall agent-git-collab`, or delete the copied folder.
