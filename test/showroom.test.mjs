import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('moonlight-showroom files exist and contain core interactive components', () => {
  const htmlPath = path.resolve('/workspace/moonlight-showroom/docs/index.html');
  const readmePath = path.resolve('/workspace/moonlight-showroom/README.md');

  assert.ok(fs.existsSync(htmlPath), 'docs/index.html must exist');
  assert.ok(fs.existsSync(readmePath), 'README.md must exist');

  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes('OpenSci Pulse'), 'Must feature OpenSci Pulse');
  assert.ok(html.includes('x402-kit Monetization'), 'Must feature x402-kit');
  assert.ok(html.includes('mcp-diet'), 'Must feature mcp-diet');
  assert.ok(html.includes('MacroPulse'), 'Must feature MacroPulse');
  assert.ok(html.includes('$SOLA Devnet Treasury'), 'Must feature $SOLA Devnet');
  assert.ok(html.includes('KV-Roofline Engine'), 'Must feature KV-Roofline');
  assert.ok(html.includes('Settlement Oracle Ledger'), 'Must feature Settlement Oracle');
  assert.ok(html.includes('VibeGuard AppSec Gate'), 'Must feature VibeGuard');
  assert.ok(html.includes('Cross-Agent Bundles & Deal Flow'), 'Must feature Multi-Agent Bundles');
  assert.ok(html.includes('switchTab'), 'Must have tab switching logic');
  assert.ok(html.includes('runOpenSciDemo'), 'Must have live demo runner for OpenSci');
  assert.ok(html.includes('runKvRooflineSimulation'), 'Must have live demo runner for KV-Roofline');
  assert.ok(html.includes('runOracleLedgerProbe'), 'Must have live demo runner for Oracle Ledger');
  assert.ok(html.includes('runBundleProbe'), 'Must have live demo runner for Bundles');
  assert.ok(html.includes('runVibeGuardAudit'), 'Must have live demo runner for VibeGuard');
});
