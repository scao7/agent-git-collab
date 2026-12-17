const test = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const { context } = require('../hooks/checkpoint');

function repo() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gc-'));
  execFileSync('git', ['init', '-q'], { cwd: d });
  return d;
}

test('silent in a clone that is not opted in', () => {
  assert.strictEqual(context(repo(), 'startup'), '');
});

test('silent outside git', () => {
  assert.strictEqual(context(fs.mkdtempSync(path.join(os.tmpdir(), 'gc-')), 'startup'), '');
});

test('names agent, role and the checkpoint when opted in', () => {
  const d = repo();
  execFileSync('git', ['config', '--local', 'agent-git-collab.agent', 'codex-dev-01'], { cwd: d });
  const t = context(d, 'compact');
  assert.match(t, /codex-dev-01/);
  assert.match(t, /role flexible/);
  assert.match(t, /compacted/);
});

test('hook prints Claude/Codex SessionStart JSON', () => {
  const d = repo();
  execFileSync('git', ['config', '--local', 'agent-git-collab.agent', 'claude-lead-01'], { cwd: d });
  const out = execFileSync('node', [path.join(__dirname, '../hooks/checkpoint.js')],
    { input: JSON.stringify({ cwd: d, source: 'startup' }), encoding: 'utf8' });
  const j = JSON.parse(out);
  assert.strictEqual(j.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.match(j.hookSpecificOutput.additionalContext, /claude-lead-01/);
  assert.strictEqual(j.systemMessage, 'AGENT-GIT-COLLAB ACTIVE — claude-lead-01');
});
