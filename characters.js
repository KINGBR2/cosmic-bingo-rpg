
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
  },
  {
    id: "doctor-doom",
    name: "Doutor Destino",
    universe: "Marvel",
    aliases: ["Doutor Destino","doctor doom","doutor destino","victor von doom"]
  },
  {
    id: "fantastic-four",
    name: "Sr. Fantástico",
    universe: "Marvel",
    aliases: ["Sr. Fantástico","mr fantastic","senhor fantastico","reed richards"]
  },
  {
    id: "invisible-woman",
    name: "Mulher Invisível",
    universe: "Marvel",
    aliases: ["Mulher Invisível","invisible woman","mulher invisivel","sue storm","susan storm"]
  },
  {
    id: "human-torch",
    name: "Tocha Humana",
    universe: "Marvel",
    aliases: ["Tocha Humana","human torch","tocha humana","johnny storm"]
  },
  {
    id: "the-thing",
    name: "O Coisa",
    universe: "Marvel",
    aliases: ["O Coisa","the thing","coisa","ben grimm"]
  },
  {
    id: "daredevil",
    name: "Demolidor",
    universe: "Marvel",
    aliases: ["Demolidor","daredevil","demolidor","matt murdock"]
  },
  {
    id: "elektra",
    name: "Elektra",
    universe: "Marvel",
    aliases: ["Elektra","elektra"]
  },
  {
    id: "luke-cage",
    name: "Luke Cage",
    universe: "Marvel",
    aliases: ["Luke Cage","luke cage","power man"]
  },
  {
    id: "iron-fist",
    name: "Punho de Ferro",
    universe: "Marvel",
    aliases: ["Punho de Ferro","iron fist","punho de ferro","danny rand"]
  },
  {
    id: "jessica-jones",
    name: "Jessica Jones",
    universe: "Marvel",
    aliases: ["Jessica Jones","jessica jones"]
  },
  {
    id: "blade",
    name: "Blade",
    universe: "Marvel",
    aliases: ["Blade","blade","eric brooks"]
  },
  {
    id: "morbius",
    name: "Morbius",
    universe: "Marvel",
    aliases: ["Morbius","morbius","michael morbius"]
  },
  {
    id: "mephisto",
    name: "Mephisto",
    universe: "Marvel",
    aliases: ["Mephisto","mephisto"]
  },
  {
    id: "dormammu",
    name: "Dormammu",
    universe: "Marvel",
    aliases: ["Dormammu","dormammu"]
  },
  {
    id: "namor",
    name: "Namor",
    universe: "Marvel",
    aliases: ["Namor","namor","sub mariner"]
  },
  {
    id: "hela",
    name: "Hela",
    universe: "Marvel",
    aliases: ["Hela","hela"]
  },
  {
    id: "surtur",
    name: "Surtur",
    universe: "Marvel",
    aliases: ["Surtur","surtur"]
  },
  {
    id: "valkyrie",
    name: "Valquíria",
    universe: "Marvel",
    aliases: ["Valquíria","valkyrie","valquiria","brunnhilde"]
  },
  {
    id: "beta-ray-bill",
    name: "Bill Raio Beta",
    universe: "Marvel",
    aliases: ["Bill Raio Beta","beta ray bill","bill raio beta"]
  },
  {
    id: "black-bolt",
    name: "Raio Negro",
    universe: "Marvel",
    aliases: ["Raio Negro","black bolt","raio negro","blackagar boltagon"]
  },
  {
    id: "medusa-marvel",
    name: "Medusa",
    universe: "Marvel",
    aliases: ["Medusa","medusa inhumans"]
  },
  {
    id: "quake",
    name: "Tremor",
    universe: "Marvel",
    aliases: ["Tremor","quake","daisy johnson"]
  },
  {
    id: "nick-fury",
    name: "Nick Fury",
    universe: "Marvel",
    aliases: ["Nick Fury","nick fury"]
  },
  {
    id: "shang-chi",
    name: "Shang-Chi",
    universe: "Marvel",
    aliases: ["Shang-Chi","shang chi"]
  },
  {
    id: "ironheart",
    name: "Coração de Ferro",
    universe: "Marvel",
    aliases: ["Coração de Ferro","ironheart","coracao de ferro","riri williams"]
  },
  {
    id: "america-chavez",
    name: "America Chavez",
    universe: "Marvel",
    aliases: ["America Chavez","america chavez","miss america"]
  },
  {
    id: "kate-bishop",
    name: "Gaviã Arqueira (Kate Bishop)",
    universe: "Marvel",
    aliases: ["Gaviã Arqueira (Kate Bishop)","kate bishop","hawkeye kate bishop"]
  },
  {
    id: "sentry",
    name: "Sentinela",
    universe: "Marvel",
    aliases: ["Sentinela","sentry","robert reynolds"]
  },
  {
    id: "blue-marvel",
    name: "Marvel Azul",
    universe: "Marvel",
    aliases: ["Marvel Azul","blue marvel","marvel azul","adam brashear"]
  },
  {
    id: "cloak",
    name: "Manto",
    universe: "Marvel",
    aliases: ["Manto","cloak","tyrone johnson"]
  },
  {
    id: "dagger",
    name: "Adaga",
    universe: "Marvel",
    aliases: ["Adaga","dagger","tandy bowen"]
  },
  {
    id: "kingpin",
    name: "Rei do Crime",
    universe: "Marvel",
    aliases: ["Rei do Crime","kingpin","rei do crime","wilson fisk"]
  },
  {
    id: "doc-ock",
    name: "Doutor Octopus",
    universe: "Marvel",
    aliases: ["Doutor Octopus","doctor octopus","doutor octopus","doc ock","otto octavius"]
  },
  {
    id: "mysterio",
    name: "Mystério",
    universe: "Marvel",
    aliases: ["Mystério","mysterio","misterio","quentin beck"]
  },
  {
    id: "electro",
    name: "Electro",
    universe: "Marvel",
    aliases: ["Electro","electro","max dillon"]
  },
  {
    id: "sandman",
    name: "Homem-Areia",
    universe: "Marvel",
    aliases: ["Homem-Areia","sandman","homem areia","flint marko"]
  },
  {
    id: "vulture",
    name: "Abutre",
    universe: "Marvel",
    aliases: ["Abutre","vulture","abutre","adrian toomes"]
  },
  {
    id: "kraven",
    name: "Kraven, o Caçador",
    universe: "Marvel",
    aliases: ["Kraven, o Caçador","kraven","kraven the hunter","sergei kravinoff"]
  },
  {
    id: "lizard",
    name: "Lagarto",
    universe: "Marvel",
    aliases: ["Lagarto","lizard","lagarto","curt connors"]
  },
  {
    id: "rhino",
    name: "Rino",
    universe: "Marvel",
    aliases: ["Rino","rhino","rino","aleksei sytsevich"]
  },
  {
    id: "black-cat",
    name: "Gata Negra",
    universe: "Marvel",
    aliases: ["Gata Negra","black cat","gata negra","felicia hardy"]
  },
  {
    id: "silver-sable",
    name: "Silver Sable",
    universe: "Marvel",
    aliases: ["Silver Sable","silver sable"]
  },
  {
    id: "taskmaster",
    name: "Treinador",
    universe: "Marvel",
    aliases: ["Treinador","taskmaster","treinador","tony masters"]
  },
  {
    id: "bullseye",
    name: "Mercenário",
    universe: "Marvel",
    aliases: ["Mercenário","bullseye","mercenario","lethal"]
  },
  {
    id: "baron-zemo",
    name: "Barão Zemo",
    universe: "Marvel",
    aliases: ["Barão Zemo","baron zemo","barao zemo","helmut zemo"]
  },
  {
    id: "crossbones",
    name: "Ossos Cruzados",
    universe: "Marvel",
    aliases: ["Ossos Cruzados","crossbones","ossos cruzados","brock rumlow"]
  },
  {
    id: "modok",
    name: "MODOK",
    universe: "Marvel",
    aliases: ["MODOK","modok"]
  },
  {
    id: "abomination",
    name: "Abominável",
    universe: "Marvel",
    aliases: ["Abominável","abomination","abominavel","emil blonsky"]
  },
  {
    id: "red-hulk",
    name: "Hulk Vermelho",
    universe: "Marvel",
    aliases: ["Hulk Vermelho","red hulk","hulk vermelho","thaddeus ross"]
  },
  {
    id: "emma-frost",
    name: "Emma Frost",
    universe: "Marvel",
    aliases: ["Emma Frost","emma frost","white queen","rainha branca"]
  },
  {
    id: "psylocke",
    name: "Psylocke",
    universe: "Marvel",
    aliases: ["Psylocke","psylocke","kwannon","betsy braddock"]
  },
  {
    id: "jubilee",
    name: "Jubileu",
    universe: "Marvel",
    aliases: ["Jubileu","jubilee","jubileu","jubilation lee"]
  },
  {
    id: "bishop",
    name: "Bishop",
    universe: "Marvel",
    aliases: ["Bishop","bishop","lucas bishop"]
  },
  {
    id: "sunspot",
    name: "Mancha Solar",
    universe: "Marvel",
    aliases: ["Mancha Solar","sunspot","mancha solar","roberto da costa"]
  },
  {
    id: "cable",
    name: "Cable",
    universe: "Marvel",
    aliases: ["Cable","cable","nathan summers"]
  },
  {
    id: "x-23",
    name: "X-23",
    universe: "Marvel",
    aliases: ["X-23","x 23","laura kinney"]
  },
  {
    id: "polaris",
    name: "Polaris",
    universe: "Marvel",
    aliases: ["Polaris","polaris","lorna dane"]
  },
  {
    id: "havok",
    name: "Destrutor",
    universe: "Marvel",
    aliases: ["Destrutor","havok","destrutor","alex summers"]
  },
  {
    id: "sabertooth",
    name: "Dentes-de-Sabre",
    universe: "Marvel",
    aliases: ["Dentes-de-Sabre","sabertooth","dentes de sabre","victor creed"]
  },
  {
    id: "juggernaut",
    name: "Fanático",
    universe: "Marvel",
    aliases: ["Fanático","juggernaut","fanatico","cain marko"]
  },
  {
    id: "mister-sinister",
    name: "Senhor Sinistro",
    universe: "Marvel",
    aliases: ["Senhor Sinistro","mister sinister","senhor sinistro","nathaniel essex"]
  },
  {
    id: "apocalypse-marvel",
    name: "Apocalipse (Marvel)",
    universe: "Marvel",
    aliases: ["Apocalipse (Marvel)","apocalypse marvel","en sabah nur"]
  },
  {
    id: "legion",
    name: "Legião",
    universe: "Marvel",
    aliases: ["Legião","legion","david haller"]
  },
  {
    id: "multiple-man",
    name: "Homem-Múltiplo",
    universe: "Marvel",
    aliases: ["Homem-Múltiplo","multiple man","homem multiplo","jamie madrox"]
  },
  {
    id: "doutor-destino-dc",
    name: "Doutor Destino (Kent Nelson)",
    universe: "DC",
    aliases: ["Doutor Destino (Kent Nelson)","doctor fate","doutor destino kent nelson","kent nelson"]
  },
  {
    id: "batwoman",
    name: "Batwoman",
    universe: "DC",
    aliases: ["Batwoman","batwoman","kate kane"]
  },
  {
    id: "huntress",
    name: "Caçadora",
    universe: "DC",
    aliases: ["Caçadora","huntress","cacadora","helena bertinelli"]
  },
  {
    id: "red-hood",
    name: "Capuz Vermelho",
    universe: "DC",
    aliases: ["Capuz Vermelho","red hood","capuz vermelho","jason todd"]
  },
  {
    id: "red-robin",
    name: "Robin Vermelho",
    universe: "DC",
    aliases: ["Robin Vermelho","red robin","robin vermelho","tim drake"]
  },
  {
    id: "orphan",
    name: "Órfã",
    universe: "DC",
    aliases: ["Órfã","orphan","cassandra cain"]
  },
  {
    id: "spoiler",
    name: "Spoiler",
    universe: "DC",
    aliases: ["Spoiler","spoiler","stephanie brown"]
  },
  {
    id: "azrael",
    name: "Azrael",
    universe: "DC",
    aliases: ["Azrael","azrael","jean paul valley"]
  },
  {
    id: "two-face",
    name: "Duas-Caras",
    universe: "DC",
    aliases: ["Duas-Caras","two face","duas caras","harvey dent"]
  },
  {
    id: "scarecrow",
    name: "Espantalho",
    universe: "DC",
    aliases: ["Espantalho","scarecrow","espantalho","jonathan crane"]
  },
  {
    id: "mad-hatter",
    name: "Chapeleiro Louco",
    universe: "DC",
    aliases: ["Chapeleiro Louco","mad hatter","chapeleiro louco","jervis tetch"]
  },
  {
    id: "clayface",
    name: "Cara-de-Barro",
    universe: "DC",
    aliases: ["Cara-de-Barro","clayface","cara de barro","basil karlo"]
  },
  {
    id: "poison-ivy",
    name: "Hera Venenosa",
    universe: "DC",
    aliases: ["Hera Venenosa","poison ivy","hera venenosa","pamela isley"]
  },
  {
    id: "man-bat",
    name: "Morcego-Humano",
    universe: "DC",
    aliases: ["Morcego-Humano","man bat","morcego humano","kirk langstrom"]
  },
  {
    id: "hush",
    name: "Silêncio",
    universe: "DC",
    aliases: ["Silêncio","hush","silencio","tommy elliot"]
  },
  {
    id: "black-mask",
    name: "Máscara Negra",
    universe: "DC",
    aliases: ["Máscara Negra","black mask","mascara negra","roman sionis"]
  },
  {
    id: "ras-al-ghul",
    name: "Ra's al Ghul",
    universe: "DC",
    aliases: ["Ra's al Ghul","ras al ghul"]
  },
  {
    id: "talia-al-ghul",
    name: "Talia al Ghul",
    universe: "DC",
    aliases: ["Talia al Ghul","talia al ghul"]
  },
  {
    id: "solomon-grundy",
    name: "Solomon Grundy",
    universe: "DC",
    aliases: ["Solomon Grundy","solomon grundy"]
  },
  {
    id: "killer-croc",
    name: "Crocodilo",
    universe: "DC",
    aliases: ["Crocodilo","killer croc","waylon jones"]
  },
  {
    id: "deadshot",
    name: "Pistoleiro",
    universe: "DC",
    aliases: ["Pistoleiro","deadshot","pistoleiro","floyd lawton"]
  },
  {
    id: "captain-boomerang",
    name: "Capitão Bumerangue",
    universe: "DC",
    aliases: ["Capitão Bumerangue","captain boomerang","capitao bumerangue","digger harkness"]
  },
  {
    id: "king-shark",
    name: "Tubarão-Rei",
    universe: "DC",
    aliases: ["Tubarão-Rei","king shark","tubarao rei","nanaue"]
  },
  {
    id: "amanda-waller",
    name: "Amanda Waller",
    universe: "DC",
    aliases: ["Amanda Waller","amanda waller"]
  },
  {
    id: "bloodsport",
    name: "Bloodsport",
    universe: "DC",
    aliases: ["Bloodsport","bloodsport","robert du bois"]
  },
  {
    id: "trigon",
    name: "Trigon",
    universe: "DC",
    aliases: ["Trigon","trigon"]
  },
  {
    id: "brother-blood",
    name: "Irmão Sangue",
    universe: "DC",
    aliases: ["Irmão Sangue","brother blood","irmao sangue","sebastian blood"]
  },
  {
    id: "swamp-thing",
    name: "Monstro do Pântano",
    universe: "DC",
    aliases: ["Monstro do Pântano","swamp thing","monstro do pantano","alec holland"]
  },
  {
    id: "deadman",
    name: "Desafiador",
    universe: "DC",
    aliases: ["Desafiador","deadman","desafiador","boston brand"]
  },
  {
    id: "zatanna",
    name: "Zatanna",
    universe: "DC",
    aliases: ["Zatanna","zatanna","zatanna zatara"]
  },
  {
    id: "spectre",
    name: "Espectro",
    universe: "DC",
    aliases: ["Espectro","spectre","espectro"]
  },
  {
    id: "phantom-stranger",
    name: "Vingador Fantasma",
    universe: "DC",
    aliases: ["Vingador Fantasma","phantom stranger","vingador fantasma"]
  },
  {
    id: "mister-mxyzptlk",
    name: "Mister Mxyzptlk",
    universe: "DC",
    aliases: ["Mister Mxyzptlk","mister mxyzptlk","mr mxyzptlk"]
  },
  {
    id: "lobo",
    name: "Lobo",
    universe: "DC",
    aliases: ["Lobo","lobo dc"]
  },
  {
    id: "booster-gold",
    name: "Gladiador Dourado",
    universe: "DC",
    aliases: ["Gladiador Dourado","booster gold","gladiador dourado","michael jon carter"]
  },
  {
    id: "firestorm",
    name: " Nuclear",
    universe: "DC",
    aliases: [" Nuclear","firestorm","nuclear man","ronnie raymond"]
  },
  {
    id: "atom",
    name: "Átomo",
    universe: "DC",
    aliases: ["Átomo","the atom","atomo","ray palmer"]
  },
  {
    id: "captain-atom",
    name: "Capitão Átomo",
    universe: "DC",
    aliases: ["Capitão Átomo","captain atom","capitao atomo","nathaniel adam"]
  },
  {
    id: "plastic-man",
    name: "Homem-Borracha",
    universe: "DC",
    aliases: ["Homem-Borracha","plastic man","homem borracha","patrick obrian"]
  },
  {
    id: "metamorpho",
    name: "Metamorfo",
    universe: "DC",
    aliases: ["Metamorfo","metamorpho","rex mason"]
  },
  {
    id: "red-tornado",
    name: "Tornado Vermelho",
    universe: "DC",
    aliases: ["Tornado Vermelho","red tornado","tornado vermelho"]
  },
  {
    id: "hawkman",
    name: "Gavião Negro",
    universe: "DC",
    aliases: ["Gavião Negro","hawkman","gaviao negro","carter hall"]
  },
  {
    id: "hawkgirl",
    name: "Mulher-Gavião",
    universe: "DC",
    aliases: ["Mulher-Gavião","hawkgirl","mulher gaviao","kendra saunders"]
  },
  {
    id: "vixen",
    name: "Vixen",
    universe: "DC",
    aliases: ["Vixen","vixen","mari mccabe"]
  },
  {
    id: "power-girl",
    name: "Power Girl",
    universe: "DC",
    aliases: ["Power Girl","power girl","kara zore l"]
  },
  {
    id: "mister-terrific",
    name: "Senhor Incrível",
    universe: "DC",
    aliases: ["Senhor Incrível","mister terrific","senhor incrivel","michael holt"]
  },
  {
    id: "black-lightning",
    name: "Raio Negro (Jefferson Pierce)",
    universe: "DC",
    aliases: ["Raio Negro (Jefferson Pierce)","black lightning","jefferson pierce"]
  },
  {
    id: "static",
    name: "Static",
    universe: "DC",
    aliases: ["Static","static shock","static","virgil hawkins"]
  },
  {
    id: "steel",
    name: "Aço",
    universe: "DC",
    aliases: ["Aço","steel dc","john henry irons"]
  },
  {
    id: "general-zod",
    name: "General Zod",
    universe: "DC",
    aliases: ["General Zod","general zod","zod"]
  },
  {
    id: "faora",
    name: "Faora",
    universe: "DC",
    aliases: ["Faora","faora"]
  },
  {
    id: "metallo",
    name: "Metallo",
    universe: "DC",
    aliases: ["Metallo","metallo","john corben"]
  },
  {
    id: "parasite",
    name: "Parasita",
    universe: "DC",
    aliases: ["Parasita","parasite dc","parasita","rudy jones"]
  },
  {
    id: "bizarro",
    name: "Bizarro",
    universe: "DC",
    aliases: ["Bizarro","bizarro"]
  },
  {
    id: "livewire",
    name: "Livewire",
    universe: "DC",
    aliases: ["Livewire","livewire","leslie willis"]
  },
  {
    id: "gorilla-grodd",
    name: "Gorila Grodd",
    universe: "DC",
    aliases: ["Gorila Grodd","gorilla grodd","gorila grodd"]
  },
  {
    id: "captain-cold",
    name: "Capitão Frio",
    universe: "DC",
    aliases: ["Capitão Frio","captain cold","capitao frio","leonard snart"]
  },
  {
    id: "heat-wave",
    name: "Onda Térmica",
    universe: "DC",
    aliases: ["Onda Térmica","heat wave","onda termica","mick rory"]
  },
  {
    id: "weather-wizard",
    name: "Mago do Tempo",
    universe: "DC",
    aliases: ["Mago do Tempo","weather wizard","mago do tempo","mark mardon"]
  },
  {
    id: "mirror-master",
    name: "Mestre dos Espelhos",
    universe: "DC",
    aliases: ["Mestre dos Espelhos","mirror master","mestre dos espelhos","sam scudder"]
  },
  {
    id: "trickster",
    name: "Trapaceiro",
    universe: "DC",
    aliases: ["Trapaceiro","trickster","james jesse"]
  },
  {
    id: "stargirl",
    name: "Stargirl",
    universe: "DC",
    aliases: ["Stargirl","stargirl","courtney whitmore"]
  },
  {
    id: "mister-miracle",
    name: "Senhor Milagre",
    universe: "DC",
    aliases: ["Senhor Milagre","mister miracle","senhor milagre","scott free"]
  },
  {
    id: "big-barda",
    name: "Big Barda",
    universe: "DC",
    aliases: ["Big Barda","big barda"]
  },
  {
    id: "orion",
    name: "Orion",
    universe: "DC",
    aliases: ["Orion","orion dc"]
  },
  {
    id: "steppenwolf",
    name: "Lobo da Estepe",
    universe: "DC",
    aliases: ["Lobo da Estepe","steppenwolf","lobo da estepe"]
  },
  {
    id: "desaad",
    name: "Desaad",
    universe: "DC",
    aliases: ["Desaad","desaad"]
  },
  {
    id: "general-zod",
    name: "General Zod",
    universe: "DC",
    aliases: ["General Zod","general zod","zod"]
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
