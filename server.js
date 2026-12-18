
// Servidor compartilhado do Cosmic Bingo RPG.
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const fs = require("fs");
const path = require("path");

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

const defaultPrizes = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  name: `Prêmio ${String(i + 1).padStart(2, "0")}`,
  description: "Edite este prêmio no painel do Magneto."
}));

function loadState() {
  try {
    const d = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));

    return {
      prizes: Array.isArray(d.prizes) && d.prizes.length >= 30
        ? d.prizes : defaultPrizes,
      drawn: Array.isArray(d.drawn) ? d.drawn : [],
      drawRecords: Array.isArray(d.drawRecords) ? d.drawRecords : [],
      players: d.players && typeof d.players === "object" ? d.players : {},
      eventStatus: ["waiting", "active", "paused", "finished"].includes(d.eventStatus)
        ? d.eventStatus : "waiting"
    };
  } catch {
    return {
      prizes: defaultPrizes,
      drawn: [],
      drawRecords: [],
      players: {},
      eventStatus: "waiting"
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
    drawn: state.drawn,
    drawRecords: state.drawRecords,
    players: state.players,
    eventStatus: state.eventStatus
  }, null, 2));
}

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

function publicState() {
  return {
    prizes: state.prizes,
    drawn: state.drawn,
    drawRecords: state.drawRecords,
    eventStatus: state.eventStatus,
    players: Object.values(state.players).map(p => ({
      character: p.character,
      characterId: p.characterId || null,
      avatarIndex: p.avatarIndex,
      card: p.card
    }))
  };
}

function broadcast() {
  io.emit("state", publicState());
}

// Controle de conexões ativas por personagem
const activeCharacters = new Map();

io.on("connection", socket => {
  socket.emit("state", publicState());

  socket.on("join", (data = {}) => {
    const name = String(data.character || "").trim().slice(0, 28);

    if (!name) {
      return socket.emit("errorMessage", "Digite o nome do personagem.");
    }

    const character = findCharacter(name);

    if (!character) {
      return socket.emit(
        "errorMessage",
        "Personagem não encontrado. Escolha um personagem da Marvel ou DC."
      );
    }

    // O nome precisa corresponder ao personagem oficial.
    const key = `character:${character.id}`;

    // Impede duas conexões simultâneas com o mesmo personagem.
    const activeSocket = activeCharacters.get(character.id);

    if (activeSocket && activeSocket !== socket.id) {
      return socket.emit(
        "errorMessage",
        "Este personagem já está sendo utilizado por outra pessoa."
      );
    }

    const isAdmin =
      character.id === "magneto" &&
      typeof data.adminPassword === "string" &&
      data.adminPassword.length > 0 &&
      data.adminPassword === ADMIN_PASSWORD;

    const avatarIndex = Math.max(
      0,
      Math.min(2, Number(data.avatarIndex) || 0)
    );

    if (!state.players[key]) {
      state.players[key] = {
        character: character.name,
        characterId: character.id,
        card: makeCard(),
        avatarIndex
      };
    } else {
      state.players[key].character = character.name;
      state.players[key].characterId = character.id;
      state.players[key].avatarIndex = avatarIndex;
    }

    activeCharacters.set(character.id, socket.id);

    saveState();

    socket.data.playerKey = key;
    socket.data.characterId = character.id;
    socket.data.isAdmin = isAdmin;

    socket.emit("joined", {
      character: state.players[key].character,
      characterId: character.id,
      card: state.players[key].card,
      avatarIndex: state.players[key].avatarIndex,
      isAdmin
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

    const used = new Set(
      state.drawRecords.map(r => r.prizeId)
    );

    const available = state.prizes.filter(
      p => !used.has(p.id)
    );

    let prize = null;

    if (available.length) {
      prize = available[
        Math.floor(Math.random() * available.length)
      ];

      state.drawRecords.push({
        number,
        prizeId: prize.id,
        prizeName: prize.name,
        prizeDescription: prize.description
      });
    }

    saveState();

    io.emit("numberDrawn", { number, prize });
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
    } else if (action === "finish") {
      state.eventStatus = "finished";
    } else if (action === "reset") {
      state.drawn = [];
      state.drawRecords = [];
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
