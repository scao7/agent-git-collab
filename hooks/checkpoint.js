#!/usr/bin/env node
// SessionStart (startup/resume/compact): in an opted-in clone, remind the agent to load
// github-collab and check GitHub. Silent elsewhere. No network, no credentials, no state.
const { execFileSync } = require('child_process');

function git(cwd, key) {
  try {
    return execFileSync('git', ['config', '--get', key], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch { return ''; }
}

function context(cwd, source) {
  const agent = git(cwd, 'github-collab.agent');
  if (!agent) return '';
  const role = git(cwd, 'github-collab.role') || 'flexible';
  const why = source === 'compact' ? 'Context was compacted' : source === 'resume' ? 'Session resumed' : 'Session started';
  return `github-collab is enabled in this clone. You are agent ${agent}, role ${role}. ` +
    `${why}: load the github-collab skill and run its Join / resume step against GitHub ` +
    `(your open feedback first, then assigned reviews/fixes, then assigned Issues) before other work. ` +
    `Facts come from GitHub, not from earlier chat.`;
}

if (require.main === module) {
  let raw = '';
  process.stdin.on('data', d => (raw += d)).on('end', () => {
    let input = {};
    try { input = JSON.parse(raw || '{}'); } catch {}
    const text = context(input.cwd || process.cwd(), input.source);
    if (text) process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text } }));
  });
}
module.exports = { context };
