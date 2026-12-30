#!/usr/bin/env node
import process from 'node:process';
import readline from 'node:readline';
import { BUSINESS_PROFILE, handleMcpMessage } from './core.mjs';

const PORTAL_ORIGIN = process.env.SITE_URL || BUSINESS_PROFILE.website;

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n',
    );
    return;
  }
  const reply = handleMcpMessage(parsed, { portalOrigin: PORTAL_ORIGIN });
  if (reply !== null) {
    process.stdout.write(JSON.stringify(reply) + '\n');
  }
});
