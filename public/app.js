
const socket = io();
const $ = id => document.getElementById(id);

let joined = false;
let isAdmin = false;
let myCard = null;
let latestState = null;
let selectedAvatar = 0;
let selectedCharacter = null;
let selectedImage = null;
let selectedUploadedUrl = null;
let searchTimer = null;
let searchController = null;

const avatarHost = $("avatarPicker");

// Cria a área de sugestões sem precisar alterar o HTML.
const suggestions = document.createElement("div");
suggestions.id = "characterSuggestions";
suggestions.className = "character-suggestions";
avatarHost.before(suggestions);

function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(
    () => $("toast").classList.remove("show"),
    3000
  );
}

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

const LAST_LOGIN_KEY = "cosmicBingoLastLogin";

function saveLastLogin() {
  if (!selectedCharacter || selectedCharacter.id === "magneto") return false;
  const saved = {
    characterId: selectedCharacter.id,
    characterName: selectedCharacter.name,
    universe: selectedCharacter.universe || "",
    avatarIndex: selectedUploadedUrl ? 0 : selectedAvatar,
    avatarUrl: selectedUploadedUrl || null,
    savedAt: Date.now()
  };
  let savedSomewhere = false;
  try {
    localStorage.setItem(LAST_LOGIN_KEY, JSON.stringify(saved));
    savedSomewhere = true;
  } catch (error) {
    console.warn("Não foi possível gravar no armazenamento local:", error);
  }
  try {
    sessionStorage.setItem(LAST_LOGIN_KEY, JSON.stringify(saved));
    savedSomewhere = true;
  } catch (error) {
    console.warn("Não foi possível gravar na sessão:", error);
  }
  return savedSomewhere;
}

async function restoreLastLogin() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(LAST_LOGIN_KEY) || "null");
  } catch (_) {}
  if (!saved) {
    try {
      saved = JSON.parse(sessionStorage.getItem(LAST_LOGIN_KEY) || "null");
    } catch (_) {}
  }
  if (!saved?.characterName) return;

  try {
    // Primeiro tenta validar no catálogo completo; se a API estiver indisponível,
    // ainda recupera o personagem pelo registro local salvo neste navegador.
    let character = null;
    try {
      const response = await fetch("/api/characters", { cache: "no-store" });
      if (response.ok) {
        const characters = await response.json();
        character = characters.find(item =>
          (saved.characterId && item.id === saved.characterId) ||
          normalize(item.name) === normalize(saved.characterName)
        ) || null;
      }
    } catch (_) {}

    if (!character) {
      character = {
        id: saved.characterId || normalize(saved.characterName),
        name: saved.characterName,
        universe: saved.universe || ""
      };
    }
    if (character.id === "magneto") return;

    selectCharacter(character);
    if (saved.avatarUrl) {
      selectedImage = saved.avatarUrl;
      selectedUploadedUrl = saved.avatarUrl;
      $("uploadPreviewImage").src = saved.avatarUrl;
      $("uploadPreview").classList.remove("hidden");
    } else {
      const choice = [...avatarHost.querySelectorAll(".avatar-choice")]
        .find(el => el.querySelector("span")?.textContent ===
          (Number(saved.avatarIndex) === 1 ? "Avatar feminino" : "Avatar masculino"));
      if (choice) choice.click();
    }
    showToast("Personagem recuperado! Você pode trocar antes de entrar.");
  } catch (error) {
    console.error("Falha ao recuperar personagem:", error);
  }
}

function updateAdminField() {
  const name = selectedCharacter?.name || $("character").value;
  $("adminField").classList.toggle(
    "hidden",
    normalize(name) !== "magneto"
  );
}

function clearAvatarPicker(message) {
  avatarHost.innerHTML = "";
  selectedImage = null;
  selectedUploadedUrl = null;
  selectedAvatar = 0;
  $("avatarIndex").value = "0";
  $("avatarFile").value = "";
  $("uploadPreview").classList.add("hidden");
  $("uploadPreviewImage").removeAttribute("src");

  const info = document.createElement("p");
  info.className = "hint";
  info.textContent = message;
  avatarHost.append(info);
}

// Busca personagens no catálogo público estático para não depender da rota de busca do servidor.
let characterCatalogPromise = null;

function loadCharacterCatalog() {
  if (!characterCatalogPromise) {
    characterCatalogPromise = fetch("/characters.json?v=20261218-1", { cache: "no-store" })
      .then(response => {
        if (!response.ok) throw new Error("Catálogo indisponível (" + response.status + ")");
        return response.json();
      })
      .then(list => {
        if (!Array.isArray(list)) throw new Error("Formato do catálogo inválido");
        return list;
      })
      .catch(error => {
        characterCatalogPromise = null;
        throw error;
      });
  }
  return characterCatalogPromise;
}

async function searchCharacters(query) {
  if (searchController) searchController.abort();
  searchController = new AbortController();
  const signal = searchController.signal;

  try {
    const catalog = await loadCharacterCatalog();
    if (signal.aborted) return;
    const term = normalize(query);
    const matches = catalog.filter(character =>
      normalize(character.name).includes(term) ||
      (character.aliases || []).some(alias => normalize(alias).includes(term))
    ).slice(0, 10).map(({ id, name, universe }) => ({ id, name, universe }));
    renderSuggestions(matches);
  } catch (error) {
    if (error.name !== "AbortError" && !signal.aborted) {
      console.error("Falha ao carregar catálogo:", error);
      suggestions.textContent = "Não foi possível carregar o catálogo. Atualize a página e tente novamente.";
    }
  }
}

function renderSuggestions(characters) {
  suggestions.innerHTML = "";

  if (!characters.length) {
    suggestions.textContent = "Nenhum personagem encontrado no catálogo.";
    return;
  }

  characters.forEach(character => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "character-suggestion";
    button.textContent =
      `${character.name} — ${character.universe}`;

    button.addEventListener("click", () => {
      selectCharacter(character);
    });

    suggestions.append(button);
  });
}

// Escolhe um personagem oficial e apresenta dois avatares padrão.
function selectCharacter(character) {
  selectedCharacter = character;
  $("character").value = character.name;
  suggestions.innerHTML = "";
  updateAdminField();
  clearAvatarPicker("");
  if (character.id === "magneto") {
    const info = document.createElement("p");
    info.className = "hint";
    info.textContent = "Magneto entra como administrador e não precisa de cartela nem avatar.";
    avatarHost.append(info);
    selectedImage = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#302044"/><circle cx="50" cy="38" r="20" fill="#d8a5ff"/><path d="M15 100c2-26 16-38 35-38s33 12 35 38" fill="#a855f7"/></svg>');
    return;
  }
  renderDefaultAvatars();
  saveLastLogin();
}

function renderDefaultAvatars() {
  avatarHost.innerHTML = "";
  selectedImage = null;
  const options = [
    { label: "Avatar masculino", index: 0, head: "#d9a47c", hair: "#302044", shirt: "#8d48c7" },
    { label: "Avatar feminino", index: 1, head: "#d9a47c", hair: "#302044", shirt: "#c45bcf" }
  ];
  options.forEach(option => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#21152f"/><path d="M20 100c2-25 13-37 30-37s28 12 30 37" fill="${option.shirt}"/><circle cx="50" cy="40" r="21" fill="${option.head}"/><path d="M29 39c0-23 12-31 23-31 15 0 23 12 20 31-5-9-11-13-21-13-8 0-15 5-22 13" fill="${option.hair}"/><circle cx="42" cy="41" r="2" fill="#302044"/><circle cx="58" cy="41" r="2" fill="#302044"/><path d="M44 51q6 5 12 0" fill="none" stroke="#7a3d4d" stroke-width="2" stroke-linecap="round"/></svg>`;
    const url = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "avatar-choice";
    const img = document.createElement("img");
    img.src = url; img.alt = option.label;
    const label = document.createElement("span");
    label.textContent = option.label;
    button.append(img,label);
    button.addEventListener("click", () => {
      selectedAvatar = option.index;
      selectedImage = url;
      selectedUploadedUrl = null;
      $("avatarIndex").value = String(option.index);
      $("avatarFile").value = "";
      $("uploadPreview").classList.add("hidden");
      avatarHost.querySelectorAll(".avatar-choice").forEach(el => el.classList.remove("selected"));
      button.classList.add("selected");
      saveLastLogin();
    });
    avatarHost.append(button);
  });
}

// Envio de foto própria com validação no servidor.
$("avatarFile").addEventListener("change", async () => {
  const file = $("avatarFile").files?.[0];
  if (!file) return;
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    showToast("Use uma imagem JPG, PNG ou WEBP.");
    $("avatarFile").value = "";
    return;
  }
  if (file.size > 4 * 1024 * 1024) {
    showToast("A imagem precisa ter no máximo 4 MB.");
    $("avatarFile").value = "";
    return;
  }

  const formData = new FormData();
  formData.append("avatar", file);
  const uploadButton = $("uploadAvatarButton");
  uploadButton.disabled = true;
  uploadButton.textContent = "Enviando foto...";
  try {
    const response = await fetch("/api/avatar", { method: "POST", body: formData });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Não foi possível enviar a imagem.");
    selectedImage = result.url;
    selectedUploadedUrl = result.url;
    selectedAvatar = 0;
    $("avatarIndex").value = "0";
    $("uploadPreviewImage").src = result.url;
    $("uploadPreview").classList.remove("hidden");
    avatarHost.querySelectorAll(".avatar-choice").forEach(item => item.classList.remove("selected"));
    saveLastLogin();
    showToast("Foto enviada! Ela será usada como seu avatar.");
  } catch (error) {
    showToast(error.message || "Falha ao enviar a foto.");
    $("avatarFile").value = "";
  } finally {
    uploadButton.disabled = false;
    uploadButton.textContent = "Usar minha foto";
  }
});

$("uploadAvatarButton").addEventListener("click", () => {
  if (!$("avatarFile").files?.length) $("avatarFile").click();
});

// Digitação e busca de sugestões.
$("character").addEventListener("input", () => {
  selectedCharacter = null;
  selectedImage = null;
  suggestions.innerHTML = "";

  clearAvatarPicker("Escolha um personagem para ver as imagens.");

  updateAdminField();

  const query = $("character").value.trim();

  if (query.length < 2) return;

  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchCharacters(query);
  }, 300);
});

// Entrada no jogo.
$("joinForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!selectedCharacter) {
    showToast("Escolha um personagem da lista Marvel ou DC.");
    return;
  }

  if (selectedCharacter.id !== "magneto" && !selectedImage) {
    showToast("Escolha um dos dois avatares ou envie sua foto.");
    return;
  }

  socket.emit("join", {
    character: selectedCharacter.name,
    adminPassword: $("adminPassword").value,
    avatarIndex: selectedAvatar,
    avatarUrl: selectedUploadedUrl
  });
});

// Jogador entrou.
socket.on("joined", data => {
  joined = true;
  isAdmin = data.isAdmin;
  myCard = data.card;

  // Confirma a última seleção depois que o servidor aceita a entrada.
  if (!isAdmin) saveLastLogin();

  $("entry").classList.add("hidden");
  $("game").classList.remove("hidden");

  $("playerName").textContent = data.character;
  $("profileAvatar").src = data.avatarUrl || selectedImage || "";
  $("cardPanel").classList.toggle("hidden", isAdmin);
  $("howToWinButton").classList.remove("hidden");

  $("adminBadge").classList.toggle("hidden", !isAdmin);
  $("adminPanel").classList.toggle("hidden", !isAdmin);

  if (!isAdmin && myCard) renderCard();
  else $("card").innerHTML = "";

  showToast(
    isAdmin
      ? "Acesso administrativo liberado!"
      : "Cartela recuperada/criada. Boa sorte!"
  );

  if (latestState) renderState(latestState);
});

// Estado do jogo.
socket.on("state", state => {
  latestState = state;
  if (joined) renderState(state);
});

socket.on("numberDrawn", data => {
  $("lastNumber").textContent = data.number;

  $("lastPrize").textContent = "🎁 O prêmio será revelado somente quando houver um vencedor.";

  showToast(`Número sorteado: ${data.number}`);
});

socket.on("winAnnouncement", data => {
  const labels = { horizontal: "na HORIZONTAL", vertical: "na VERTICAL", diagonal: "na DIAGONAL", full: "completou a CARTELA INTEIRA" };
  const prizeText = data.prize ? ` 🎁 Prêmio: ${data.prize.name} — ${data.prize.description || "Parabéns!"}` : "";
  showToast(`🏆 ${data.character.toUpperCase()} ${labels[data.type]}! PARABÉNS!${prizeText}`);
  const banner = $("winnerBanner");
  banner.textContent = `🏆 ${data.character.toUpperCase()} ${labels[data.type]}! PARABÉNS!${prizeText}`;
  banner.classList.remove("hidden");
});
socket.on("errorMessage", showToast);

function renderAdminCards(players) {
  const host = $("adminCards");
  if (!host) return;
  host.innerHTML = "";
  if (!players.length) { host.textContent = "Ainda não há jogadores."; return; }
  players.forEach(player => {
    const section = document.createElement("section");
    section.className = "admin-card-entry";
    const title = document.createElement("h4");
    title.textContent = player.character;
    const grid = document.createElement("div");
    grid.className = "bingo-head";
    ["B","I","N","G","O"].forEach(letter => { const el=document.createElement("span"); el.textContent=letter; grid.append(el); });
    const card = document.createElement("div");
    card.className = "bingo-card";
    player.card.flat().forEach(value => {
      const cell=document.createElement("div");
      cell.className="cell"+(value==="LIVRE" || (latestState?.drawn || []).includes(value) ? " marked":"");
      cell.textContent=value; card.append(cell);
    });
    section.append(title,grid,card); host.append(section);
  });
}

function defaultAvatarData(index) {
  const female = Number(index) === 1;
  const hair = female ? "#3a214a" : "#302044";
  const shirt = female ? "#c45bcf" : "#8d48c7";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#21152f"/><path d="M20 100c2-25 13-37 30-37s28 12 30 37" fill="${shirt}"/><circle cx="50" cy="40" r="21" fill="#d9a47c"/><path d="M29 39c0-23 12-31 23-31 15 0 23 12 20 31-5-9-11-13-21-13-8 0-15 5-22 13" fill="${hair}"/><circle cx="42" cy="41" r="2" fill="#302044"/><circle cx="58" cy="41" r="2" fill="#302044"/><path d="M44 51q6 5 12 0" fill="none" stroke="#7a3d4d" stroke-width="2" stroke-linecap="round"/></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function renderPlayerRoster(players) {
  const host = $("playerRoster");
  if (!host) return;
  host.innerHTML = "";
  if (!players?.length) {
    const empty = document.createElement("p");
    empty.className = "hint";
    empty.textContent = "Ainda não há participantes.";
    host.append(empty);
    return;
  }
  [...players].sort((a,b) => Number(b.victories || 0) - Number(a.victories || 0) || a.character.localeCompare(b.character, "pt-BR")).forEach(player => {
    const item = document.createElement("article");
    item.className = "roster-player";
    const avatar = document.createElement("img");
    avatar.className = "roster-avatar";
    avatar.src = player.avatarUrl || defaultAvatarData(player.avatarIndex);
    avatar.alt = `Foto de ${player.character}`;
    const info = document.createElement("div");
    info.className = "roster-info";
    const name = document.createElement("strong");
    name.textContent = player.character;
    const score = document.createElement("span");
    const wins = Number(player.victories || 0);
    score.textContent = `${wins} ${wins === 1 ? "vitória" : "vitórias"}`;
    info.append(name, score);
    item.append(avatar, info);
    host.append(item);
  });
}

function renderWinnerHistory(winners) {
  const host = $("winnerHistory");
  if (!host) return;
  host.innerHTML = "";
  [["horizontal","Horizontal"],["vertical","Vertical"],["diagonal","Diagonal"],["full","Cartela completa"]].forEach(([key,label]) => {
    const row=document.createElement("p");
    row.textContent = winners[key] ? `${label}: ${winners[key]}` : `${label}: aguardando vencedor`;
    host.append(row);
  });
}

// Cartela.
function renderCard() {
  $("card").innerHTML = "";

  myCard.flat().forEach(value => {
    const cell = document.createElement("div");

    cell.className =
      "cell" + (value === "LIVRE" ? " free marked" : "");

    cell.textContent = value;
    $("card").append(cell);
  });
}

// Atualização visual do evento.
function renderState(state) {
  $("drawCount").textContent =
    `${state.drawn.length} / 75`;

  const statuses = {
    waiting: "Aguardando início",
    active: "Evento em andamento",
    paused: "Evento pausado",
    finished: "Evento finalizado"
  };

  $("eventStatus").textContent =
    statuses[state.eventStatus] || "—";

  $("eventStatus").className =
    "event-status " + state.eventStatus;

  $("drawnNumbers").innerHTML = "";

  state.drawn.forEach(number => {
    const tag = document.createElement("span");
    tag.textContent = number;
    $("drawnNumbers").append(tag);
  });

  if (state.drawn.length) {
    $("lastNumber").textContent =
      state.drawn[state.drawn.length - 1];
  }

  if (myCard) {
    [...$("card").children].forEach((cell, index) => {
      const value = myCard.flat()[index];

      cell.classList.toggle(
        "marked",
        value === "LIVRE" || state.drawn.includes(value)
      );
    });
  }

  $("prizeHistory").innerHTML = "";

  if (!state.drawRecords.length) {
    const empty = document.createElement("p");
    empty.className = "hint";
    empty.textContent = "Nenhum brinde sorteado ainda.";
    $("prizeHistory").append(empty);
  }

  state.drawRecords.forEach(record => {
    const row = document.createElement("div");
    row.className = "history-row";

    const number = document.createElement("b");
    number.textContent = `Nº ${record.number}`;

    const title = document.createElement("span");
    title.textContent = record.prizeName;

    const description = document.createElement("small");
    description.textContent = record.prizeDescription || "";

    row.append(number, title, description);
    $("prizeHistory").append(row);
  });

  if (isAdmin) { renderPrizes(state.prizesByCategory || {}); renderAdminCards(state.adminCards || []); }
  renderWinnerHistory(state.winners || {});
  renderPlayerRoster(state.players || []);
  updateClaimButtons(state);
}

function updateClaimButtons(state) {
  const categories = ["horizontal", "vertical", "diagonal", "full"];
  categories.forEach(type => {
    const button = $(`claim${type[0].toUpperCase()}${type.slice(1)}`);
    if (!button) return;
    const winner = state.winners?.[type];
    button.disabled = isAdmin || Boolean(winner) || !["active", "paused"].includes(state.eventStatus);
    if (winner) button.textContent = type === "full" ? `SUPER BINGO — ${winner}` : `BINGO ${type.toUpperCase()} — ${winner}`;
  });
}

// Editor de prêmios: cada categoria tem uma lista e uma ordem independente.
let selectedPrizeCategory = "horizontal";
const prizeCategoryLabels = {
  horizontal: "Horizontal",
  vertical: "Vertical",
  diagonal: "Diagonal",
  full: "SUPER BINGO"
};

function renderPrizes(prizesByCategory) {
  const host = $("prizeEditor");
  host.innerHTML = "";
  const tabs = document.createElement("div");
  tabs.className = "admin-controls";
  tabs.style.marginBottom = "14px";

  Object.entries(prizeCategoryLabels).forEach(([category, label]) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = category === selectedPrizeCategory ? "primary" : "secondary";
    tab.textContent = label;
    tab.addEventListener("click", () => {
      selectedPrizeCategory = category;
      renderPrizes(latestState?.prizesByCategory || prizesByCategory);
    });
    tabs.append(tab);
  });
  host.append(tabs);

  const heading = document.createElement("p");
  heading.className = "hint";
  heading.textContent = "Editando: " + prizeCategoryLabels[selectedPrizeCategory] + ". Os prêmios são entregues em ordem somente dentro desta categoria.";
  host.append(heading);

  const prizes = Array.isArray(prizesByCategory[selectedPrizeCategory])
    ? prizesByCategory[selectedPrizeCategory] : [];

  prizes.forEach(prize => {
    const row = document.createElement("div");
    row.className = "prize-row";

    const title = document.createElement("b");
    title.textContent = "PRÊMIO " + String(prize.id).padStart(2, "0");

    const name = document.createElement("input");
    name.value = prize.name || "";
    name.maxLength = 60;
    name.placeholder = "Nome do prêmio";

    const description = document.createElement("input");
    description.value = prize.description || "";
    description.maxLength = 180;
    description.placeholder = "Descrição do prêmio";

    const save = document.createElement("button");
    save.className = "secondary";
    save.type = "button";
    save.textContent = "Salvar prêmio";
    save.addEventListener("click", () => {
      socket.emit("editCategoryPrize", {
        category: selectedPrizeCategory,
        id: prize.id,
        name: name.value.trim(),
        description: description.value.trim()
      });
    });

    row.append(title, name, description, save);
    host.append(row);
  });
}

// Botões de anúncio de bingo: o servidor valida a cartela e os números sorteados.
[
  ["claimHorizontal", "horizontal"],
  ["claimVertical", "vertical"],
  ["claimDiagonal", "diagonal"],
  ["claimFull", "full"]
].forEach(([id, type]) => {
  const button = $(id);
  if (button) button.addEventListener("click", () => socket.emit("claimBingo", type));
});

// Controles administrativos.
$("drawButton").addEventListener("click", () => {
  socket.emit("draw");
});

$("startButton").addEventListener("click", () => {
  socket.emit("eventControl", "start");
});

$("pauseButton").addEventListener("click", () => {
  socket.emit("eventControl", "pause");
});

$("finishButton").addEventListener("click", () => {
  if (confirm("Finalizar o evento?")) {
    socket.emit("eventControl", "finish");
  }
});

$("resetButton").addEventListener("click", () => {
  if (confirm("Apagar os números e brindes sorteados e voltar ao início?")) {
    $("winnerBanner").classList.add("hidden");
    socket.emit("eventControl", "reset");
  }
});

const howToWinButton = $("howToWinButton");
if (howToWinButton) howToWinButton.addEventListener("click", () => $("howToWinModal").classList.toggle("hidden"));
const closeHowToWin = $("closeHowToWin");
if (closeHowToWin) closeHowToWin.addEventListener("click", () => $("howToWinModal").classList.add("hidden"));

// Confirma visualmente quando o servidor gravar a edição do prêmio.
socket.on("prizeSaved", data => {
  const category = prizeCategoryLabels[data.category] || "categoria";
  showToast(`✅ ${data.name} salvo em ${category}!`);
});

// Salva a última seleção também quando a página estiver sendo fechada/atualizada.
window.addEventListener("pagehide", saveLastLogin);

// Recupera o último personagem usado neste navegador, sem salvar senhas.
restoreLastLogin();
