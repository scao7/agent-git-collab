# Agent Git Collab

At the start of a session, and again after your context is compacted, run `git config --get agent-git-collab.agent` in the working repository.

- Empty: collaboration is off here. Ignore the rest of this file.
- Set: you are that agent ID (role: `git config --get agent-git-collab.role`, default flexible). Load the `agent-git-collab` skill and do its Join / resume step against GitHub before other work. Facts come from GitHub, not from earlier chat.
