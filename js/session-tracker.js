/* Session visit log, recap markdown, and export helpers for DM notes. */
(function (global) {
  const STORAGE_KEY = 'ravenloft-session-v1';

  function todayStamp(date) {
    const d = date || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function defaultTitle(date) {
    return 'Session ' + todayStamp(date);
  }

  function emptySession() {
    const now = new Date();
    return {
      id: null,
      title: defaultTitle(now),
      date: todayStamp(now),
      startedAt: null,
      endedAt: null,
      autoStarted: false,
      active: false,
      visits: [],
      encounters: [],
      combats: [],
      noteEdits: {},
      notesAtStart: {},
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptySession();
      const parsed = JSON.parse(raw);
      return Object.assign(emptySession(), parsed, {
        visits: Array.isArray(parsed.visits) ? parsed.visits : [],
        encounters: Array.isArray(parsed.encounters) ? parsed.encounters : [],
        combats: Array.isArray(parsed.combats) ? parsed.combats : [],
        noteEdits: parsed.noteEdits && typeof parsed.noteEdits === 'object' ? parsed.noteEdits : {},
        notesAtStart: parsed.notesAtStart && typeof parsed.notesAtStart === 'object' ? parsed.notesAtStart : {},
      });
    } catch (err) {
      return emptySession();
    }
  }

  function save(session) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    return session;
  }

  function snapshotNotes(rooms) {
    const notes = {};
    Object.keys(rooms || {}).forEach((id) => {
      notes[id] = (rooms[id] && rooms[id].notes) || '';
    });
    return notes;
  }

  function ensureActive(session, rooms) {
    if (session.active) return session;
    const now = new Date();
    session.active = true;
    session.autoStarted = true;
    session.startedAt = session.startedAt || now.toISOString();
    session.endedAt = null;
    session.date = session.date || todayStamp(now);
    session.title = session.title || defaultTitle(now);
    session.id = session.id || ('sess-' + now.getTime().toString(36));
    if (!session.notesAtStart || !Object.keys(session.notesAtStart).length) {
      session.notesAtStart = snapshotNotes(rooms);
    }
    return session;
  }

  function start(session, title, rooms) {
    const now = new Date();
    if (session.active && session.autoStarted) {
      session.autoStarted = false;
      session.title = (title || '').trim() || session.title || defaultTitle(now);
      session.date = session.date || todayStamp(now);
      session.startedAt = session.startedAt || now.toISOString();
      return save(session);
    }
    const next = emptySession();
    next.active = true;
    next.autoStarted = false;
    next.startedAt = now.toISOString();
    next.date = todayStamp(now);
    next.title = (title || '').trim() || defaultTitle(now);
    next.id = 'sess-' + now.getTime().toString(36);
    next.notesAtStart = snapshotNotes(rooms);
    return save(next);
  }

  function end(session) {
    if (!session.active && !session.visits.length && !session.encounters.length && !(session.combats && session.combats.length)) return save(session);
    session.active = false;
    session.endedAt = new Date().toISOString();
    return save(session);
  }

  function logVisit(session, rooms, entry) {
    ensureActive(session, rooms);
    session.visits.push({
      timestamp: entry.timestamp || new Date().toISOString(),
      roomId: entry.roomId,
      roomName: entry.roomName,
      floorId: entry.floorId,
      floorName: entry.floorName,
      action: entry.action,
    });
    return save(session);
  }

  function logEncounter(session, rooms, encounter) {
    ensureActive(session, rooms);
    session.encounters.push({
      timestamp: encounter.timestamp || new Date().toISOString(),
      d20: encounter.d20,
      d12: encounter.d12 || null,
      d8: encounter.d8 || null,
      total: encounter.total || null,
      text: encounter.text,
      triggered: !!encounter.triggered,
      formula: encounter.formula || null,
      resolved: encounter.resolved || null,
      enemyCount: encounter.enemyCount == null ? null : encounter.enemyCount,
      breakdown: encounter.breakdown || null,
      countRolls: Array.isArray(encounter.countRolls) ? encounter.countRolls : [],
    });
    return save(session);
  }

  function logCombat(session, rooms, summary) {
    ensureActive(session, rooms);
    if (!Array.isArray(session.combats)) session.combats = [];
    session.combats.push({
      timestamp: (summary && summary.timestamp) || new Date().toISOString(),
      rounds: summary && summary.rounds,
      combatantCount: summary && summary.combatantCount,
      defeated: summary && Array.isArray(summary.defeated) ? summary.defeated.slice() : [],
      standing: summary && Array.isArray(summary.standing) ? summary.standing.slice() : [],
      combatants: summary && Array.isArray(summary.combatants) ? summary.combatants.slice() : [],
      text: (summary && summary.text) || 'Combat ended.',
    });
    return save(session);
  }

  function logNoteEdit(session, rooms, roomId, notes) {
    ensureActive(session, rooms);
    const before = session.notesAtStart[roomId] || '';
    session.noteEdits[roomId] = {
      roomId,
      before,
      after: notes || '',
      editedAt: new Date().toISOString(),
      changed: (notes || '') !== before,
    };
    return save(session);
  }

  function visitedRoomIds(session) {
    const ids = [];
    const seen = new Set();
    session.visits.forEach((visit) => {
      if (!visit.roomId || seen.has(visit.roomId)) return;
      seen.add(visit.roomId);
      ids.push(visit.roomId);
    });
    return ids;
  }

  function encounterSummary(enc) {
    if (!enc) return '';
    if (enc.text) return enc.text;
    const bits = [];
    if (enc.d20 != null) bits.push('d20 = ' + enc.d20);
    if (!enc.triggered) return bits.join(' · ') + (bits.length ? '. No random encounter.' : 'No random encounter.');
    if (enc.d12 != null && enc.d8 != null && enc.total != null) {
      bits.push('d12+d8 = ' + enc.d12 + '+' + enc.d8 + ' = ' + enc.total);
    }
    if (enc.resolved) bits.push(enc.resolved);
    else if (enc.formula) bits.push(enc.formula);
    if (enc.breakdown) bits.push(enc.breakdown);
    return bits.join(' · ');
  }

  function formatTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString();
  }

  function buildRecap(session, rooms, roomById, floors) {
    const floorName = (id) => {
      const floor = (floors || []).find((f) => f.id === id);
      return floor ? floor.name : id;
    };
    const visited = visitedRoomIds(session);
    const roomNotes = visited.map((id) => {
      const room = roomById[id] || { id, name: id, floor: '' };
      const notes = (rooms[id] && rooms[id].notes) || '';
      const edit = session.noteEdits[id];
      return {
        roomId: id,
        roomName: room.name,
        floorId: room.floor,
        floorName: floorName(room.floor),
        notes,
        editedDuringSession: !!(edit && edit.changed),
        editedAt: edit ? edit.editedAt : null,
      };
    });
    Object.keys(session.noteEdits).forEach((id) => {
      if (visited.includes(id)) return;
      const edit = session.noteEdits[id];
      if (!edit || !edit.changed) return;
      const room = roomById[id] || { id, name: id, floor: '' };
      roomNotes.push({
        roomId: id,
        roomName: room.name,
        floorId: room.floor,
        floorName: floorName(room.floor),
        notes: (rooms[id] && rooms[id].notes) || edit.after || '',
        editedDuringSession: true,
        editedAt: edit.editedAt,
      });
    });
    return {
      id: session.id,
      title: session.title,
      date: session.date,
      startedAt: session.startedAt,
      endedAt: session.endedAt,
      autoStarted: session.autoStarted,
      roomsVisitedCount: visited.length,
      visits: session.visits.slice(),
      roomNotes,
      encounters: session.encounters.slice(),
      combats: Array.isArray(session.combats) ? session.combats.slice() : [],
    };
  }

  function toMarkdown(recap) {
    const lines = [];
    lines.push('# ' + (recap.title || defaultTitle()));
    lines.push('');
    lines.push('- Date: ' + (recap.date || todayStamp()));
    if (recap.startedAt) lines.push('- Started: ' + formatTime(recap.startedAt));
    if (recap.endedAt) lines.push('- Ended: ' + formatTime(recap.endedAt));
    lines.push('- Rooms visited: ' + (recap.roomsVisitedCount || 0));
    lines.push('');
    lines.push('## Chronological Rooms Visited');
    lines.push('');
    if (!recap.visits.length) {
      lines.push('_No rooms logged._');
    } else {
      recap.visits.forEach((visit, idx) => {
        lines.push(
          (idx + 1) + '. `' + formatTime(visit.timestamp) + '` · **' + visit.roomId + ' ' +
          visit.roomName + '** (' + visit.floorName + ') — ' + visit.action
        );
      });
    }
    lines.push('');
    lines.push('## Room-by-Room DM Notes');
    lines.push('');
    if (!recap.roomNotes.length) {
      lines.push('_No room notes for visited rooms._');
    } else {
      recap.roomNotes.forEach((row) => {
        const flag = row.editedDuringSession ? ' _(edited this session)_' : '';
        lines.push('### ' + row.roomId + ' ' + row.roomName + flag);
        lines.push('');
        lines.push(row.notes ? row.notes : '_No notes._');
        lines.push('');
      });
    }
    lines.push('## Combat');
    lines.push('');
    if (!recap.combats || !recap.combats.length) {
      lines.push('_No combat logged._');
    } else {
      recap.combats.forEach((fight, idx) => {
        lines.push((idx + 1) + '. `' + formatTime(fight.timestamp) + '` · ' + (fight.text || 'Combat ended.'));
      });
    }
    lines.push('');
    lines.push('## Encounters Rolled');
    lines.push('');
    if (!recap.encounters.length) {
      lines.push('_No encounter rolls logged._');
    } else {
      recap.encounters.forEach((enc, idx) => {
        lines.push((idx + 1) + '. `' + formatTime(enc.timestamp) + '` · ' + encounterSummary(enc));
      });
    }
    lines.push('');
    return lines.join('\n');
  }

  function download(filename, text, mime) {
    const blob = new Blob([text], { type: mime || 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function exportBaseUrl(syncUrl) {
    const raw = String(syncUrl || '').trim();
    if (!raw) return 'http://127.0.0.1:8787';
    try {
      const normalized = raw.replace(/^ws/i, 'http');
      const url = new URL(normalized);
      return url.origin;
    } catch (err) {
      return 'http://127.0.0.1:8787';
    }
  }

  global.RavenSession = {
    STORAGE_KEY,
    todayStamp,
    defaultTitle,
    emptySession,
    load,
    save,
    start,
    end,
    ensureActive,
    logVisit,
    logEncounter,
    logCombat,
    encounterSummary,
    logNoteEdit,
    visitedRoomIds,
    buildRecap,
    toMarkdown,
    download,
    exportBaseUrl,
    formatTime,
  };
})(window);
