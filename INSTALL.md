# Install (for the agent doing it)

The user gave you this repository's link and asked you to install it. Run the steps for the client you are, then tell the user it is installed and what to say to use it (README, "Use").

**Claude Code** (tested):

```sh
claude plugin marketplace add scao7/agent-collab
claude plugin install agent-collab@agent-collab
```

**Codex:**

```sh
codex plugin marketplace add scao7/agent-collab
codex plugin add agent-collab@agent-collab
```

Codex asks the user once to trust the plugin's hook; say so. If the plugin commands fail, copy `skills/agent-collab/` into `~/.agents/skills/`.

**Gemini CLI:**

```sh
gemini extensions install https://github.com/scao7/agent-collab
```

**Any other agent:** copy `skills/agent-collab/` into your skills folder.

A new session picks the skill up. Uninstall the same way: `claude plugin uninstall agent-collab`, `codex plugin remove agent-collab`, `gemini extensions uninstall agent-collab`, or delete the copied folder.
