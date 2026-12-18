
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

// Busca personagens no catálogo do servidor.
async function searchCharacters(query) {
  if (searchController) searchController.abort();

  searchController = new AbortController();

  try {
    const response = await fetch(
      `/api/characters/search?q=${encodeURIComponent(query)}`,
      { signal: searchController.signal }
    );

    if (!response.ok) throw new Error("Falha na busca");

    const characters = await response.json();
    renderSuggestions(characters);
  } catch (error) {
    if (error.name !== "AbortError") {
      suggestions.textContent = "Não foi possível buscar personagens.";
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

// Escolhe um personagem oficial.
async function selectCharacter(character) {
  selectedCharacter = character;
  $("character").value = character.name;
  suggestions.innerHTML = "";
  updateAdminField();

  clearAvatarPicker("Buscando imagens do personagem...");

  await searchCharacterImages(character);
}

// Busca arte dos personagens (quadrinhos, animações e material promocional), evitando cosplay.
async function searchCharacterImages(character) {
  const names = {
    magneto: ["Magneto comic book art", "Magneto Marvel comic cover", "Magneto X-Men animation"],
    "iron-man": ["Iron Man comic book art", "Iron Man Marvel comic cover", "Iron Man animation"],
    "spider-man": ["Spider-Man comic book art", "Spider-Man Marvel comic cover", "Spider-Man animation"],
    "captain-america": ["Captain America comic book art", "Captain America Marvel comic cover", "Captain America animation"],
    thor: ["Thor Marvel comic book art", "Thor comic cover", "Thor animation"],
    hulk: ["Hulk Marvel comic book art", "Hulk comic cover", "Hulk animation"],
    "black-panther": ["Black Panther Marvel comic book art", "Black Panther comic cover", "Black Panther animation"],
    "doctor-strange": ["Doctor Strange Marvel comic book art", "Doctor Strange comic cover", "Doctor Strange animation"],
    wolverine: ["Wolverine Marvel comic book art", "Wolverine comic cover", "Wolverine animation"],
    deadpool: ["Deadpool Marvel comic book art", "Deadpool comic cover", "Deadpool illustration"],
    "scarlet-witch": ["Scarlet Witch Marvel comic book art", "Scarlet Witch comic cover", "Wanda Maximoff animation"],
    thanos: ["Thanos Marvel comic book art", "Thanos comic cover", "Thanos animation"],
    batman: ["Batman DC comic book art", "Batman comic cover", "Batman animation"],
    superman: ["Superman DC comic book art", "Superman comic cover", "Superman animation"],
    "wonder-woman": ["Wonder Woman DC comic book art", "Wonder Woman comic cover", "Wonder Woman animation"],
    flash: ["Flash DC comic book art", "Flash comic cover", "Flash animation"],
    joker: ["Joker DC comic book art", "Joker comic cover", "Joker animation"],
    "harley-quinn": ["Harley Quinn DC comic book art", "Harley Quinn comic cover", "Harley Quinn animation"],
    aquaman: ["Aquaman DC comic book art", "Aquaman comic cover", "Aquaman animation"],
    darkseid: ["Darkseid DC comic book art", "Darkseid comic cover", "Darkseid animation"]
  };

  const queries = names[character.id] || [
    `${character.name} ${character.universe} comic book art`,
    `${character.name} ${character.universe} comic cover`
  ];
  const rejected = /cosplay|cosplayer|costume|convention|comic.?con|fan.?made|dressed.?as|真人|コスプレ|logo|icon|symbol|emblem|flag|meme/i;
  const collected = [];

  try {
    for (const query of queries) {
      const params = new URLSearchParams({
        action: "query",
        format: "json",
        origin: "*",
        generator: "search",
        gsrsearch: `${query} -cosplay -cosplayer -costume -convention -comiccon`,
        gsrnamespace: "6",
        gsrlimit: "40",
        prop: "imageinfo",
        iiprop: "url|size",
        iiurlwidth: "700"
      });

      const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
      if (!response.ok) continue;
      const data = await response.json();

      Object.values(data.query?.pages || {}).forEach(page => {
        const info = page.imageinfo?.[0];
        if (!info?.thumburl || rejected.test(page.title)) return;
        if (info.width && info.height && info.width < 300 && info.height < 300) return;

        const title = page.title.replace(/^File:/, "");
        const titleNorm = normalize(title);
        const queryWords = query.split(" ").filter(word => word.length > 3);
        const matches = queryWords.filter(word => titleNorm.includes(normalize(word))).length;

        collected.push({
          url: info.thumburl,
          title,
          score: matches * 3 + (info.width >= 900 ? 2 : 0)
        });
      });
    }

    const images = collected
      .sort((a, b) => b.score - a.score)
      .filter((image, index, list) => list.findIndex(item => item.url === image.url) === index)
      .slice(0, 3);

    renderImages(images);
  } catch (error) {
    console.error("Erro ao buscar arte do personagem:", error);
    clearAvatarPicker("Não foi possível carregar as imagens. Tente novamente.");
  }
}

function renderImages(images) {
  avatarHost.innerHTML = "";
  selectedImage = null;

  if (!images.length) {
    clearAvatarPicker(
      "Não encontramos imagens para este personagem. Tente novamente mais tarde."
    );
    return;
  }

  images.forEach((image, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "avatar-choice";

    const img = document.createElement("img");
    img.src = image.url;
    img.alt = image.title;
    img.loading = "lazy";

    const label = document.createElement("span");
    label.textContent = `Imagem ${index + 1}`;

    button.append(img, label);

    button.addEventListener("click", () => {
      selectedAvatar = index;
      selectedImage = image.url;
      selectedUploadedUrl = null;
      $("avatarIndex").value = String(index);
      $("avatarFile").value = "";
      $("uploadPreview").classList.add("hidden");
      $("uploadPreviewImage").removeAttribute("src");

      avatarHost.querySelectorAll(".avatar-choice").forEach(item => {
        item.classList.remove("selected");
      });

      button.classList.add("selected");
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

  if (!selectedImage) {
    showToast("Escolha uma das imagens antes de entrar.");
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

  $("entry").classList.add("hidden");
  $("game").classList.remove("hidden");

  $("playerName").textContent = data.character;
  $("profileAvatar").src = data.avatarUrl || selectedImage;

  $("adminBadge").classList.toggle("hidden", !isAdmin);
  $("adminPanel").classList.toggle("hidden", !isAdmin);

  renderCard();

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

  $("lastPrize").textContent = data.prize
    ? `🎁 ${data.prize.name} — ${data.prize.description || "Prêmio do evento"}`
    : "Todos os 30 brindes já foram atribuídos.";

  showToast(`Número sorteado: ${data.number}`);
});

socket.on("errorMessage", showToast);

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

  if (isAdmin) renderPrizes(state.prizes);
}

// Editor dos brindes.
function renderPrizes(prizes) {
  const host = $("prizeEditor");
  host.innerHTML = "";

  prizes.forEach(prize => {
    const row = document.createElement("div");
    row.className = "prize-row";

    const title = document.createElement("b");
    title.textContent =
      `BRINDE ${String(prize.id).padStart(2, "0")}`;

    const name = document.createElement("input");
    name.value = prize.name;
    name.maxLength = 60;
    name.placeholder = "Nome do prêmio";

    const description = document.createElement("input");
    description.value = prize.description;
    description.maxLength = 180;
    description.placeholder = "Descrição do prêmio";

    const save = document.createElement("button");
    save.className = "secondary";
    save.textContent = "Salvar brinde";

    save.addEventListener("click", () => {
      socket.emit("editPrize", {
        id: prize.id,
        name: name.value,
        description: description.value
      });
    });

    row.append(title, name, description, save);
    host.append(row);
  });
}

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
    socket.emit("eventControl", "reset");
  }
});
