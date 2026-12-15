const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_req, res) => res.json({ ok: true }));

const WORD_BANK = [
  // 美食飲料 (10)
  { cat: '美食飲料', a: '珍珠奶茶', b: '鮮奶茶' },
  { cat: '美食飲料', a: '臭豆腐', b: '鹹酥雞' },
  { cat: '美食飲料', a: '滷肉飯', b: '雞肉飯' },
  { cat: '美食飲料', a: '火鍋', b: '燒烤' },
  { cat: '美食飲料', a: '拉麵', b: '烏龍麵' },
  { cat: '美食飲料', a: '薯條', b: '洋芋片' },
  { cat: '美食飲料', a: '水餃', b: '小籠包' },
  { cat: '美食飲料', a: '披薩', b: '漢堡' },
  { cat: '美食飲料', a: '咖啡', b: '紅茶' },
  { cat: '美食飲料', a: '蘋果', b: '水梨' },
  // 生活日常 (10)
  { cat: '生活日常', a: '雨傘', b: '雨衣' },
  { cat: '生活日常', a: '眼鏡', b: '隱形眼鏡' },
  { cat: '生活日常', a: '枕頭', b: '棉被' },
  { cat: '生活日常', a: '手機', b: '平板' },
  { cat: '生活日常', a: '捷運', b: '高鐵' },
  { cat: '生活日常', a: '腳踏車', b: '機車' },
  { cat: '生活日常', a: '牙刷', b: '梳子' },
  { cat: '生活日常', a: '電影院', b: 'KTV' },
  { cat: '生活日常', a: '背包', b: '行李箱' },
  { cat: '生活日常', a: '鬧鐘', b: '手錶' },
  // 動物自然 (8)
  { cat: '動物自然', a: '貓咪', b: '狗狗' },
  { cat: '動物自然', a: '企鵝', b: '北極熊' },
  { cat: '動物自然', a: '蝴蝶', b: '蜜蜂' },
  { cat: '動物自然', a: '太陽', b: '月亮' },
  { cat: '動物自然', a: '海邊', b: '泳池' },
  { cat: '動物自然', a: '櫻花', b: '楓葉' },
  { cat: '動物自然', a: '恐龍', b: '鱷魚' },
  { cat: '動物自然', a: '獅子', b: '老虎' },
  // 動漫遊戲 (10)
  { cat: '動漫遊戲', a: '寶可夢', b: '數碼寶貝' },
  { cat: '動漫遊戲', a: '瑪利歐', b: '音速小子' },
  { cat: '動漫遊戲', a: '鬼滅之刃', b: '咒術迴戰' },
  { cat: '動漫遊戲', a: '航海王', b: '火影忍者' },
  { cat: '動漫遊戲', a: '英雄聯盟', b: '傳說對決' },
  { cat: '動漫遊戲', a: '麥塊', b: '羅布樂思' },
  { cat: '動漫遊戲', a: '柯南', b: '金田一' },
  { cat: '動漫遊戲', a: '哆啦A夢', b: '蠟筆小新' },
  { cat: '動漫遊戲', a: '進擊的巨人', b: '東京喰種' },
  { cat: '動漫遊戲', a: '薩爾達', b: '原神' },
  // 職場校園 (8)
  { cat: '職場校園', a: '薪水小偷', b: '慣老闆' },
  { cat: '職場校園', a: '翹課', b: '請假' },
  { cat: '職場校園', a: '期中考', b: '期末考' },
  { cat: '職場校園', a: '實習生', b: '工讀生' },
  { cat: '職場校園', a: '報告', b: '論文' },
  { cat: '職場校園', a: '老師', b: '教授' },
  { cat: '職場校園', a: '加班', b: '熬夜' },
  { cat: '職場校園', a: '履歷', b: '自傳' },
  // 感情社交 (8)
  { cat: '感情社交', a: '暈船', b: '戀愛腦' },
  { cat: '感情社交', a: '工具人', b: '備胎' },
  { cat: '感情社交', a: '已讀不回', b: '不讀不回' },
  { cat: '感情社交', a: '曖昧', b: '暗戀' },
  { cat: '感情社交', a: '前任', b: '初戀' },
  { cat: '感情社交', a: '渣男', b: '海王' },
  { cat: '感情社交', a: '情勒', b: 'PUA' },
  { cat: '感情社交', a: '網戀', b: '相親' },
  // 爆笑雷霆 (10)
  { cat: '爆笑雷霆', a: '禿頭', b: '光頭' },
  { cat: '爆笑雷霆', a: '放屁', b: '打嗝' },
  { cat: '爆笑雷霆', a: '便秘', b: '拉肚子' },
  { cat: '爆笑雷霆', a: '社死', b: '出糗' },
  { cat: '爆笑雷霆', a: '挖鼻孔', b: '剔牙' },
  { cat: '爆笑雷霆', a: '狐臭', b: '腳臭' },
  { cat: '爆笑雷霆', a: '鬼壓床', b: '作惡夢' },
  { cat: '爆笑雷霆', a: '發酒瘋', b: '斷片' },
  { cat: '爆笑雷霆', a: '月光族', b: '啃老族' },
  { cat: '爆笑雷霆', a: '智商稅', b: '割韭菜' },
  // 影視娛樂 (8)
  { cat: '影視娛樂', a: '籃球', b: '排球' },
  { cat: '影視娛樂', a: '吉他', b: '烏克麗麗' },
  { cat: '影視娛樂', a: '孫悟空', b: '豬八戒' },
  { cat: '影視娛樂', a: '哈利波特', b: '魔戒' },
  { cat: '影視娛樂', a: '口罩', b: '圍巾' },
  { cat: '影視娛樂', a: '演唱會', b: '音樂祭' },
  { cat: '影視娛樂', a: '魔術師', b: '小丑' },
  { cat: '影視娛樂', a: '恐怖片', b: '懸疑片' }
];

const AVATARS = ['🦊', '🐱', '🐶', '🐼', '🦁', '🐸', '🦉', '🐰', '🐻', '🐙', '🦄', '🐯'];
const rooms = new Map();

function roleName(r) {
  return r === 'civilian' ? '平民' : r === 'undercover' ? '臥底' : '白板';
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildSpeakingOrder(alivePlayers, allowUndercoverFirst) {
  const order = shuffle(alivePlayers.map(p => p.id));
  if (!allowUndercoverFirst && order.length > 1) {
    const first = alivePlayers.find(p => p.id === order[0]);
    if (first && first.role === 'undercover') {
      const idx = order.findIndex(id => {
        const pl = alivePlayers.find(p => p.id === id);
        return pl && pl.role !== 'undercover';
      });
      if (idx > 0) [order[0], order[idx]] = [order[idx], order[0]];
    }
  }
  return order;
}

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  do {
    code = Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  } while (rooms.has(code));
  return code;
}

function pickWord(room) {
  const cfg = room.config;
  if (cfg.customMode && cfg.customCiv.trim() && cfg.customUnd.trim()) {
    return { cat: '自訂題目', civWord: cfg.customCiv.trim(), undWord: cfg.customUnd.trim() };
  }
  let pool = WORD_BANK.map((w, idx) => ({ ...w, idx }));
  if (cfg.category && cfg.category !== '全部隨機') {
    pool = pool.filter(w => w.cat === cfg.category);
  }
  let fresh = pool.filter(w => !room.usedWords.includes(w.idx));
  if (fresh.length === 0) {
    room.usedWords = [];
    fresh = pool;
  }
  const chosen = fresh[Math.floor(Math.random() * fresh.length)];
  room.usedWords.push(chosen.idx);
  return Math.random() < 0.5
    ? { cat: chosen.cat, civWord: chosen.a, undWord: chosen.b }
    : { cat: chosen.cat, civWord: chosen.b, undWord: chosen.a };
}

function checkWinCondition(players) {
  const hadSpecial = players.some(p => p.role !== 'civilian');
  const alive = players.filter(p => p.alive);
  const aliveCiv = alive.filter(p => p.role === 'civilian').length;
  const aliveUnd = alive.filter(p => p.role === 'undercover').length;
  const aliveWb = alive.filter(p => p.role === 'whiteboard').length;

  if (!hadSpecial) {
    if (alive.length <= 2) {
      return { winner: 'civilian', reason: '這局沒有臥底也沒有白板，全員其實都是平民！' };
    }
    return null;
  }
  if (aliveUnd === 0 && aliveWb === 0) {
    return { winner: 'civilian', reason: '所有臥底與白板皆已被揪出！' };
  }
  if (aliveUnd > 0 && (aliveUnd >= aliveCiv || alive.length <= 2)) {
    return { winner: 'undercover', reason: '臥底成功潛伏到最後，人數壓制平民！' };
  }
  if (aliveUnd === 0 && aliveWb > 0 && (aliveWb >= aliveCiv || alive.length <= 2)) {
    return { winner: 'whiteboard', reason: '白板成功存活到最後，完美偽裝獲勝！' };
  }
  return null;
}

function clearRoomTimer(room) {
  if (room.turnTimeout) {
    clearTimeout(room.turnTimeout);
    room.turnTimeout = null;
  }
  if (room.game) room.game.turnDeadline = null;
}

function scheduleTurnTimeout(room) {
  clearRoomTimer(room);
  const g = room.game;
  if (!g || g.phase !== 'speaking' || !room.config.enableTimer) return;
  const secs = Math.max(10, Number(room.config.timerSeconds) || 45);
  g.turnDeadline = Date.now() + secs * 1000;
  room.turnTimeout = setTimeout(() => {
    if (!room.game || room.game.phase !== 'speaking') return;
    const aliveOrder = room.game.speakingOrder.filter(id => room.players.find(p => p.id === id && p.alive));
    const currId = aliveOrder[room.game.turnIdx];
    if (!currId) return;
    room.game.clues.push({ round: room.game.round, playerId: currId, text: '（超時跳過發言）' });
    room.game.turnIdx++;
    if (room.game.turnIdx >= aliveOrder.length) {
      room.game.phase = 'voting';
      room.game.votes = {};
      clearRoomTimer(room);
    } else {
      scheduleTurnTimeout(room);
    }
    broadcastRoom(room);
  }, secs * 1000);
}

function finishGame(room, winner, reason) {
  clearRoomTimer(room);
  const g = room.game;
  g.winner = winner;
  g.winReason = reason;
  g.answerChallenge = null;
  g.scoreGains = {};
  if (room.config.enableScoring) {
    const pts = winner === 'civilian' ? 2 : 3;
    room.players.forEach(p => {
      if (p.role === winner) {
        p.score = (p.score || 0) + pts;
        g.scoreGains[p.id] = pts;
      } else {
        g.scoreGains[p.id] = 0;
      }
    });
  }
  g.phase = 'gameover';
}

function serializeForPlayer(room, viewerId) {
  const g = room.game;
  const isOver = g && g.phase === 'gameover';
  return {
    code: room.code,
    hostId: room.hostId,
    matchCount: room.matchCount,
    config: room.config,
    meId: viewerId,
    players: room.players.map(p => ({
      id: p.id,
      name: p.name,
      avatar: p.avatar,
      score: p.score || 0,
      alive: g ? p.alive : true,
      connected: p.connected,
      role: (isOver || (g && !p.alive)) ? p.role : (p.id === viewerId && p.role === 'whiteboard' ? 'whiteboard' : null),
      word: p.id === viewerId ? (p.word || '') : ''
    })),
    game: g ? {
      phase: g.phase,
      round: g.round,
      category: g.wordData.cat,
      speakingOrder: g.speakingOrder,
      turnIdx: g.turnIdx,
      turnDeadline: g.turnDeadline || null,
      clues: g.clues,
      votedIds: Object.keys(g.votes),
      myVote: g.votes[viewerId] || null,
      lastVoteSummary: g.lastVoteSummary,
      pendingWbPlayerId: g.pendingWbPlayerId,
      answerChallenge: g.answerChallenge ? {
        challengerId: g.answerChallenge.challengerId,
        answer: g.answerChallenge.answer,
        votedIds: Object.keys(g.answerChallenge.votes),
        myDecision: g.answerChallenge.votes[viewerId] || null
      } : null,
      winner: g.winner,
      winReason: g.winReason,
      scoreGains: g.scoreGains || {},
      civWord: isOver ? g.wordData.civWord : null,
      undWord: isOver ? g.wordData.undWord : null
    } : null
  };
}

function broadcastRoom(room) {
  room.players.forEach(p => {
    if (p.connected) {
      io.to(p.id).emit('room:state', serializeForPlayer(room, p.id));
    }
  });
}

function startMatch(room, requesterSocket) {
  const total = room.players.length;
  if (total < 3) {
    requesterSocket.emit('room:error', '至少需要 3 位玩家才能開始遊戲！');
    return;
  }
  const { undercoverCount, whiteboardCount, customMode, customCiv, customUnd } = room.config;
  if (undercoverCount + whiteboardCount >= Math.ceil(total / 2)) {
    requesterSocket.emit('room:error', '臥底與白板總數需少於總人數的一半！');
    return;
  }
  if (customMode && (!customCiv.trim() || !customUnd.trim() || customCiv.trim() === customUnd.trim())) {
    requesterSocket.emit('room:error', '請輸入兩個不同的自訂詞語！');
    return;
  }

  clearRoomTimer(room);
  const wordData = pickWord(room);
  let roles = [];
  for (let i = 0; i < undercoverCount; i++) roles.push('undercover');
  for (let i = 0; i < whiteboardCount; i++) roles.push('whiteboard');
  while (roles.length < total) roles.push('civilian');
  roles = shuffle(roles);

  room.players.forEach((p, idx) => {
    p.role = roles[idx];
    p.word = p.role === 'civilian' ? wordData.civWord : p.role === 'undercover' ? wordData.undWord : '';
    p.alive = true;
  });

  room.matchCount++;
  room.game = {
    wordData,
    phase: 'speaking',
    round: 1,
    speakingOrder: buildSpeakingOrder(room.players, room.config.allowUndercoverFirst),
    turnIdx: 0,
    turnDeadline: null,
    clues: [],
    votes: {},
    lastVoteSummary: null,
    pendingWbPlayerId: null,
    answerChallenge: null,
    winner: null,
    winReason: '',
    scoreGains: {}
  };
  scheduleTurnTimeout(room);
  broadcastRoom(room);
}

io.on('connection', socket => {
  let currentRoomCode = null;

  socket.on('room:create', ({ name }) => {
    const cleanName = String(name || '').trim().slice(0, 12) || '房主';
    const code = generateRoomCode();
    const room = {
      code,
      hostId: socket.id,
      matchCount: 0,
      turnTimeout: null,
      usedWords: [],
      config: {
        undercoverCount: 1,
        whiteboardCount: 0,
        category: '全部隨機',
        customMode: false,
        customCiv: '',
        customUnd: '',
        allowWhiteboardGuess: true,
        enableScoring: true,
        enableTimer: false,
        timerSeconds: 45,
        allowUndercoverFirst: false
      },
      players: [{
        id: socket.id,
        name: cleanName,
        avatar: AVATARS[0],
        score: 0,
        role: null,
        word: '',
        alive: true,
        connected: true
      }],
      game: null
    };
    rooms.set(code, room);
    currentRoomCode = code;
    socket.join(code);
    broadcastRoom(room);
  });

  socket.on('room:join', ({ code, name }) => {
    const cleanCode = String(code || '').trim().toUpperCase();
    const cleanName = String(name || '').trim().slice(0, 12) || '玩家';
    const room = rooms.get(cleanCode);
    if (!room) {
      socket.emit('room:error', '找不到這個房間代碼，請確認是否輸入正確！');
      return;
    }
    if (room.game && room.game.phase !== 'gameover') {
      socket.emit('room:error', '該房間正在遊戲中，請等本局結束後再加入！');
      return;
    }
    if (room.players.length >= 12) {
      socket.emit('room:error', '房間人數已滿（上限 12 人）！');
      return;
    }
    const avatar = AVATARS[room.players.length % AVATARS.length];
    room.players.push({
      id: socket.id,
      name: cleanName,
      avatar,
      score: 0,
      role: null,
      word: '',
      alive: true,
      connected: true
    });
    currentRoomCode = cleanCode;
    socket.join(cleanCode);
    broadcastRoom(room);
  });

  socket.on('room:updateConfig', patch => {
    const room = rooms.get(currentRoomCode);
    if (!room || room.hostId !== socket.id) return;
    room.config = { ...room.config, ...patch };
    room.config.undercoverCount = Math.max(0, Math.min(3, Number(room.config.undercoverCount) || 0));
    room.config.whiteboardCount = Math.max(0, Math.min(2, Number(room.config.whiteboardCount) || 0));
    room.config.timerSeconds = [30, 45, 60].includes(Number(room.config.timerSeconds)) ? Number(room.config.timerSeconds) : 45;
    broadcastRoom(room);
  });

  socket.on('room:resetScores', () => {
    const room = rooms.get(currentRoomCode);
    if (!room || room.hostId !== socket.id) return;
    room.players.forEach(p => { p.score = 0; });
    broadcastRoom(room);
  });

  socket.on('game:start', () => {
    const room = rooms.get(currentRoomCode);
    if (!room || room.hostId !== socket.id) return;
    startMatch(room, socket);
  });

  socket.on('game:submitClue', ({ text }) => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game || room.game.phase !== 'speaking') return;
    const g = room.game;
    const aliveOrder = g.speakingOrder.filter(id => room.players.find(p => p.id === id && p.alive));
    if (aliveOrder[g.turnIdx] !== socket.id) return;

    const player = room.players.find(p => p.id === socket.id);
    const clean = String(text || '').trim().slice(0, 45);
    if (!clean) return;
    if (player.word && clean.includes(player.word)) {
      socket.emit('room:error', '不能直接說出自己的詞語喔！');
      return;
    }

    g.clues.push({ round: g.round, playerId: player.id, text: clean });
    g.turnIdx++;
    if (g.turnIdx >= aliveOrder.length) {
      g.phase = 'voting';
      g.votes = {};
      clearRoomTimer(room);
    } else {
      scheduleTurnTimeout(room);
    }
    broadcastRoom(room);
  });

  socket.on('game:undercoverAnswer', ({ answer }) => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game) return;
    const g = room.game;
    if (g.phase !== 'speaking' && g.phase !== 'voting') return;
    const challenger = room.players.find(p => p.id === socket.id && p.alive);
    if (!challenger) return;
    const clean = String(answer || '').trim().slice(0, 24);
    if (!clean) {
      socket.emit('room:error', '請輸入你要搶答的平民詞！');
      return;
    }
    clearRoomTimer(room);
    g.answerChallenge = { challengerId: socket.id, answer: clean, votes: {} };
    g.phase = 'answer-review';
    broadcastRoom(room);
  });

  socket.on('game:reviewAnswer', ({ decision }) => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game || room.game.phase !== 'answer-review' || !room.game.answerChallenge) return;
    const g = room.game;
    const ch = g.answerChallenge;
    if (socket.id === ch.challengerId) return;
    const voter = room.players.find(p => p.id === socket.id && p.alive);
    if (!voter) return;
    if (decision !== 'approve' && decision !== 'reject') return;

    ch.votes[socket.id] = decision;
    const eligible = room.players.filter(p => p.alive && p.id !== ch.challengerId);
    if (Object.keys(ch.votes).length >= eligible.length) {
      const approveCount = Object.values(ch.votes).filter(v => v === 'approve').length;
      const rejectCount = Object.values(ch.votes).filter(v => v === 'reject').length;
      const passed = approveCount > rejectCount;
      const challenger = room.players.find(p => p.id === ch.challengerId);

      if (passed && (challenger.role === 'undercover' || challenger.role === 'whiteboard')) {
        const label = challenger.role === 'undercover' ? '臥底' : '白板';
        finishGame(room, challenger.role, `${label} ${challenger.name} 搶答「${ch.answer}」獲眾人表決通過（${approveCount} 通過 / ${rejectCount} 不通過），直接獲勝！`);
      } else {
        challenger.alive = false;
        g.lastVoteSummary = {
          isAnswerReview: true,
          passed: false,
          headline: passed
            ? `😅 烏龍自曝！${challenger.avatar} ${challenger.name} 其實是平民，搶答「${ch.answer}」後直接出局！`
            : `❌ ${challenger.avatar} ${challenger.name} 搶答「${ch.answer}」未獲通過（${approveCount} 通過 / ${rejectCount} 不通過），直接出局（身分：${roleName(challenger.role)}）！`,
          reviewVotes: { ...ch.votes },
          approveCount,
          rejectCount
        };
        g.answerChallenge = null;
        const win = checkWinCondition(room.players);
        if (win) finishGame(room, win.winner, win.reason);
        else g.phase = 'vote-result';
      }
    }
    broadcastRoom(room);
  });

  socket.on('game:vote', ({ targetId }) => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game || room.game.phase !== 'voting') return;
    const g = room.game;
    const voter = room.players.find(p => p.id === socket.id && p.alive);
    const target = room.players.find(p => p.id === targetId && p.alive);
    if (!voter || !target || voter.id === target.id) return;

    g.votes[voter.id] = target.id;
    const alivePlayers = room.players.filter(p => p.alive);

    if (Object.keys(g.votes).length >= alivePlayers.length) {
      const tally = {};
      alivePlayers.forEach(p => { tally[p.id] = 0; });
      Object.values(g.votes).forEach(tId => { tally[tId] = (tally[tId] || 0) + 1; });
      const maxVotes = Math.max(...Object.values(tally));
      const topIds = Object.keys(tally).filter(id => tally[id] === maxVotes);

      if (topIds.length > 1) {
        g.lastVoteSummary = { votes: { ...g.votes }, tally, tie: true, eliminatedId: null };
        g.phase = 'vote-result';
      } else {
        const elimId = topIds[0];
        const elimPlayer = room.players.find(p => p.id === elimId);
        elimPlayer.alive = false;
        g.lastVoteSummary = { votes: { ...g.votes }, tally, tie: false, eliminatedId: elimId };

        if (elimPlayer.role === 'whiteboard' && room.config.allowWhiteboardGuess) {
          g.pendingWbPlayerId = elimId;
          g.phase = 'wb-guess';
        } else {
          const win = checkWinCondition(room.players);
          if (win) finishGame(room, win.winner, win.reason);
          else g.phase = 'vote-result';
        }
      }
    }
    broadcastRoom(room);
  });

  socket.on('game:wbGuess', ({ guess }) => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game || room.game.phase !== 'wb-guess') return;
    const g = room.game;
    if (g.pendingWbPlayerId !== socket.id) return;
    const wb = room.players.find(p => p.id === socket.id);
    const clean = String(guess || '').trim();
    if (!clean) return;

    g.pendingWbPlayerId = null;
    if (clean === g.wordData.civWord) {
      finishGame(room, 'whiteboard', `白板 ${wb.name} 猜中平民詞「${g.wordData.civWord}」，奇蹟逆轉獲勝！`);
    } else {
      const win = checkWinCondition(room.players);
      if (win) finishGame(room, win.winner, win.reason);
      else g.phase = 'vote-result';
    }
    broadcastRoom(room);
  });

  socket.on('game:nextRound', () => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game || room.game.phase !== 'vote-result') return;
    if (room.hostId !== socket.id) return;
    const g = room.game;
    g.round++;
    g.phase = 'speaking';
    const alive = room.players.filter(p => p.alive);
    g.speakingOrder = buildSpeakingOrder(alive, room.config.allowUndercoverFirst);
    g.turnIdx = 0;
    g.votes = {};
    scheduleTurnTimeout(room);
    broadcastRoom(room);
  });

  socket.on('game:backToLobby', () => {
    const room = rooms.get(currentRoomCode);
    if (!room || room.hostId !== socket.id) return;
    clearRoomTimer(room);
    room.game = null;
    room.players.forEach(p => { p.role = null; p.word = ''; p.alive = true; });
    broadcastRoom(room);
  });

  socket.on('disconnect', () => {
    if (!currentRoomCode) return;
    const room = rooms.get(currentRoomCode);
    if (!room) return;
    if (!room.game || room.game.phase === 'gameover') {
      room.players = room.players.filter(p => p.id !== socket.id);
    } else {
      const p = room.players.find(x => x.id === socket.id);
      if (p) p.connected = false;
    }
    if (room.players.filter(p => p.connected).length === 0) {
      clearRoomTimer(room);
      rooms.delete(currentRoomCode);
      return;
    }
    if (room.hostId === socket.id) {
      const nextHost = room.players.find(p => p.connected);
      if (nextHost) room.hostId = nextHost.id;
    }
    broadcastRoom(room);
  });
});

server.listen(PORT, () => {
  console.log(`Undercover Online server listening on http://localhost:${PORT}`);
});
