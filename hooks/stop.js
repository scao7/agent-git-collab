#!/usr/bin/env node
// Stop: before an opted-in agent stops, look on GitHub for comments addressed to it (a line "To: <id>") since the last look.
// New ones: keep the agent going once to handle them. No model call, no state beyond one timestamp in .git, silent on any error.
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');

function run(cmd, args, cwd) {
  return execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 10000 }).trim();
}

function addressed(comments, agent) {
  const to = new RegExp(`^To:\\s*${agent.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'mi');
  const mine = new RegExp(`^Agent:\\s*${agent.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'mi');
  return comments.filter(c => to.test(c.body || '') && !mine.test(c.body || ''));
}

function check(cwd, now = new Date()) {
  const agent = (() => { try { return run('git', ['config', '--get', 'agent-git-collab.agent'], cwd); } catch { return ''; } })();
  if (!agent) return null;
  const seenFile = path.join(path.resolve(cwd, run('git', ['rev-parse', '--git-common-dir'], cwd)), 'agent-git-collab-seen');
  let since = '';
  try { since = fs.readFileSync(seenFile, 'utf8').trim(); } catch {}
  if (!since) { fs.writeFileSync(seenFile, now.toISOString()); return null; }  // first stop: session start already looked
  const raw = run('gh', ['api', `repos/{owner}/{repo}/issues/comments?since=${since}&sort=created&direction=asc&per_page=100`], cwd);
  const fresh = JSON.parse(raw).filter(c => c.created_at > since);
  if (fresh.length) fs.writeFileSync(seenFile, fresh[fresh.length - 1].created_at);
  const hits = addressed(fresh, agent);
  if (!hits.length) return null;
  return `agent-git-collab: new on GitHub for ${agent}: ${hits.map(c => c.html_url).join(' ')}. ` +
    `Read them and handle them per the agent-git-collab skill before stopping (finish or checkpoint the current work first).`;
}

if (require.main === module) {
  let raw = '';
  process.stdin.on('data', d => (raw += d)).on('end', () => {
    try {
      const input = JSON.parse(raw || '{}');
      if (input.stop_hook_active) return;  // already kept going once this turn
      const reason = check(input.cwd || process.cwd());
      if (reason) process.stdout.write(JSON.stringify({ decision: 'block', reason }));
    } catch {}
  });
}
module.exports = { addressed, check };
