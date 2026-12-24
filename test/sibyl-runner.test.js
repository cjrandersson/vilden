import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, readdir, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { run, endpointFor, frontmatter } from '../runtime/sibyl-runner.js';

async function fixture() {
  const root = await mkdtemp(path.join(os.tmpdir(), 'sibyl-test-'));
  await mkdir(path.join(root, 'sibyl/research/queue'), { recursive: true });
  await writeFile(path.join(root, 'sibyl/systemprompt.md'), 'Research carefully.');
  await writeFile(path.join(root, 'sibyl/research/input.md'), 'Unverified source input.');
  await writeFile(path.join(root, 'sibyl/research/queue/task.md'), '---\nid: TEST-001\nstatus: queued\ninput: ../input.md\n---\nResearch.');
  return root;
}
async function server(handler) {
  const s = http.createServer(handler);
  await new Promise(resolve => s.listen(0, '127.0.0.1', resolve));
  return { s, endpoint: `http://127.0.0.1:${s.address().port}/v1` };
}
const args = (endpoint, adapter = 'openai-compatible') => ['--task', 'sibyl/research/queue/task.md', '--adapter', adapter, '--model', 'test-model', '--endpoint', endpoint, '--max-tokens', '100'];

test('hosted adapter writes a traceable unverified draft with bounded request', async () => {
  const root = await fixture(); let body; let authorization;
  const { s, endpoint } = await server(async (req, res) => {
    authorization = req.headers.authorization;
    assert.equal(req.url, '/v1/chat/completions');
    let data = ''; for await (const chunk of req) data += chunk;
    body = JSON.parse(data); res.setHeader('content-type', 'application/json'); res.end(JSON.stringify({ choices: [{ message: { content: 'Resultat att granska.' } }] }));
  });
  process.env.SIBYL_API_KEY = 'test-secret';
  try {
    await run(args(endpoint), root);
    const [id] = await readdir(path.join(root, 'sibyl/research/runs/TEST-001'));
    const dir = path.join(root, 'sibyl/research/runs/TEST-001', id);
    const state = JSON.parse(await readFile(path.join(dir, 'status.json'), 'utf8'));
    const draft = await readFile(path.join(dir, 'draft.md'), 'utf8');
    assert.equal(state.status, 'draft_unverified'); assert.equal(state.max_tokens, 100);
    assert.match(state.input_sha256, /^[a-f0-9]{64}$/); assert.doesNotMatch(JSON.stringify(state), /test-secret/);
    assert.match(draft, /ingen webbsökning/); assert.match(draft, /Resultat att granska/);
    assert.equal(authorization, 'Bearer test-secret'); assert.equal(body.temperature, 0); assert.equal(body.max_tokens, 100);
    assert.match(body.messages[1].content, /Unverified source input/);
    assert.match(await readFile(path.join(root, 'sibyl/research/queue/task.md'), 'utf8'), /status: queued/);
  } finally { delete process.env.SIBYL_API_KEY; s.close(); await rm(root, { recursive: true, force: true }); }
});

test('ollama adapter uses its own contract and records endpoint failures', async () => {
  const root = await fixture(); let request;
  const { s, endpoint } = await server(async (req, res) => {
    let data = ''; for await (const chunk of req) data += chunk;
    request = { url: req.url, body: JSON.parse(data), auth: req.headers.authorization };
    res.writeHead(503); res.end();
  });
  try {
    await assert.rejects(run(args(endpoint, 'ollama'), root), /HTTP 503/);
    assert.equal(request.url, '/v1/api/chat'); assert.equal(request.body.options.num_predict, 100); assert.equal(request.auth, undefined);
    const [id] = await readdir(path.join(root, 'sibyl/research/runs/TEST-001'));
    const state = JSON.parse(await readFile(path.join(root, 'sibyl/research/runs/TEST-001', id, 'status.json'), 'utf8'));
    assert.equal(state.status, 'failed'); assert.equal(state.result, null);
  } finally { s.close(); await rm(root, { recursive: true, force: true }); }
});

test('rejects external plaintext and task input outside research directory', async () => {
  assert.throws(() => endpointFor('http://example.org/v1', 'openai-compatible'), /HTTPS/);
  assert.throws(() => frontmatter('---\nid: X\nstatus: completed\ninput: ../x.md\n---\n'), /queued/);
  const root = await fixture();
  try {
    await writeFile(path.join(root, 'sibyl/research/queue/task.md'), '---\nid: TEST-001\nstatus: queued\ninput: ../../systemprompt.md\n---\n');
    await assert.rejects(run(args('http://127.0.0.1:1234', 'ollama'), root), /permitted directory/);
  } finally { await rm(root, { recursive: true, force: true }); }
});
