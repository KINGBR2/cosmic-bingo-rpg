
const characters = [
  {
    id: "magneto",
    name: "Magneto",
    universe: "Marvel",
    aliases: ["magneto", "max eisenhardt", "erik lehnsherr"]
  },
  {
    id: "iron-man",
    name: "Homem de Ferro",
    universe: "Marvel",
    aliases: ["iron man", "homem de ferro", "tony stark"]
  },
  {
    id: "spider-man",
    name: "Homem-Aranha",
    universe: "Marvel",
    aliases: ["spider man", "spiderman", "homem aranha", "peter parker"]
  },
  {
    id: "captain-america",
    name: "Capitão América",
    universe: "Marvel",
    aliases: ["captain america", "capitao america", "steve rogers"]
  },
  {
    id: "thor",
    name: "Thor",
    universe: "Marvel",
    aliases: ["thor", "thor odinson"]
  },
  {
    id: "hulk",
    name: "Hulk",
    universe: "Marvel",
    aliases: ["hulk", "bruce banner"]
  },
  {
    id: "black-panther",
    name: "Pantera Negra",
    universe: "Marvel",
    aliases: ["black panther", "pantera negra", "t'challa", "tchalla"]
  },
  {
    id: "doctor-strange",
    name: "Doutor Estranho",
    universe: "Marvel",
    aliases: ["doctor strange", "doutor estranho", "stephen strange"]
  },
  {
    id: "wolverine",
    name: "Wolverine",
    universe: "Marvel",
    aliases: ["wolverine", "logan", "james howlett"]
  },
  {
    id: "deadpool",
    name: "Deadpool",
    universe: "Marvel",
    aliases: ["deadpool", "wade wilson"]
  },
  {
    id: "scarlet-witch",
    name: "Feiticeira Escarlate",
    universe: "Marvel",
    aliases: ["scarlet witch", "feiticeira escarlate", "wanda maximoff"]
  },
  {
    id: "thanos",
    name: "Thanos",
    universe: "Marvel",
    aliases: ["thanos"]
  },
  {
    id: "batman",
    name: "Batman",
    universe: "DC",
    aliases: ["batman", "bruce wayne"]
  },
  {
    id: "superman",
    name: "Superman",
    universe: "DC",
    aliases: ["superman", "clark kent", "kal el"]
  },
  {
    id: "wonder-woman",
    name: "Mulher-Maravilha",
    universe: "DC",
    aliases: ["wonder woman", "mulher maravilha", "diana prince"]
  },
  {
    id: "flash",
    name: "Flash",
    universe: "DC",
    aliases: ["flash", "the flash", "barry allen"]
  },
  {
    id: "joker",
    name: "Coringa",
    universe: "DC",
    aliases: ["joker", "coringa"]
  },
  {
    id: "harley-quinn",
    name: "Arlequina",
    universe: "DC",
    aliases: ["harley quinn", "arlequina", "harleen quinzel"]
  },
  {
    id: "aquaman",
    name: "Aquaman",
    universe: "DC",
    aliases: ["aquaman", "arthur curry"]
  },
  {
    id: "darkseid",
    name: "Darkseid",
    universe: "DC",
    aliases: ["darkseid"]
  }
];

function normalizeCharacterName(name) {
  return String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function findCharacter(name) {
  const normalized = normalizeCharacterName(name);

  return characters.find(character =>
    character.aliases.some(alias =>
      normalizeCharacterName(alias) === normalized
    )
  ) || null;
}

module.exports = {
  characters,
  normalizeCharacterName,
  findCharacter
};
