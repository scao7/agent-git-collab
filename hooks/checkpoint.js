#!/usr/bin/env node
// SessionStart (startup/resume/compact): in an opted-in clone, remind the agent to load
// agent-git-collab and check GitHub. Silent elsewhere. No network, no credentials, no state.
const { execFileSync } = require('child_process');

function git(cwd, key) {
  try {
    return execFileSync('git', ['config', '--get', key], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch { return ''; }
}

function context(cwd, source) {
  const agent = git(cwd, 'agent-git-collab.agent');
  if (!agent) return '';
  const role = git(cwd, 'agent-git-collab.role') || 'flexible';
  const why = source === 'compact' ? 'Context was compacted' : source === 'resume' ? 'Session resumed' : 'Session started';
  return `agent-git-collab is enabled in this clone. You are agent ${agent}, role ${role}. ` +
    `${why}: load the agent-git-collab skill and run its Join / resume step against GitHub ` +
    `(your open feedback first, then assigned reviews/fixes, then assigned Issues) before other work. ` +
    `Facts come from GitHub, not from earlier chat. ` +
    `Begin every reply to the user with: [agent-git-collab ${agent}] <Issue/PR you are on, or "no assigned work">.`;
}

if (require.main === module) {
  let raw = '';
  process.stdin.on('data', d => (raw += d)).on('end', () => {
    let input = {};
    try { input = JSON.parse(raw || '{}'); } catch {}
    const text = context(input.cwd || process.cwd(), input.source);
    if (!text) return;
    const out = { hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text } };
    // Claude Code shows systemMessage to the user; Codex (sets PLUGIN_DATA) shows it as a warning, and shows the context line anyway.
    if (!process.env.PLUGIN_DATA) out.systemMessage = `AGENT-GIT-COLLAB ACTIVE — ${git(input.cwd || process.cwd(), 'agent-git-collab.agent')}`;
    process.stdout.write(JSON.stringify(out));
  });
}
module.exports = { context };
