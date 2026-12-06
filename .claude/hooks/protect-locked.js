#!/usr/bin/env node
// PreToolUse hook: locked tests can't be edited by the AI.
// Blocks (exit 2) any Edit/Write/MultiEdit of a file listed in PROTECTED.md,
// any shrinking of PROTECTED.md itself (it may only grow), any change to this hook
// or .claude/settings.json, and Bash commands that would change those files.
const fs = require('fs');
const path = require('path');

let raw = '';
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let input;
  try { input = JSON.parse(raw); } catch { process.exit(0); }
  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const norm = (p) => path.relative(root, path.resolve(input.cwd || root, p)).split(path.sep).join('/');
  const protFile = path.join(root, 'PROTECTED.md');
  const listed = (text) => [...text.matchAll(/^\s*-\s*`?([^`\s]+)`?/gm)].map((m) => m[1]);
  const current = fs.existsSync(protFile) ? listed(fs.readFileSync(protFile, 'utf8')) : [];
  const always = ['.claude/settings.json', '.claude/hooks/protect-locked.js'];
  const locked = new Set([...current, ...always]);
  const block = (why) => {
    process.stderr.write(`BLOCKED by the locked-tests rule: ${why}\nIf a locked test looks wrong, stop and explain why to a person. Never edit it.\n`);
    process.exit(2);
  };
  const t = input.tool_name, ti = input.tool_input || {};

  if (['Edit', 'Write', 'MultiEdit'].includes(t) && ti.file_path) {
    const rel = norm(ti.file_path);
    if (locked.has(rel)) block(`${rel} is locked (listed in PROTECTED.md).`);
    if (rel === 'PROTECTED.md') {
      // PROTECTED.md may only grow: every path listed now must still be listed after the change.
      let after = fs.existsSync(protFile) ? fs.readFileSync(protFile, 'utf8') : '';
      if (t === 'Write') after = ti.content || '';
      const edits = t === 'MultiEdit' ? ti.edits || [] : t === 'Edit' ? [ti] : [];
      for (const e of edits) after = e.replace_all ? after.split(e.old_string).join(e.new_string) : after.replace(e.old_string, e.new_string);
      const kept = new Set(listed(after));
      const removed = current.filter((p) => !kept.has(p));
      if (removed.length) block(`PROTECTED.md may only grow. This change would unlock: ${removed.join(', ')}.`);
    }
    process.exit(0);
  }

  if (t === 'Bash' && ti.command) {
    const cmd = ti.command;
    const hits = [...locked, 'PROTECTED.md'].filter((p) => cmd.includes(p) || cmd.includes(p.split('/').join('\\')));
    if (!hits.length) process.exit(0);
    const readOnly = /^\s*(cat|less|head|tail|grep|rg|wc|ls|node\s+--test|npm\s+(run\s+)?test|git\s+(log|diff|show|blame|status))\b/.test(cmd);
    const writes = /(^|[^>])>(?!>)|\bsed\s+-i|\bperl\s+-i|\brm\b|\bmv\b|\bcp\b|\btee\b|\btruncate\b|git\s+(rm|mv|checkout|restore|reset|stash)/.test(cmd);
    const onlyAppendToProtected = hits.every((h) => h === 'PROTECTED.md') && />>\s*PROTECTED\.md/.test(cmd) && !writes;
    if ((readOnly && !writes) || onlyAppendToProtected) process.exit(0);
    block(`this command touches locked files: ${hits.join(', ')}.`);
  }
  process.exit(0);
});
