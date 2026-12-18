
// Servidor compartilhado do Cosmic Bingo RPG.
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const multer = require("multer");

const {
  characters,
  normalizeCharacterName,
  findCharacter
} = require("./characters");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "troque-esta-senha";

app.use(express.static(path.join(__dirname, "public")));

// Dados persistentes
const DATA_DIR = process.env.DATA_DIR || __dirname;
fs.mkdirSync(DATA_DIR, { recursive: true });

const DATA_FILE = path.join(DATA_DIR, "data.json");
const AVATAR_DIR = path.join(DATA_DIR, "avatars");
fs.mkdirSync(AVATAR_DIR, { recursive: true });
app.use("/uploads/avatars", express.static(AVATAR_DIR, { maxAge: "7d" }));

const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, callback) => {
    const ok = ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype);
    callback(ok ? null : new Error("Formato inválido. Use JPG, PNG ou WEBP."), ok);
  }
});

const prizeCategories = ["horizontal", "vertical", "diagonal", "full"];
const defaultPrizes = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  name: `Prêmio ${String(i + 1).padStart(2, "0")}`,
  description: "Edite este prêmio no painel do Magneto."
}));
const makePrizeLists = source => Object.fromEntries(prizeCategories.map(category => [category, (source || defaultPrizes).map(item => ({ ...item }))]));

function loadState() {
  try {
    const d = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));

    return {
      prizes: Array.isArray(d.prizes) && d.prizes.length >= 30 ? d.prizes : defaultPrizes,
      prizesByCategory: d.prizesByCategory && typeof d.prizesByCategory === "object"
        ? Object.fromEntries(prizeCategories.map(category => [category, Array.isArray(d.prizesByCategory[category]) ? d.prizesByCategory[category] : (Array.isArray(d.prizes) && d.prizes.length >= 30 ? d.prizes : defaultPrizes).map(item => ({ ...item }))]))
        : makePrizeLists(Array.isArray(d.prizes) && d.prizes.length >= 30 ? d.prizes : defaultPrizes),
      prizesAwardedByCategory: d.prizesAwardedByCategory && typeof d.prizesAwardedByCategory === "object"
        ? Object.fromEntries(prizeCategories.map(category => [category, Array.isArray(d.prizesAwardedByCategory[category]) ? d.prizesAwardedByCategory[category] : []]))
        : Object.fromEntries(prizeCategories.map(category => [category, []])),
      drawn: Array.isArray(d.drawn) ? d.drawn : [],
      drawRecords: Array.isArray(d.drawRecords) ? d.drawRecords : [],
      prizesAwarded: Array.isArray(d.prizesAwarded) ? d.prizesAwarded : [],
      players: d.players && typeof d.players === "object" ? d.players : {},
      eventStatus: ["waiting", "active", "paused", "finished"].includes(d.eventStatus)
        ? d.eventStatus : "waiting",
      winners: d.winners && typeof d.winners === "object" ? d.winners : { horizontal: null, vertical: null, diagonal: null, full: null },
      victories: d.victories && typeof d.victories === "object" ? d.victories : {}
    };
  } catch {
    return {
      prizes: defaultPrizes,
      prizesByCategory: makePrizeLists(defaultPrizes),
      prizesAwardedByCategory: Object.fromEntries(prizeCategories.map(category => [category, []])),
      drawn: [],
      drawRecords: [],
      prizesAwarded: [],
      players: {},
      eventStatus: "waiting",
      winners: { horizontal: null, vertical: null, diagonal: null, full: null },
      victories: {}
    };
  }
}

const state = loadState();

// Migra jogadores antigos para identificadores oficiais.
// Não apaga jogadores que não estejam no catálogo.
function migratePlayers() {
  const migrated = {};

  for (const [oldKey, player] of Object.entries(state.players)) {
    const character = findCharacter(player.character);

    if (character) {
      const newKey = `character:${character.id}`;

      if (!migrated[newKey]) {
        migrated[newKey] = {
          ...player,
          character: character.name,
          characterId: character.id
        };
      }
    } else {
      migrated[oldKey] = player;
    }
  }

  state.players = migrated;
}

migratePlayers();

function saveState() {
  fs.writeFileSync(DATA_FILE, JSON.stringify({
    prizes: state.prizes,
    prizesByCategory: state.prizesByCategory,
    prizesAwardedByCategory: state.prizesAwardedByCategory,
    drawn: state.drawn,
    drawRecords: state.drawRecords,
    prizesAwarded: state.prizesAwarded,
    players: state.players,
    eventStatus: state.eventStatus,
    winners: state.winners,
    victories: state.victories
  }, null, 2));
}

// Magneto é exclusivamente administrador: remove qualquer cartela antiga dele.
for (const [key, player] of Object.entries(state.players)) {
  if (player.characterId === "magneto" || findCharacter(player.character)?.id === "magneto") {
    delete state.players[key];
  }
}
saveState();

// Upload de avatar: valida a assinatura real do arquivo antes de gravar.
app.post("/api/avatar", (req, res) => {
  avatarUpload.single("avatar")(req, res, error => {
    if (error) return res.status(400).json({ error: error.message || "Falha no envio." });
    if (!req.file) return res.status(400).json({ error: "Selecione uma imagem." });

    const b = req.file.buffer;
    const jpeg = b.length >= 3 && b[0] === 255 && b[1] === 216 && b[2] === 255;
    const png = b.length >= 8 && b.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
    const webp = b.length >= 12 && b.toString("ascii",0,4) === "RIFF" && b.toString("ascii",8,12) === "WEBP";
    if (!jpeg && !png && !webp) return res.status(400).json({ error: "Imagem inválida. Envie JPG, PNG ou WEBP." });

    const ext = jpeg ? ".jpg" : png ? ".png" : ".webp";
    const filename = crypto.randomUUID() + ext;
    fs.writeFileSync(path.join(AVATAR_DIR, filename), b);
    res.status(201).json({ url: "/uploads/avatars/" + filename });
  });
});

// Busca de personagens
app.get("/api/characters/search", (req, res) => {
  const query = normalizeCharacterName(req.query.q || "");

  if (!query) {
    return res.json([]);
  }

  const results = characters
    .filter(character =>
      normalizeCharacterName(character.name).includes(query) ||
      character.aliases.some(alias =>
        normalizeCharacterName(alias).includes(query)
      )
    )
    .slice(0, 10)
    .map(character => ({
      id: character.id,
      name: character.name,
      universe: character.universe
    }));

  res.json(results);
});

// Personagem disponível no catálogo
app.get("/api/characters", (req, res) => {
  res.json(characters.map(character => ({
    id: character.id,
    name: character.name,
    universe: character.universe
  })));
});

// Personagens que já estão registrados
function getRegisteredCharacters() {
  return Object.values(state.players)
    .filter(player => player.characterId)
    .map(player => player.characterId);
}

function makeCard() {
  const cols = [];

  for (let c = 0; c < 5; c++) {
    const pool = Array.from({ length: 15 }, (_, i) => c * 15 + i + 1);

    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    cols.push(pool.slice(0, 5).sort((a, b) => a - b));
  }

  const card = Array.from({ length: 5 }, (_, r) =>
    cols.map(col => col[r])
  );

  card[2][2] = "LIVRE";

  return card;
}

function publicState(forAdmin = false) {
  const result = {
    drawn: state.drawn,
    drawRecords: state.drawRecords,
    eventStatus: state.eventStatus,
    winners: state.winners,
    players: Object.values(state.players).map(p => ({
      character: p.character,
      characterId: p.characterId || null,
      avatarIndex: p.avatarIndex,
      avatarUrl: p.avatarUrl || null,
      victories: Number(state.victories[p.characterId] || 0)
    }))
  };
  if (forAdmin) {
    result.prizes = state.prizes;
    result.prizesByCategory = state.prizesByCategory;
    result.adminCards = Object.values(state.players).map(p => ({
      character: p.character,
      card: p.card,
      avatarUrl: p.avatarUrl || null
    }));
  }
  return result;
}

function broadcast() {
  for (const socket of io.sockets.sockets.values()) {
    socket.emit("state", publicState(Boolean(socket.data.isAdmin)));
  }
}

function hasLine(card, drawn, cells) {
  return cells.every(([r, c]) => card[r][c] === "LIVRE" || drawn.includes(card[r][c]));
}

function winningLines(type) {
  if (type === "horizontal") return Array.from({length:5}, (_,r) => Array.from({length:5},(_,c)=>[r,c]));
  if (type === "vertical") return Array.from({length:5}, (_,c) => Array.from({length:5},(_,r)=>[r,c]));
  if (type === "diagonal") return [
    Array.from({length:5},(_,i)=>[i,i]),
    Array.from({length:5},(_,i)=>[i,4-i])
  ];
  return [];
}

function playerHasClaim(card, type) {
  if (type === "full") {
    return card.every(row => row.every(value => value === "LIVRE" || state.drawn.includes(value)));
  }
  return winningLines(type).some(line => hasLine(card, state.drawn, line));
}

// Controle de conexões ativas por personagem
const activeCharacters = new Map();

io.on("connection", socket => {
  socket.emit("state", publicState());

  socket.on("join", (data = {}) => {
    const name = String(data.character || "").trim().slice(0, 28);
    if (!name) return socket.emit("errorMessage", "Digite o nome do personagem.");
    const character = findCharacter(name);
    if (!character) return socket.emit("errorMessage", "Personagem não encontrado. Escolha um personagem da Marvel ou DC.");

    const isMagneto = character.id === "magneto";
    const isAdmin = isMagneto &&
      typeof data.adminPassword === "string" &&
      data.adminPassword.length > 0 &&
      data.adminPassword === ADMIN_PASSWORD;
    if (isMagneto && !isAdmin) {
      return socket.emit("errorMessage", "A senha administrativa do Magneto está incorreta.");
    }

    const activeSocket = activeCharacters.get(character.id);
    if (activeSocket && activeSocket !== socket.id) {
      return socket.emit("errorMessage", "Este personagem já está sendo utilizado por outra pessoa.");
    }

    if (isAdmin) {
      activeCharacters.set(character.id, socket.id);
      socket.data.characterId = character.id;
      socket.data.isAdmin = true;
      socket.emit("joined", {
        character: character.name, characterId: character.id,
        card: null, avatarUrl: null, isAdmin: true
      });
      socket.emit("state", publicState(true));
      return;
    }

    const key = `character:${character.id}`;
    const avatarIndex = Math.max(0, Math.min(1, Number(data.avatarIndex) || 0));
    const requestedAvatarUrl = typeof data.avatarUrl === "string" ? data.avatarUrl : "";
    const filename = path.basename(requestedAvatarUrl);
    const storedAvatar = path.join(AVATAR_DIR, filename);
    const avatarUrl = requestedAvatarUrl.startsWith("/uploads/avatars/") &&
      filename === requestedAvatarUrl.slice("/uploads/avatars/".length) &&
      fs.existsSync(storedAvatar) && fs.statSync(storedAvatar).isFile()
        ? requestedAvatarUrl : null;

    if (!state.players[key]) {
      state.players[key] = {
        character: character.name, characterId: character.id,
        card: makeCard(), avatarIndex, avatarUrl
      };
    } else {
      Object.assign(state.players[key], {
        character: character.name, characterId: character.id,
        avatarIndex, avatarUrl
      });
    }
    activeCharacters.set(character.id, socket.id);
    saveState();
    socket.data.playerKey = key;
    socket.data.characterId = character.id;
    socket.data.isAdmin = false;
    socket.emit("joined", {
      character: state.players[key].character,
      characterId: character.id, card: state.players[key].card,
      avatarIndex, avatarUrl, isAdmin: false
    });
    broadcast();
  });

  socket.on("draw", () => {
    if (!socket.data.isAdmin) {
      return socket.emit(
        "errorMessage",
        "Apenas Magneto pode controlar o sorteio."
      );
    }

    if (state.eventStatus !== "active") {
      return socket.emit(
        "errorMessage",
        "O evento precisa estar iniciado para sortear."
      );
    }

    const remaining = Array.from(
      { length: 75 },
      (_, i) => i + 1
    ).filter(n => !state.drawn.includes(n));

    if (!remaining.length) {
      return socket.emit(
        "errorMessage",
        "Todos os números já foram sorteados."
      );
    }

    const number = remaining[
      Math.floor(Math.random() * remaining.length)
    ];

    state.drawn.push(number);

    // Números sorteados não distribuem prêmios.
    saveState();

    io.emit("numberDrawn", { number, prize: null });
    broadcast();
  });

  socket.on("claimBingo", type => {
    const allowed = ["horizontal", "vertical", "diagonal", "full"];
    if (!socket.data.playerKey || socket.data.isAdmin) {
      return socket.emit("errorMessage", "Entre como jogador para anunciar seu bingo.");
    }
    if (!allowed.includes(type)) {
      return socket.emit("errorMessage", "Categoria de bingo inválida.");
    }
    if (state.eventStatus !== "active" && state.eventStatus !== "paused") {
      return socket.emit("errorMessage", "A partida não está em andamento.");
    }
    if (state.winners[type]) {
      return socket.emit("errorMessage", "Essa categoria já tem um vencedor.");
    }
    const player = state.players[socket.data.playerKey];
    if (!player || !playerHasClaim(player.card, type)) {
      return socket.emit("errorMessage", "Ainda não completou essa categoria. Confira os números sorteados!");
    }

    state.winners[type] = player.character;
    state.victories[player.characterId] = Number(state.victories[player.characterId] || 0) + 1;

    let prize = null;
    if (type === "full") {
      state.eventStatus = "finished";
    }

    // Cada categoria possui sua própria fila independente de prêmios.
    const categoryPrizes = state.prizesByCategory[type] || [];
    const awardedIds = state.prizesAwardedByCategory[type] || [];
    const nextPrize = [...categoryPrizes].sort((a, b) => Number(a.id) - Number(b.id))
      .find(item => !awardedIds.includes(Number(item.id)));
    if (nextPrize) {
      prize = nextPrize;
      awardedIds.push(Number(nextPrize.id));
      state.prizesAwardedByCategory[type] = awardedIds;
      state.drawRecords.push({
        number: state.drawn[state.drawn.length - 1] || null,
        prizeId: nextPrize.id,
        prizeName: nextPrize.name,
        prizeDescription: nextPrize.description,
        winner: player.character,
        category: type
      });
    }

    saveState();
    io.emit("winAnnouncement", { character: player.character, type, prize });
    broadcast();
  });

  socket.on("restorePrizes", (items = []) => {
    if (!socket.data.isAdmin) {
      return socket.emit("errorMessage", "Acesso administrativo necessário.");
    }
    if (!Array.isArray(items) || items.length !== 30) {
      return socket.emit("errorMessage", "Backup de prêmios inválido.");
    }
    const restored = [];
    for (let id = 1; id <= 30; id++) {
      const item = items.find(entry => Number(entry.id) === id);
      if (!item) {
        return socket.emit("errorMessage", "Backup de prêmios incompleto.");
      }
      restored.push({
        id,
        name: String(item.name || `Prêmio ${String(id).padStart(2, "0")}`).trim().slice(0, 60),
        description: String(item.description || "").trim().slice(0, 180)
      });
    }
    state.prizes = restored;
    state.drawRecords.forEach(record => {
      const prize = state.prizes.find(item => item.id === record.prizeId);
      if (prize) {
        record.prizeName = prize.name;
        record.prizeDescription = prize.description;
      }
    });
    saveState();
    socket.emit("prizeBackupRestored");
    broadcast();
  });

  socket.on("editCategoryPrize", (data = {}) => {
    if (!socket.data.isAdmin) return socket.emit("errorMessage", "Acesso administrativo necessário.");
    const category = String(data.category || "");
    if (!prizeCategories.includes(category)) return socket.emit("errorMessage", "Categoria inválida.");
    const prize = (state.prizesByCategory[category] || []).find(p => Number(p.id) === Number(data.id));
    if (!prize) return socket.emit("errorMessage", "Prêmio não encontrado.");
    prize.name = String(data.name || "").trim().slice(0, 60) || `Prêmio ${data.id}`;
    prize.description = String(data.description || "").trim().slice(0, 180);
    state.drawRecords.forEach(record => {
      if (record.category === category && Number(record.prizeId) === Number(prize.id)) {
        record.prizeName = prize.name;
        record.prizeDescription = prize.description;
      }
    });
    saveState();
    socket.emit("prizeSaved", { id: prize.id, name: prize.name, category });
    broadcast();
  });

  socket.on("editPrize", (data = {}) => {
    if (!socket.data.isAdmin) {
      return socket.emit(
        "errorMessage",
        "Acesso administrativo necessário."
      );
    }

    const prize = state.prizes.find(
      p => p.id === Number(data.id)
    );

    if (!prize) {
      return socket.emit("errorMessage", "Prêmio não encontrado.");
    }

    prize.name = String(data.name || "").trim().slice(0, 60)
      || `Prêmio ${data.id}`;

    prize.description = String(data.description || "")
      .trim().slice(0, 180);

    state.drawRecords.forEach(record => {
      if (record.prizeId === prize.id) {
        record.prizeName = prize.name;
        record.prizeDescription = prize.description;
      }
    });

    saveState();
    socket.emit("prizeSaved", { id: prize.id, name: prize.name });
    broadcast();
  });

  socket.on("eventControl", action => {
    if (!socket.data.isAdmin) {
      return socket.emit(
        "errorMessage",
        "Acesso administrativo necessário."
      );
    }

    if (action === "start" && state.eventStatus !== "finished") {
      state.eventStatus = "active";
    } else if (action === "pause" && state.eventStatus === "active") {
      state.eventStatus = "paused";
    } else if (action === "finish" && state.winners.full) {
      state.eventStatus = "finished";
    } else if (action === "reset") {
      state.drawn = [];
      state.winners = { horizontal: null, vertical: null, diagonal: null, full: null };
      state.eventStatus = "waiting";
    }

    saveState();
    broadcast();
  });

  socket.on("disconnect", () => {
    const characterId = socket.data.characterId;

    if (
      characterId &&
      activeCharacters.get(characterId) === socket.id
    ) {
      activeCharacters.delete(characterId);
    }
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Cosmic Bingo RPG rodando na porta ${PORT}`);
});
