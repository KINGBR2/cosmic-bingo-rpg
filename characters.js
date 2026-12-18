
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
    id: "flash-barry-allen",
    name: "Flash (Barry Allen)",
    universe: "DC",
    aliases: ["flash", "the flash", "barry allen", "flash barry allen"]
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
  },
  {
    id: "ultron",
    name: "Ultron",
    universe: "Marvel",
    aliases: ["ultron"]
  },
  {
    id: "gambit",
    name: "Gambit",
    universe: "Marvel",
    aliases: ["gambit", "remy lebeau"]
  },
  {
    id: "ant-man",
    name: "Homem-Formiga",
    universe: "Marvel",
    aliases: ["ant man", "homem formiga", "scott lang", "hank pym"]
  },
  {
    id: "wasp",
    name: "Vespa",
    universe: "Marvel",
    aliases: ["wasp", "vespa", "janet van dyne", "hope van dyne"]
  },
  {
    id: "hawkeye",
    name: "Gavião Arqueiro",
    universe: "Marvel",
    aliases: ["hawkeye", "gaviao arqueiro", "clint barton"]
  },
  {
    id: "black-widow",
    name: "Viúva Negra",
    universe: "Marvel",
    aliases: ["black widow", "viuva negra", "natasha romanoff"]
  },
  {
    id: "vision",
    name: "Visão",
    universe: "Marvel",
    aliases: ["vision", "visao"]
  },
  {
    id: "loki",
    name: "Loki",
    universe: "Marvel",
    aliases: ["loki"]
  },
  {
    id: "falcon",
    name: "Falcão",
    universe: "Marvel",
    aliases: ["falcon", "falcao", "sam wilson"]
  },
  {
    id: "winter-soldier",
    name: "Soldado Invernal",
    universe: "Marvel",
    aliases: ["winter soldier", "soldado invernal", "bucky barnes"]
  },
  {
    id: "captain-marvel",
    name: "Capitã Marvel",
    universe: "Marvel",
    aliases: ["captain marvel", "capita marvel", "carol danvers"]
  },
  {
    id: "star-lord",
    name: "Senhor das Estrelas",
    universe: "Marvel",
    aliases: ["star lord", "senhor das estrelas", "peter quill"]
  },
  {
    id: "gamora",
    name: "Gamora",
    universe: "Marvel",
    aliases: ["gamora"]
  },
  {
    id: "rocket",
    name: "Rocket",
    universe: "Marvel",
    aliases: ["rocket", "rocket raccoon"]
  },
  {
    id: "groot",
    name: "Groot",
    universe: "Marvel",
    aliases: ["groot"]
  },
  {
    id: "drax",
    name: "Drax",
    universe: "Marvel",
    aliases: ["drax", "drax the destroyer"]
  },
  {
    id: "nebula",
    name: "Nebulosa",
    universe: "Marvel",
    aliases: ["nebula", "nebulosa"]
  },
  {
    id: "moon-knight",
    name: "Cavaleiro da Lua",
    universe: "Marvel",
    aliases: ["moon knight", "cavaleiro da lua", "marc spector"]
  },
  {
    id: "she-hulk",
    name: "Mulher-Hulk",
    universe: "Marvel",
    aliases: ["she hulk", "mulher hulk", "jennifer walters"]
  },
  {
    id: "ms-marvel",
    name: "Ms. Marvel",
    universe: "Marvel",
    aliases: ["ms marvel", "kamala khan"]
  },
  {
    id: "storm",
    name: "Tempestade",
    universe: "Marvel",
    aliases: ["storm", "tempestade", "ororo munroe"]
  },
  {
    id: "cyclops",
    name: "Ciclope",
    universe: "Marvel",
    aliases: ["cyclops", "ciclope", "scott summers"]
  },
  {
    id: "jean-grey",
    name: "Jean Grey",
    universe: "Marvel",
    aliases: ["jean grey", "phoenix", "fenix"]
  },
  {
    id: "rogue",
    name: "Vampira",
    universe: "Marvel",
    aliases: ["rogue", "vampira", "anna marie"]
  },
  {
    id: "beast",
    name: "Fera",
    universe: "Marvel",
    aliases: ["beast", "fera", "hank mccoy"]
  },
  {
    id: "nightcrawler",
    name: "Noturno",
    universe: "Marvel",
    aliases: ["nightcrawler", "noturno", "kurt wagner"]
  },
  {
    id: "colossus",
    name: "Colossus",
    universe: "Marvel",
    aliases: ["colossus", "piotr rasputin"]
  },
  {
    id: "iceman",
    name: "Homem de Gelo",
    universe: "Marvel",
    aliases: ["iceman", "homem de gelo", "bobby drake"]
  },
  {
    id: "professor-x",
    name: "Professor X",
    universe: "Marvel",
    aliases: ["professor x", "charles xavier"]
  },
  {
    id: "mystique",
    name: "Mística",
    universe: "Marvel",
    aliases: ["mystique", "mistica", "raven darkholme"]
  },
  {
    id: "venom",
    name: "Venom",
    universe: "Marvel",
    aliases: ["venom", "eddie brock"]
  },
  {
    id: "carnage",
    name: "Carnificina",
    universe: "Marvel",
    aliases: ["carnage", "carnificina", "cletus kasady"]
  },
  {
    id: "green-goblin",
    name: "Duende Verde",
    universe: "Marvel",
    aliases: ["green goblin", "duende verde", "norman osborn"]
  },
  {
    id: "ghost-rider",
    name: "Motoqueiro Fantasma",
    universe: "Marvel",
    aliases: ["ghost rider", "motoqueiro fantasma", "johnny blaze"]
  },
  {
    id: "punisher",
    name: "Justiceiro",
    universe: "Marvel",
    aliases: ["punisher", "justiceiro", "frank castle"]
  },
  {
    id: "silver-surfer",
    name: "Surfista Prateado",
    universe: "Marvel",
    aliases: ["silver surfer", "surfista prateado", "norrin radd"]
  },
  {
    id: "galactus",
    name: "Galactus",
    universe: "Marvel",
    aliases: ["galactus"]
  },
  {
    id: "kang",
    name: "Kang",
    universe: "Marvel",
    aliases: ["kang", "kang the conqueror", "kang o conquistador"]
  },
  {
    id: "red-skull",
    name: "Caveira Vermelha",
    universe: "Marvel",
    aliases: ["red skull", "caveira vermelha", "johann schmidt"]
  },
  {
    id: "miles-morales",
    name: "Miles Morales",
    universe: "Marvel",
    aliases: ["miles morales", "spider man miles"]
  },
  {
    id: "green-lantern",
    name: "Lanterna Verde",
    universe: "DC",
    aliases: ["green lantern", "lanterna verde", "hal jordan", "john stewart"]
  },
  {
    id: "cyborg",
    name: "Cyborg",
    universe: "DC",
    aliases: ["cyborg", "victor stone"]
  },
  {
    id: "shazam",
    name: "Shazam",
    universe: "DC",
    aliases: ["shazam", "billy batson"]
  },
  {
    id: "robin",
    name: "Robin",
    universe: "DC",
    aliases: ["robin", "damian wayne", "dick grayson", "tim drake"]
  },
  {
    id: "nightwing",
    name: "Asa Noturna",
    universe: "DC",
    aliases: ["nightwing", "asa noturna", "dick grayson"]
  },
  {
    id: "batgirl",
    name: "Batgirl",
    universe: "DC",
    aliases: ["batgirl", "barbara gordon"]
  },
  {
    id: "green-arrow",
    name: "Arqueiro Verde",
    universe: "DC",
    aliases: ["green arrow", "arqueiro verde", "oliver queen"]
  },
  {
    id: "black-canary",
    name: "Canário Negro",
    universe: "DC",
    aliases: ["black canary", "canario negro", "dinah lance"]
  },
  {
    id: "lex-luthor",
    name: "Lex Luthor",
    universe: "DC",
    aliases: ["lex luthor", "lex"]
  },
  {
    id: "bane",
    name: "Bane",
    universe: "DC",
    aliases: ["bane"]
  },
  {
    id: "riddler",
    name: "Charada",
    universe: "DC",
    aliases: ["riddler", "charada", "edward nygma"]
  },
  {
    id: "penguin",
    name: "Pinguim",
    universe: "DC",
    aliases: ["penguin", "pinguim", "oswald cobblepot"]
  },
  {
    id: "catwoman",
    name: "Mulher-Gato",
    universe: "DC",
    aliases: ["catwoman", "mulher gato", "selina kyle"]
  },
  {
    id: "deathstroke",
    name: "Exterminador",
    universe: "DC",
    aliases: ["deathstroke", "exterminador", "slade wilson"]
  },
  {
    id: "supergirl",
    name: "Supergirl",
    universe: "DC",
    aliases: ["supergirl", "kara zor el"]
  },
  {
    id: "martian-manhunter",
    name: "Caçador de Marte",
    universe: "DC",
    aliases: ["martian manhunter", "cacador de marte", "jonn jonzz"]
  },
  {
    id: "raven",
    name: "Ravena",
    universe: "DC",
    aliases: ["raven", "ravena"]
  },
  {
    id: "starfire",
    name: "Estelar",
    universe: "DC",
    aliases: ["starfire", "estelar", "koriand r"]
  },
  {
    id: "beast-boy",
    name: "Mutano",
    universe: "DC",
    aliases: ["beast boy", "mutano", "garfield logan"]
  },
  {
    id: "constantine",
    name: "Constantine",
    universe: "DC",
    aliases: ["constantine", "john constantine"]
  },
  {
    id: "doomsday",
    name: "Apocalypse",
    universe: "DC",
    aliases: ["doomsday", "apocalypse"]
  },
  {
    id: "brainiac",
    name: "Brainiac",
    universe: "DC",
    aliases: ["brainiac"]
  },
  {
    id: "reverse-flash-eobard-thawne",
    name: "Flash Reverso (Eobard Thawne)",
    universe: "DC",
    aliases: ["reverse flash", "flash reverso", "eobard thawne", "flash reverso eobard thawne"]
  },
  {
    id: "blue-beetle",
    name: "Besouro Azul",
    universe: "DC",
    aliases: ["blue beetle", "besouro azul", "jaime reyes"]
  },
  {
    id: "black-adam",
    name: "Adão Negro",
    universe: "DC",
    aliases: ["black adam", "adao negro", "teth adam"]
  },
  {
    id: "peacemaker",
    name: "Pacificador",
    universe: "DC",
    aliases: ["peacemaker", "pacificador", "christopher smith"]
  },
  {
    id: "superboy",
    name: "Superboy",
    universe: "DC",
    aliases: ["superboy", "conner kent"]
  },

  {
    id: "flash-jay-garrick",
    name: "Flash (Jay Garrick)",
    universe: "DC",
    aliases: ["jay garrick", "flash jay garrick"]
  },
  {
    id: "flash-wally-west",
    name: "Flash (Wally West)",
    universe: "DC",
    aliases: ["wally west", "flash wally west"]
  },
  {
    id: "flash-bart-allen",
    name: "Flash (Bart Allen)",
    universe: "DC",
    aliases: ["bart allen", "impulse", "flash bart allen"]
  },
  {
    id: "flash-wallace-west",
    name: "Flash (Wallace West)",
    universe: "DC",
    aliases: ["wallace west", "ace west", "flash wallace west"]
  },
  {
    id: "flash-avery-ho",
    name: "Flash (Avery Ho)",
    universe: "DC",
    aliases: ["avery ho", "flash avery ho"]
  },
  {
    id: "zoom-hunter-zolomon",
    name: "Zoom (Hunter Zolomon)",
    universe: "DC",
    aliases: ["zoom", "hunter zolomon", "zoom hunter zolomon"]
  },
  {
    id: "godspeed",
    name: "Godspeed (August Heart)",
    universe: "DC",
    aliases: ["godspeed", "august heart", "godspeed august heart"]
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
