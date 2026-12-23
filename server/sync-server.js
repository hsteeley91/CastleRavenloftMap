#!/usr/bin/env node
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');

const PORT = Number(process.env.PORT || 8787);
const ROOT = path.resolve(__dirname, '..');
const SESSIONS_DIR = path.join(ROOT, 'sessions');
const rooms = new Map();
const MAX_BODY = 2 * 1024 * 1024;

function send(ws, msg) {
  if (ws && ws.readyState === 1) ws.send(JSON.stringify(msg));
}

function roomOf(code) {
  const key = String(code || '').toUpperCase();
  if (!rooms.has(key)) rooms.set(key, { host: null, players: new Set(), lastState: null });
  return rooms.get(key);
}

function corsHeaders(extra) {
  return Object.assign({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  }, extra || {});
}

function writeJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, corsHeaders({
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
  }));
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function safeDate(value) {
  const text = String(value || '').trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

function markdownFromSession(session) {
  if (session && typeof session.markdown === 'string' && session.markdown.trim()) {
    return session.markdown;
  }
  const recap = (session && session.recap) || session || {};
  const lines = [];
  lines.push('# ' + (recap.title || 'Session'));
  lines.push('');
  lines.push('- Date: ' + (recap.date || safeDate()));
  lines.push('- Rooms visited: ' + (recap.roomsVisitedCount || 0));
  lines.push('');
  lines.push('## Chronological Rooms Visited');
  lines.push('');
  (recap.visits || []).forEach((visit, idx) => {
    lines.push((idx + 1) + '. ' + (visit.timestamp || '') + ' · ' + visit.roomId + ' ' + (visit.roomName || '') +
      ' (' + (visit.floorName || visit.floorId || '') + ') — ' + (visit.action || ''));
  });
  lines.push('');
  lines.push('## Room-by-Room DM Notes');
  lines.push('');
  (recap.roomNotes || []).forEach((row) => {
    lines.push('### ' + row.roomId + ' ' + (row.roomName || ''));
    lines.push('');
    lines.push(row.notes || '_No notes._');
    lines.push('');
  });
  lines.push('## Combat');
  lines.push('');
  (recap.combats || []).forEach((fight, idx) => {
    lines.push((idx + 1) + '. ' + (fight.timestamp || '') + ' · ' + (fight.text || 'Combat ended.'));
  });
  lines.push('');
  lines.push('## Encounters Rolled');
  lines.push('');
  (recap.encounters || []).forEach((enc, idx) => {
    const summary = enc.text || [enc.resolved, enc.breakdown].filter(Boolean).join(' · ') || enc.formula || '';
    lines.push((idx + 1) + '. ' + (enc.timestamp || '') + ' · ' + summary);
  });
  lines.push('');
  return lines.join('\n');
}

async function handleSessionExport(req, res) {
  let raw;
  try {
    raw = await readBody(req);
  } catch (err) {
    writeJson(res, 413, { ok: false, error: err.message || 'Payload too large' });
    return;
  }
  let body;
  try {
    body = JSON.parse(raw || '{}');
  } catch (err) {
    writeJson(res, 400, { ok: false, error: 'Invalid JSON' });
    return;
  }
  const recap = body.recap || body.session || body;
  if (!recap || typeof recap !== 'object') {
    writeJson(res, 400, { ok: false, error: 'Missing session recap' });
    return;
  }
  fs.mkdirSync(SESSIONS_DIR, { recursive: true });
  const date = safeDate(recap.date);
  const shortid = crypto.randomBytes(3).toString('hex');
  const stampName = 'session-' + date + '-' + shortid + '.json';
  const jsonPayload = {
    savedAt: new Date().toISOString(),
    recap,
    markdown: typeof body.markdown === 'string' ? body.markdown : markdownFromSession(body),
  };
  const markdown = jsonPayload.markdown;
  fs.writeFileSync(path.join(SESSIONS_DIR, stampName), JSON.stringify(jsonPayload, null, 2));
  fs.writeFileSync(path.join(SESSIONS_DIR, 'latest-session.json'), JSON.stringify(jsonPayload, null, 2));
  fs.writeFileSync(path.join(SESSIONS_DIR, 'latest-session.md'), markdown);
  writeJson(res, 200, {
    ok: true,
    files: {
      session: 'sessions/' + stampName,
      latestJson: 'sessions/latest-session.json',
      latestMarkdown: 'sessions/latest-session.md',
    },
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', 'http://' + (req.headers.host || '127.0.0.1'));

  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders());
    res.end();
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/session-export') {
    handleSessionExport(req, res).catch((err) => {
      writeJson(res, 500, { ok: false, error: err.message || 'Export failed' });
    });
    return;
  }

  if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
    writeJson(res, 200, { ok: true, service: 'castle-ravenloft-sync', rooms: rooms.size });
    return;
  }

  writeJson(res, 404, { ok: false, error: 'Not found' });
});

const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  ws.meta = { role: null, room: null };

  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(String(raw)); } catch (e) { return; }
    const code = String(msg.room || '').toUpperCase();
    if (!/^[A-Z]{4}$/.test(code) && msg.type !== 'ping') {
      send(ws, { type: 'error', message: 'Room code must be 4 letters' });
      return;
    }

    if (msg.type === 'host') {
      const room = roomOf(code);
      room.host = ws;
      ws.meta = { role: 'dm', room: code };
      send(ws, { type: 'hosted', room: code });
      if (room.lastState) send(ws, { type: 'state', payload: room.lastState });
      return;
    }

    if (msg.type === 'join') {
      const room = roomOf(code);
      room.players.add(ws);
      ws.meta = { role: 'player', room: code };
      send(ws, { type: 'joined', room: code });
      if (room.lastState) send(ws, { type: 'state', payload: room.lastState });
      else if (room.host) send(room.host, { type: 'need-state' });
      return;
    }

    if (msg.type === 'state') {
      const room = roomOf(code);
      if (ws.meta.role !== 'dm' && room.host !== ws) {
        send(ws, { type: 'error', message: 'Only the host can publish state' });
        return;
      }
      room.lastState = msg.payload;
      room.players.forEach((player) => send(player, { type: 'state', payload: msg.payload }));
      return;
    }

    if (msg.type === 'handout' || msg.type === 'handout-clear') {
      const room = roomOf(code);
      if (ws.meta.role !== 'dm' && room.host !== ws) {
        send(ws, { type: 'error', message: 'Only the host can publish handouts' });
        return;
      }
      room.players.forEach((player) => send(player, { type: msg.type, payload: msg.payload || null }));
      return;
    }

    if (msg.type === 'battle-map' || msg.type === 'battle-map-clear') {
      const room = roomOf(code);
      if (ws.meta.role !== 'dm' && room.host !== ws) {
        send(ws, { type: 'error', message: 'Only the host can publish battle maps' });
        return;
      }
      room.players.forEach((player) => send(player, { type: msg.type, payload: msg.payload || null }));
      return;
    }

    if (msg.type === 'grid') {
      const room = roomOf(code);
      const payload = msg.payload || {};
      if (room.lastState && typeof room.lastState === 'object') {
        room.lastState.gridOn = payload.gridOn !== false;
      }
      if (room.host && room.host !== ws) send(room.host, { type: 'grid', payload });
      room.players.forEach((player) => {
        if (player !== ws) send(player, { type: 'grid', payload });
      });
    }
  });

  ws.on('close', () => {
    const code = ws.meta.room;
    if (!code || !rooms.has(code)) return;
    const room = rooms.get(code);
    if (room.host === ws) room.host = null;
    room.players.delete(ws);
    if (!room.host && room.players.size === 0) rooms.delete(code);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('Castle Ravenloft sync relay on ws://0.0.0.0:' + PORT);
});
