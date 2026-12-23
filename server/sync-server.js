#!/usr/bin/env node
'use strict';

const http = require('http');
const { WebSocketServer } = require('ws');

const PORT = Number(process.env.PORT || 8787);
const rooms = new Map();

function send(ws, msg) {
  if (ws && ws.readyState === 1) ws.send(JSON.stringify(msg));
}

function roomOf(code) {
  const key = String(code || '').toUpperCase();
  if (!rooms.has(key)) rooms.set(key, { host: null, players: new Set(), lastState: null });
  return rooms.get(key);
}

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
  res.end(JSON.stringify({ ok: true, service: 'castle-ravenloft-sync', rooms: rooms.size }));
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
