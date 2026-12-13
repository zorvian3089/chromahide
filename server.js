const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

// ── CONSTANTS ────────────────────────────────────────────────────────────────
const PHASE = { LOBBY: 'lobby', PREP: 'prep', HUNT: 'hunt', RESULTS: 'results' };
const PREP_SEC = 30;
const HUNT_SEC = 90;
const RESULT_SEC = 10;
const COUNTDOWN_SEC = 3;
const GAME_W = 960;
const GAME_H = 540;
const TAG_RADIUS = 65;
const INVESTIGATE_COOLDOWN_MS = 1800;
const PROXIMITY_STRESS_NEAR = 60;
const PROXIMITY_STRESS_FAR = 260;

// ── MAP DEFINITIONS (shared logic — client has identical copy) ───────────────
const MAPS = [
  {
    id: 0, name: 'Jungle Garden', bg: 0x1a3d0a,
    palette: [0x2d6b1a, 0x3a7a20, 0x4a8a25, 0x7ab83a, 0x8b4513, 0x7a4a1a, 0xff4444, 0xffd700, 0xff69b4, 0x888888, 0xa0522d, 0xffffff],
    objects: [
      { x:60,  y:70,  w:110, h:75,  color:0x2d6b1a, shape:'rect' },
      { x:790, y:70,  w:110, h:75,  color:0x2d6b1a, shape:'rect' },
      { x:60,  y:380, w:110, h:75,  color:0x3a7a20, shape:'rect' },
      { x:790, y:380, w:110, h:75,  color:0x3a7a20, shape:'rect' },
      { x:290, y:90,  w:80,  h:55,  color:0x4a8a25, shape:'rect' },
      { x:590, y:90,  w:80,  h:55,  color:0x4a8a25, shape:'rect' },
      { x:290, y:390, w:80,  h:55,  color:0x4a8a25, shape:'rect' },
      { x:590, y:390, w:80,  h:55,  color:0x4a8a25, shape:'rect' },
      { x:190, y:210, w:42,  h:42,  color:0xff4444, shape:'circle' },
      { x:420, y:255, w:42,  h:42,  color:0xffd700, shape:'circle' },
      { x:620, y:210, w:42,  h:42,  color:0xff69b4, shape:'circle' },
      { x:760, y:275, w:36,  h:36,  color:0xff4444, shape:'circle' },
      { x:195, y:330, w:36,  h:36,  color:0xffd700, shape:'circle' },
      { x:120, y:155, w:32,  h:130, color:0x7a4a1a, shape:'rect' },
      { x:810, y:155, w:32,  h:130, shape:'rect', color:0x7a4a1a },
      { x:440, y:175, w:65,  h:48,  color:0x888888, shape:'rect' },
      { x:340, y:335, w:58,  h:42,  color:0x9a9a9a, shape:'rect' },
      { x:565, y:335, w:58,  h:42,  color:0x888888, shape:'rect' },
      { x:425, y:240, w:95,  h:60,  color:0x4a8a25, shape:'rect' },
      { x:452, y:222, w:42,  h:42,  color:0xff69b4, shape:'circle' },
    ]
  },
  {
    id: 1, name: 'Deep Aquarium', bg: 0x040e2a,
    palette: [0xff5522, 0xcc2200, 0xff8844, 0xcc44cc, 0xaa22aa, 0x2a8a3a, 0xf0d090, 0xff8c00, 0x4488ff, 0x88aaff, 0x1a4a9a, 0xffffff],
    objects: [
      { x:50,  y:110, w:95,  h:125, color:0xff5522, shape:'rect' },
      { x:815, y:110, w:95,  h:125, color:0xcc2200, shape:'rect' },
      { x:340, y:80,  w:85,  h:105, color:0xff6633, shape:'rect' },
      { x:195, y:295, w:62,  h:84,  color:0xff8844, shape:'rect' },
      { x:660, y:295, w:62,  h:84,  color:0xff6633, shape:'rect' },
      { x:490, y:345, w:72,  h:62,  color:0xdd4411, shape:'rect' },
      { x:148, y:198, w:52,  h:52,  color:0xcc44cc, shape:'circle' },
      { x:758, y:198, w:52,  h:52,  color:0xaa22aa, shape:'circle' },
      { x:445, y:202, w:46,  h:46,  color:0xdd55dd, shape:'circle' },
      { x:275, y:195, w:22,  h:135, color:0x2a8a3a, shape:'rect' },
      { x:306, y:207, w:16,  h:115, color:0x1a7a2a, shape:'rect' },
      { x:625, y:185, w:22,  h:145, color:0x2a8a3a, shape:'rect' },
      { x:158, y:378, w:46,  h:46,  color:0xff8c00, shape:'circle' },
      { x:705, y:378, w:46,  h:46,  color:0xff8c00, shape:'circle' },
      { x:425, y:388, w:42,  h:42,  color:0xffaa22, shape:'circle' },
      { x:90,  y:418, w:125, h:52,  color:0xe8d590, shape:'rect' },
      { x:710, y:418, w:125, h:52,  color:0xd4b87a, shape:'rect' },
      { x:555, y:155, w:42,  h:42,  color:0x88aaff, shape:'circle' },
      { x:248, y:135, w:36,  h:36,  color:0x99bbff, shape:'circle' },
    ]
  },
  {
    id: 2, name: 'Neon Gallery', bg: 0x08080f,
    palette: [0xff0066, 0x00ddaa, 0x00ffcc, 0x6600ff, 0xff6600, 0xffff00, 0xff00ff, 0x00ff00, 0x444455, 0x222233, 0xffffff, 0xaa8833],
    objects: [
      { x:50,  y:90,  w:145, h:105, color:0xff0066, shape:'rect' },
      { x:765, y:90,  w:145, h:105, color:0x00ddaa, shape:'rect' },
      { x:345, y:72,  w:125, h:95,  color:0xff6600, shape:'rect' },
      { x:50,  y:335, w:145, h:105, color:0x6600ff, shape:'rect' },
      { x:765, y:335, w:145, h:105, color:0xffff00, shape:'rect' },
      { x:235, y:325, w:62,  h:62,  color:0xff0066, shape:'circle' },
      { x:480, y:305, w:72,  h:72,  color:0x00ffcc, shape:'circle' },
      { x:680, y:325, w:62,  h:62,  color:0xff6600, shape:'circle' },
      { x:210, y:382, w:115, h:42,  color:0x444455, shape:'rect' },
      { x:442, y:372, w:115, h:42,  color:0x444455, shape:'rect' },
      { x:652, y:382, w:115, h:42,  color:0x444455, shape:'rect' },
      { x:198, y:188, w:165, h:16,  color:0xff0066, shape:'rect' },
      { x:578, y:188, w:165, h:16,  color:0x00ffcc, shape:'rect' },
      { x:378, y:368, w:135, h:16,  color:0xffff00, shape:'rect' },
      { x:348, y:298, w:32,  h:32,  color:0xff0066, shape:'circle' },
      { x:552, y:218, w:32,  h:32,  color:0x6600ff, shape:'circle' },
      { x:158, y:268, w:26,  h:26,  color:0x00ffcc, shape:'circle' },
      { x:772, y:268, w:26,  h:26,  color:0xff6600, shape:'circle' },
    ]
  }
];

// ── UTILITIES ────────────────────────────────────────────────────────────────
function hexToRgb(h) { return { r: (h >> 16) & 0xff, g: (h >> 8) & 0xff, b: h & 0xff }; }

function colorSim(c1, c2) {
  const a = hexToRgb(c1), b = hexToRgb(c2);
  const d = Math.sqrt((a.r-b.r)**2 + (a.g-b.g)**2 + (a.b-b.b)**2);
  return Math.max(0, 100 - (d / 441.7) * 100);
}

function blendScore(player, mapObjs) {
  if (player.role !== 'hider' || !player.alive) return 0;
  let best = 0;
  for (const obj of mapObjs) {
    const cx = obj.x + obj.w / 2, cy = obj.y + obj.h / 2;
    const dist = Math.hypot(player.x - cx, player.y - cy);
    if (dist > 100) continue;
    const cs = colorSim(player.color, obj.color);
    const poseBonus = (player.pose === obj.shape) ? 18 : 0;
    const distBonus = Math.max(0, 28 - dist * 0.28);
    const s = cs * 0.58 + poseBonus + distBonus;
    if (s > best) best = s;
  }
  return Math.min(100, Math.round(best));
}

function stressLevel(hider, players) {
  let minD = Infinity;
  for (const p of players.values()) {
    if (p.role !== 'seeker' || !p.alive) continue;
    const d = Math.hypot(hider.x - p.x, hider.y - p.y);
    if (d < minD) minD = d;
  }
  if (minD >= PROXIMITY_STRESS_FAR) return 0;
  if (minD <= PROXIMITY_STRESS_NEAR) return 100;
  return Math.round((PROXIMITY_STRESS_FAR - minD) / (PROXIMITY_STRESS_FAR - PROXIMITY_STRESS_NEAR) * 100);
}

function mkPlayer(id, name) {
  return {
    id, name: (name || 'Player').slice(0, 16),
    x: 430 + Math.random() * 100 - 50,
    y: 260 + Math.random() * 60 - 30,
    color: 0xffffff, pose: 'circle',
    role: null, alive: true, ready: false,
    score: 0, blendScore: 0,
    ab1cd: 0, ab2cd: 0,
    lastTag: 0, decoy: null
  };
}

function mkRoom(hostId, name, mode, mapId) {
  const id = genId();
  const room = {
    id, host: hostId,
    players: new Map([[hostId, mkPlayer(hostId, name)]]),
    phase: PHASE.LOBBY,
    mode: mode || 'standard',
    mapId: typeof mapId === 'number' ? mapId : 0,
    timer: null, proximityTimer: null, countdown: null,
    timeLeft: 0, round: 0,
    huntResult: null, results: null
  };
  return room;
}

function genId() { return Math.random().toString(36).substr(2, 6).toUpperCase(); }

function roomSnapshot(room) {
  return {
    id: room.id, host: room.host,
    phase: room.phase, mode: room.mode,
    mapId: room.mapId, timeLeft: room.timeLeft, round: room.round,
    players: [...room.players.values()].map(p => ({ ...p }))
  };
}

function assignRoles(room) {
  const ids = [...room.players.keys()].sort(() => Math.random() - 0.5);
  const n = ids.length;
  const ns = room.mode === 'infection' ? 1 : n <= 4 ? 1 : n <= 7 ? 2 : 3;
  ids.forEach((id, i) => {
    const p = room.players.get(id);
    p.role = i < ns ? 'seeker' : 'hider';
    p.alive = true;
    p.color = p.role === 'seeker' ? 0xee3333 : 0xffffff;
    p.pose = 'circle';
    p.blendScore = 0;
    p.decoy = null;
    p.ab1cd = 0; p.ab2cd = 0;
    p.x = 420 + Math.random() * 120 - 60;
    p.y = 255 + Math.random() * 80 - 40;
  });
}

function startPhase(room, phase) {
  room.phase = phase;
  clearInterval(room.timer);

  if (phase === PHASE.PREP) {
    room.timeLeft = PREP_SEC;
    io.to(room.id).emit('phaseChange', { phase, state: roomSnapshot(room) });
    room.timer = setInterval(() => tick(room), 1000);
  } else if (phase === PHASE.HUNT) {
    room.timeLeft = HUNT_SEC;
    io.to(room.id).emit('phaseChange', { phase, state: roomSnapshot(room) });
    room.timer = setInterval(() => tick(room), 1000);
    room.proximityTimer = setInterval(() => sendProximity(room), 250);
  } else if (phase === PHASE.RESULTS) {
    clearInterval(room.proximityTimer);
    buildResults(room);
    room.timeLeft = RESULT_SEC;
    io.to(room.id).emit('phaseChange', { phase, state: roomSnapshot(room), results: room.results });
    room.timer = setInterval(() => tick(room), 1000);
  } else if (phase === PHASE.LOBBY) {
    clearInterval(room.proximityTimer);
    io.to(room.id).emit('phaseChange', { phase, state: roomSnapshot(room) });
  }
}

function tick(room) {
  room.timeLeft = Math.max(0, room.timeLeft - 1);
  io.to(room.id).emit('timerTick', room.timeLeft);
  if (room.timeLeft > 0) return;
  clearInterval(room.timer);
  if (room.phase === PHASE.PREP) startPhase(room, PHASE.HUNT);
  else if (room.phase === PHASE.HUNT) { room.huntResult = 'hiders_win'; startPhase(room, PHASE.RESULTS); }
  else if (room.phase === PHASE.RESULTS) backToLobby(room);
}

function sendProximity(room) {
  const map = MAPS[room.mapId];
  room.players.forEach((p, id) => {
    if (p.role !== 'hider' || !p.alive) return;
    const stress = stressLevel(p, room.players);
    p.blendScore = blendScore(p, map.objects);
    io.to(id).emit('proximityUpdate', { stress, blendScore: p.blendScore });
  });
}

function checkWin(room) {
  if (room.phase !== PHASE.HUNT) return;
  const hiders = [...room.players.values()].filter(p => p.role === 'hider');
  const alive = hiders.filter(p => p.alive);
  if (alive.length === 0) {
    room.huntResult = 'seekers_win';
    startPhase(room, PHASE.RESULTS);
  }
}

function buildResults(room) {
  const players = [...room.players.values()];
  players.forEach(p => {
    if (p.role === 'hider' && p.alive) {
      p.score += 100 + Math.round(p.blendScore * 0.5);
    } else if (p.role === 'seeker') {
      const caught = players.filter(h => h.role === 'hider' && !h.alive).length;
      p.score += caught * 30;
      if (room.huntResult === 'seekers_win') p.score += 50;
    }
  });
  room.results = {
    winner: room.huntResult === 'seekers_win' ? 'seekers' : 'hiders',
    players: players.map(p => ({ id: p.id, name: p.name, role: p.role, alive: p.alive, score: p.score, blendScore: p.blendScore }))
  };
}

function backToLobby(room) {
  clearInterval(room.timer);
  clearInterval(room.proximityTimer);
  room.phase = PHASE.LOBBY;
  room.players.forEach(p => {
    p.role = null; p.alive = true; p.color = 0xffffff; p.ready = false;
    p.pose = 'circle'; p.blendScore = 0; p.decoy = null;
  });
  io.to(room.id).emit('phaseChange', { phase: PHASE.LOBBY, state: roomSnapshot(room) });
}

function findRoom(sid) {
  for (const r of rooms.values()) if (r.players.has(sid)) return r;
  return null;
}

function beginRound(room) {
  room.round++;
  assignRoles(room);
  room.phase = PHASE.PREP; // lock joins and settings during the role reveal
  io.to(room.id).emit('gameStarted', { state: roomSnapshot(room) });
  setTimeout(() => startPhase(room, PHASE.PREP), 3500); // role reveal delay
}

// ── ROOM STORE ───────────────────────────────────────────────────────────────
const rooms = new Map();

// ── SOCKET HANDLERS ──────────────────────────────────────────────────────────
io.on('connection', (socket) => {

  socket.on('createRoom', ({ name, mode, mapId }) => {
    const room = mkRoom(socket.id, name, mode, mapId);
    rooms.set(room.id, room);
    socket.join(room.id);
    socket.emit('roomCreated', { roomId: room.id, state: roomSnapshot(room) });
  });

  socket.on('joinRoom', ({ roomId, name }) => {
    const room = rooms.get((roomId || '').toUpperCase());
    if (!room) return socket.emit('gameError', 'Room not found');
    if (room.phase !== PHASE.LOBBY) return socket.emit('gameError', 'Game already started');
    if (room.players.size >= 10) return socket.emit('gameError', 'Room is full');
    const p = mkPlayer(socket.id, name);
    room.players.set(socket.id, p);
    socket.join(room.id);
    socket.emit('roomJoined', { roomId: room.id, state: roomSnapshot(room) });
    socket.to(room.id).emit('playerJoined', { player: { ...p } });
  });

  socket.on('toggleReady', () => {
    const room = findRoom(socket.id);
    if (!room || room.phase !== PHASE.LOBBY) return;
    const p = room.players.get(socket.id);
    p.ready = !p.ready;
    io.to(room.id).emit('playerReady', { id: socket.id, ready: p.ready });
  });

  socket.on('startGame', () => {
    const room = findRoom(socket.id);
    if (!room || room.host !== socket.id) return;
    if (room.phase !== PHASE.LOBBY || room.countdown) return;
    if (room.players.size < 2) return socket.emit('gameError', 'Need at least 2 players');
    let left = COUNTDOWN_SEC;
    io.to(room.id).emit('countdown', left);
    room.countdown = setInterval(() => {
      left--;
      if (room.players.size < 2) {
        clearInterval(room.countdown);
        room.countdown = null;
        io.to(room.id).emit('countdown', null);
        return;
      }
      if (left > 0) return io.to(room.id).emit('countdown', left);
      clearInterval(room.countdown);
      room.countdown = null;
      beginRound(room);
    }, 1000);
  });

  socket.on('changeSettings', ({ mode, mapId }) => {
    const room = findRoom(socket.id);
    if (!room || room.host !== socket.id || room.phase !== PHASE.LOBBY) return;
    if (mode) room.mode = mode;
    if (typeof mapId === 'number') room.mapId = mapId;
    io.to(room.id).emit('settingsChanged', { mode: room.mode, mapId: room.mapId });
  });

  socket.on('playerMove', ({ x, y }) => {
    const room = findRoom(socket.id);
    if (!room || (room.phase !== PHASE.PREP && room.phase !== PHASE.HUNT)) return;
    const p = room.players.get(socket.id);
    if (!p || !p.alive) return;
    p.x = Math.max(20, Math.min(GAME_W - 20, x));
    p.y = Math.max(20, Math.min(GAME_H - 20, y));
    socket.to(room.id).emit('playerMoved', { id: socket.id, x: p.x, y: p.y });
  });

  socket.on('paintSelf', ({ color }) => {
    const room = findRoom(socket.id);
    if (!room || room.phase !== PHASE.PREP) return;
    const p = room.players.get(socket.id);
    if (!p || p.role !== 'hider') return;
    p.color = color;
    io.to(room.id).emit('playerPainted', { id: socket.id, color });
  });

  socket.on('setPose', ({ pose }) => {
    const room = findRoom(socket.id);
    if (!room || room.phase !== PHASE.PREP) return;
    const p = room.players.get(socket.id);
    if (!p || p.role !== 'hider') return;
    if (!['circle', 'rect', 'diamond'].includes(pose)) return;
    p.pose = pose;
    io.to(room.id).emit('playerPosed', { id: socket.id, pose });
  });

  socket.on('investigate', ({ x, y }) => {
    const room = findRoom(socket.id);
    if (!room || room.phase !== PHASE.HUNT) return;
    const seeker = room.players.get(socket.id);
    if (!seeker || seeker.role !== 'seeker' || !seeker.alive) return;
    const now = Date.now();
    if (now - seeker.lastTag < INVESTIGATE_COOLDOWN_MS) return;
    seeker.lastTag = now;

    // Check decoys first
    for (const [pid, p] of room.players) {
      if (p.role !== 'hider' || !p.alive || !p.decoy) continue;
      const d = Math.hypot(x - p.decoy.x, y - p.decoy.y);
      if (d < TAG_RADIUS) {
        p.decoy = null;
        io.to(room.id).emit('decoyPopped', { ownerId: pid, x: p.decoy?.x || x, y: p.decoy?.y || y });
        socket.emit('investigateResult', { caught: false, x, y, wasDecoy: true });
        return;
      }
    }

    // Check real hiders
    let target = null, minD = TAG_RADIUS;
    for (const [pid, p] of room.players) {
      if (p.role !== 'hider' || !p.alive) continue;
      const d = Math.hypot(x - p.x, y - p.y);
      if (d < minD) { minD = d; target = { pid, p }; }
    }

    if (target) {
      target.p.alive = false;
      seeker.score += 30;
      if (room.mode === 'infection') {
        target.p.role = 'seeker';
        target.p.alive = true;
        target.p.color = 0xee3333;
      }
      io.to(room.id).emit('playerCaught', {
        caughtId: target.pid, seekerId: socket.id,
        infected: room.mode === 'infection'
      });
      socket.emit('investigateResult', { caught: true, x, y, caughtId: target.pid });
      checkWin(room);
    } else {
      socket.emit('investigateResult', { caught: false, x, y });
    }
  });

  socket.on('useAbility', ({ ability }) => {
    const room = findRoom(socket.id);
    if (!room || room.phase !== PHASE.HUNT) return;
    const p = room.players.get(socket.id);
    if (!p || !p.alive) return;
    const now = Date.now();

    if (p.role === 'hider') {
      if (ability === 'decoy') {
        if (now < p.ab1cd) return socket.emit('abilityCooldown', { ability, remaining: p.ab1cd - now });
        p.ab1cd = now + 55000;
        p.decoy = { x: p.x, y: p.y, color: p.color, pose: p.pose };
        io.to(room.id).emit('decoyPlaced', { ownerId: socket.id, decoy: p.decoy });
        setTimeout(() => {
          if (p.decoy) { p.decoy = null; io.to(room.id).emit('decoyRemoved', { ownerId: socket.id }); }
        }, 15000);
        socket.emit('abilityUsed', { ability, cooldown: 55000 });
      } else if (ability === 'flashBlend') {
        if (now < p.ab2cd) return socket.emit('abilityCooldown', { ability, remaining: p.ab2cd - now });
        p.ab2cd = now + 40000;
        const map = MAPS[room.mapId];
        let bestColor = p.color, bestD = Infinity;
        for (const obj of map.objects) {
          const d = Math.hypot(p.x - (obj.x + obj.w/2), p.y - (obj.y + obj.h/2));
          if (d < bestD) { bestD = d; bestColor = obj.color; }
        }
        p.color = bestColor;
        io.to(room.id).emit('playerPainted', { id: socket.id, color: bestColor });
        io.to(room.id).emit('abilityActivated', { playerId: socket.id, ability: 'flashBlend', duration: 5000 });
        socket.emit('abilityUsed', { ability, cooldown: 40000 });
      }

    } else if (p.role === 'seeker') {
      if (ability === 'thermal') {
        if (now < p.ab1cd) return socket.emit('abilityCooldown', { ability, remaining: p.ab1cd - now });
        p.ab1cd = now + 28000;
        const hiders = [...room.players.values()].filter(h => h.role === 'hider' && h.alive)
          .map(h => ({ id: h.id, x: h.x, y: h.y }));
        socket.emit('thermalVision', { hiders, duration: 3000 });
        io.to(room.id).emit('abilityActivated', { playerId: socket.id, ability: 'thermal' });
        socket.emit('abilityUsed', { ability, cooldown: 28000 });
      } else if (ability === 'ping') {
        if (now < p.ab2cd) return socket.emit('abilityCooldown', { ability, remaining: p.ab2cd - now });
        p.ab2cd = now + 18000;
        const hiders = [...room.players.values()].filter(h => h.role === 'hider' && h.alive);
        if (hiders.length) {
          let nearest = hiders.reduce((a, b) =>
            Math.hypot(p.x-a.x, p.y-a.y) < Math.hypot(p.x-b.x, p.y-b.y) ? a : b);
          const angle = Math.atan2(nearest.y - p.y, nearest.x - p.x);
          const dist = Math.round(Math.hypot(p.x-nearest.x, p.y-nearest.y));
          socket.emit('pingResult', { angle, dist });
          io.to(room.id).emit('abilityActivated', { playerId: socket.id, ability: 'ping' });
        }
        socket.emit('abilityUsed', { ability, cooldown: 18000 });
      }
    }
  });

  socket.on('disconnect', () => {
    const room = findRoom(socket.id);
    if (!room) return;
    room.players.delete(socket.id);
    socket.to(room.id).emit('playerLeft', { id: socket.id });
    if (room.players.size === 0) {
      clearInterval(room.timer); clearInterval(room.proximityTimer); clearInterval(room.countdown);
      rooms.delete(room.id);
      return;
    }
    if (room.host === socket.id) {
      room.host = room.players.keys().next().value;
      io.to(room.id).emit('hostChanged', { newHost: room.host });
    }
    if (room.phase === PHASE.HUNT) checkWin(room);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`ChromaHide running → http://localhost:${PORT}`));
