// Servidor compartilhado do Cosmic Bingo RPG.
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const fs = require("fs");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "troque-esta-senha";

app.use(express.static(path.join(__dirname, "public")));
// Em produção, configure DATA_DIR=/var/data e monte um disco persistente nesse caminho.
const DATA_DIR = process.env.DATA_DIR || __dirname;
fs.mkdirSync(DATA_DIR, { recursive: true });
const DATA_FILE = path.join(DATA_DIR, "data.json");
const defaultPrizes = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1, name: `Prêmio ${String(i + 1).padStart(2, "0")}`,
  description: "Edite este prêmio no painel do Magneto."
}));

function loadState() {
  try {
    const d = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    return {
      prizes: Array.isArray(d.prizes) && d.prizes.length >= 30 ? d.prizes : defaultPrizes,
      drawn: Array.isArray(d.drawn) ? d.drawn : [],
      drawRecords: Array.isArray(d.drawRecords) ? d.drawRecords : [],
      players: d.players && typeof d.players === "object" ? d.players : {},
      eventStatus: ["waiting", "active", "paused", "finished"].includes(d.eventStatus) ? d.eventStatus : "waiting"
    };
  } catch {
    return { prizes: defaultPrizes, drawn: [], drawRecords: [], players: {}, eventStatus: "waiting" };
  }
}
const state = loadState();
function saveState() {
  fs.writeFileSync(DATA_FILE, JSON.stringify({
    prizes: state.prizes, drawn: state.drawn, drawRecords: state.drawRecords,
    players: state.players, eventStatus: state.eventStatus
  }, null, 2));
}
function normalizeName(name) { return String(name || "").trim().toLocaleLowerCase("pt-BR"); }
function makeCard() {
  const cols = [];
  for (let c = 0; c < 5; c++) {
    const pool = Array.from({length:15}, (_,i)=>c*15+i+1);
    for (let i=pool.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
    cols.push(pool.slice(0,5).sort((a,b)=>a-b));
  }
  const card = Array.from({length:5},(_,r)=>cols.map(col=>col[r]));
  card[2][2] = "LIVRE";
  return card;
}
function publicState() {
  return {
    prizes: state.prizes, drawn: state.drawn, drawRecords: state.drawRecords,
    eventStatus: state.eventStatus,
    players: Object.values(state.players).map(p=>({character:p.character, avatarIndex:p.avatarIndex, card:p.card}))
  };
}
function broadcast(){ io.emit("state", publicState()); }

io.on("connection", socket => {
  socket.emit("state", publicState());

  socket.on("join", ({character, adminPassword, avatarIndex}) => {
    const name = String(character || "").trim().slice(0,28);
    if (!name) return socket.emit("errorMessage","Digite o nome do personagem.");
    const key = normalizeName(name);
    const isAdmin = key === "magneto" && typeof adminPassword === "string" &&
      adminPassword.length > 0 && adminPassword === ADMIN_PASSWORD;
    // Cartela e avatar ficam salvos pelo nome do personagem para sobreviver a atualizações.
    if (!state.players[key]) {
      state.players[key] = { character:name, card:makeCard(), avatarIndex:Math.max(0,Math.min(2,Number(avatarIndex)||0)) };
    } else {
      state.players[key].character = name;
      state.players[key].avatarIndex = Math.max(0,Math.min(2,Number(avatarIndex)||0));
    }
    saveState();
    socket.data.playerKey = key;
    socket.data.isAdmin = isAdmin;
    socket.emit("joined", {
      character:state.players[key].character, card:state.players[key].card,
      avatarIndex:state.players[key].avatarIndex, isAdmin
    });
    broadcast();
  });

  socket.on("draw", () => {
    if (!socket.data.isAdmin) return socket.emit("errorMessage","Apenas Magneto pode controlar o sorteio.");
    if (state.eventStatus !== "active") return socket.emit("errorMessage","O evento precisa estar iniciado para sortear.");
    const remaining = Array.from({length:75},(_,i)=>i+1).filter(n=>!state.drawn.includes(n));
    if (!remaining.length) return socket.emit("errorMessage","Todos os números já foram sorteados.");
    const number = remaining[Math.floor(Math.random()*remaining.length)];
    state.drawn.push(number);
    // Até 30 números sorteados recebem um brinde aleatório ainda não atribuído.
    const used = new Set(state.drawRecords.map(r=>r.prizeId));
    const available = state.prizes.filter(p=>!used.has(p.id));
    let prize = null;
    if (available.length) {
      prize = available[Math.floor(Math.random()*available.length)];
      state.drawRecords.push({number, prizeId:prize.id, prizeName:prize.name, prizeDescription:prize.description});
    }
    saveState();
    io.emit("numberDrawn", {number, prize});
    broadcast();
  });

  socket.on("editPrize", ({id,name,description}) => {
    if (!socket.data.isAdmin) return socket.emit("errorMessage","Acesso administrativo necessário.");
    const prize = state.prizes.find(p=>p.id===Number(id));
    if (!prize) return socket.emit("errorMessage","Prêmio não encontrado.");
    prize.name = String(name||"").trim().slice(0,60) || `Prêmio ${id}`;
    prize.description = String(description||"").trim().slice(0,180);
    // Atualiza também a cópia exibida no histórico, se ainda existir.
    state.drawRecords.forEach(r=>{if(r.prizeId===prize.id){r.prizeName=prize.name;r.prizeDescription=prize.description;}});
    saveState(); broadcast();
  });

  socket.on("eventControl", action => {
    if (!socket.data.isAdmin) return socket.emit("errorMessage","Acesso administrativo necessário.");
    if (action === "start" && state.eventStatus !== "finished") state.eventStatus = "active";
    else if (action === "pause" && state.eventStatus === "active") state.eventStatus = "paused";
    else if (action === "finish") state.eventStatus = "finished";
    else if (action === "reset") {
      state.drawn=[]; state.drawRecords=[]; state.eventStatus="waiting";
    }
    saveState(); broadcast();
  });
  socket.on("disconnect",()=>{});
});
server.listen(PORT, "0.0.0.0", () => console.log(`Cosmic Bingo RPG rodando na porta ${PORT}`));
