/* Signal Jumbler V2.2 - single-file runtime bundle. Default banks live near the top; custom banks live in localStorage. */

// Editable word banks for Signal Jumbler. Add, remove, or retag entries freely.
// Tags are used for loose compatibility weighting; text is what appears in generated prompts.
const banks = {
  "genreSubstrate": [
    {
      "text": "future funk",
      "tags": [
        "retro",
        "funk",
        "bright",
        "dance",
        "sample",
        "favorite"
      ]
    },
    {
      "text": "French house filter-disco",
      "tags": [
        "house",
        "club",
        "disco",
        "filtered",
        "groove",
        "retro"
      ]
    },
    {
      "text": "electro",
      "tags": [
        "electro",
        "machine",
        "club",
        "breakbeat",
        "synthetic"
      ]
    },
    {
      "text": "raw warehouse house",
      "tags": [
        "house",
        "club",
        "4x4",
        "groove",
        "minimal"
      ]
    },
    {
      "text": "rally house",
      "tags": [
        "house",
        "club",
        "chant",
        "bright",
        "crowd"
      ]
    },
    {
      "text": "Russian hard house",
      "tags": [
        "house",
        "hard",
        "club",
        "stomp",
        "fast",
        "weird"
      ]
    },
    {
      "text": "alternative radio mutation",
      "tags": [
        "band",
        "alt",
        "song",
        "rough",
        "melodic"
      ]
    },
    {
      "text": "hyperpop",
      "tags": [
        "pop",
        "digital",
        "maximal",
        "glitch",
        "bright",
        "fast"
      ]
    },
    {
      "text": "cyberpunk club score",
      "tags": [
        "cyber",
        "synth",
        "dark",
        "club",
        "machine"
      ]
    },
    {
      "text": "hypnotic techno",
      "tags": [
        "techno",
        "club",
        "motorik",
        "minimal",
        "machine"
      ]
    },
    {
      "text": "jungle break pressure",
      "tags": [
        "jungle",
        "breakbeat",
        "fast",
        "bass",
        "club",
        "ragged"
      ]
    },
    {
      "text": "drum and bass neon runner",
      "tags": [
        "dnb",
        "breakbeat",
        "fast",
        "bass",
        "synthetic",
        "club"
      ]
    },
    {
      "text": "grindcore blast-pop fragment",
      "tags": [
        "extreme",
        "fast",
        "noise",
        "rupture",
        "band"
      ]
    },
    {
      "text": "biopunk wetware rave",
      "tags": [
        "bio",
        "club",
        "weird",
        "wet",
        "synthetic"
      ]
    },
    {
      "text": "gnomecore toy-folk rave",
      "tags": [
        "folk",
        "toy",
        "weird",
        "bright",
        "miniature"
      ]
    },
    {
      "text": "synthwave night-drive miniature",
      "tags": [
        "retro",
        "synth",
        "dark",
        "cinematic",
        "steady"
      ]
    },
    {
      "text": "darkwave cathedral machine-pop",
      "tags": [
        "dark",
        "synth",
        "goth",
        "melancholy",
        "pop"
      ]
    },
    {
      "text": "nightcore sugar-rush edit",
      "tags": [
        "fast",
        "pop",
        "pitched",
        "bright",
        "internet"
      ]
    },
    {
      "text": "phonk drift tape",
      "tags": [
        "bass",
        "lofi",
        "rap",
        "sample",
        "dark",
        "car"
      ]
    },
    {
      "text": "dreamcore nursery transmission",
      "tags": [
        "dream",
        "ambient",
        "toy",
        "internet",
        "uncanny"
      ]
    },
    {
      "text": "weirdcore browser-window pop",
      "tags": [
        "internet",
        "uncanny",
        "glitch",
        "pop",
        "weird"
      ]
    },
    {
      "text": "beatstep arcade wobble",
      "tags": [
        "bass",
        "step",
        "digital",
        "club",
        "playful"
      ]
    },
    {
      "text": "tech house pressure loop",
      "tags": [
        "house",
        "techno",
        "club",
        "minimal",
        "groove"
      ]
    },
    {
      "text": "glitchwave chrome nostalgia",
      "tags": [
        "glitch",
        "retro",
        "synth",
        "digital",
        "melancholy"
      ]
    },
    {
      "text": "lo-fi hiphop tape desk",
      "tags": [
        "lofi",
        "hiphop",
        "dusty",
        "sample",
        "chill"
      ]
    },
    {
      "text": "chillwave sunbleached cassette-pop",
      "tags": [
        "retro",
        "synth",
        "chill",
        "hazy",
        "pop"
      ]
    },
    {
      "text": "solarpunk garden-synth commute",
      "tags": [
        "bright",
        "organic",
        "synth",
        "optimistic",
        "soft"
      ]
    },
    {
      "text": "acid jazz lounge-breaks",
      "tags": [
        "jazz",
        "funk",
        "breakbeat",
        "smooth",
        "groove"
      ]
    },
    {
      "text": "Frutiger Aero gloss-pop",
      "tags": [
        "aero",
        "bright",
        "digital",
        "clean",
        "water",
        "retro"
      ]
    },
    {
      "text": "shoegaze wall-of-mist",
      "tags": [
        "guitar",
        "hazy",
        "noise",
        "melodic",
        "band"
      ]
    },
    {
      "text": "mallsoft atrium muzak",
      "tags": [
        "vapor",
        "retro",
        "ambient",
        "commercial",
        "hazy"
      ]
    },
    {
      "text": "slushwave slow-motion retail dream",
      "tags": [
        "vapor",
        "slow",
        "hazy",
        "sample",
        "retro"
      ]
    },
    {
      "text": "signalwave emergency-broadcast pop",
      "tags": [
        "vapor",
        "transmission",
        "lofi",
        "glitch",
        "nostalgic"
      ]
    },
    {
      "text": "plunderphonics cut-up revue",
      "tags": [
        "sample",
        "collage",
        "weird",
        "retro",
        "rupture"
      ]
    },
    {
      "text": "hypnagogic pop memory smear",
      "tags": [
        "pop",
        "dream",
        "retro",
        "hazy",
        "uncanny"
      ]
    },
    {
      "text": "outsider house bedroom pump",
      "tags": [
        "house",
        "lofi",
        "club",
        "naive",
        "groove"
      ]
    },
    {
      "text": "illbient alleyway dub-hop",
      "tags": [
        "dub",
        "hiphop",
        "ambient",
        "dark",
        "city"
      ]
    },
    {
      "text": "lowercase glitch chamber",
      "tags": [
        "quiet",
        "glitch",
        "minimal",
        "texture",
        "intimate"
      ]
    },
    {
      "text": "fourth world synth exotica",
      "tags": [
        "organic",
        "synth",
        "global",
        "ambient",
        "percussion"
      ]
    },
    {
      "text": "hauntological public-TV pop",
      "tags": [
        "retro",
        "ghost",
        "broadcast",
        "hazy",
        "melancholy"
      ]
    },
    {
      "text": "toytronica sticker-machine dance",
      "tags": [
        "toy",
        "digital",
        "playful",
        "glitch",
        "bright"
      ]
    },
    {
      "text": "bitpop handheld-console anthem",
      "tags": [
        "chip",
        "digital",
        "pop",
        "bright",
        "retro"
      ]
    },
    {
      "text": "chiptune power-pop",
      "tags": [
        "chip",
        "melodic",
        "bright",
        "game",
        "pop"
      ]
    },
    {
      "text": "UK garage glass-step",
      "tags": [
        "garage",
        "club",
        "shuffle",
        "bass",
        "bright"
      ]
    },
    {
      "text": "2-step champagne skip",
      "tags": [
        "garage",
        "shuffle",
        "club",
        "smooth",
        "bass"
      ]
    },
    {
      "text": "speed garage bassline flex",
      "tags": [
        "garage",
        "bass",
        "club",
        "swing",
        "hard"
      ]
    },
    {
      "text": "Jersey club squeak-bounce",
      "tags": [
        "club",
        "bounce",
        "fast",
        "sample",
        "percussion"
      ]
    },
    {
      "text": "Baltimore club chant-cut",
      "tags": [
        "club",
        "breakbeat",
        "chant",
        "raw",
        "fast"
      ]
    },
    {
      "text": "footwork prayer-loop",
      "tags": [
        "footwork",
        "fast",
        "skitter",
        "sacred",
        "club"
      ]
    },
    {
      "text": "juke battle lullaby",
      "tags": [
        "footwork",
        "fast",
        "bass",
        "weird",
        "club"
      ]
    },
    {
      "text": "breakcore confetti violence",
      "tags": [
        "breakbeat",
        "fast",
        "glitch",
        "extreme",
        "rupture"
      ]
    },
    {
      "text": "happy hardcore candy engine",
      "tags": [
        "hard",
        "fast",
        "bright",
        "rave",
        "pop"
      ]
    },
    {
      "text": "gabber toy siren",
      "tags": [
        "hard",
        "fast",
        "rave",
        "stomp",
        "weird"
      ]
    },
    {
      "text": "donk fairground compressor",
      "tags": [
        "hard",
        "club",
        "stomp",
        "bright",
        "weird"
      ]
    },
    {
      "text": "makina arcade sprint",
      "tags": [
        "fast",
        "rave",
        "bright",
        "machine",
        "club"
      ]
    },
    {
      "text": "eurobeat overdrive romance",
      "tags": [
        "fast",
        "disco",
        "retro",
        "pop",
        "drive"
      ]
    },
    {
      "text": "Italo disco android ballad",
      "tags": [
        "disco",
        "retro",
        "synth",
        "romantic",
        "machine"
      ]
    },
    {
      "text": "Hi-NRG mirrorball command",
      "tags": [
        "disco",
        "fast",
        "club",
        "bright",
        "retro"
      ]
    },
    {
      "text": "new beat asphalt crawl",
      "tags": [
        "dark",
        "slow",
        "club",
        "industrial",
        "retro"
      ]
    },
    {
      "text": "EBM body-machine chant",
      "tags": [
        "industrial",
        "club",
        "stomp",
        "dark",
        "chant"
      ]
    },
    {
      "text": "industrial disco rivet-funk",
      "tags": [
        "industrial",
        "disco",
        "machine",
        "groove",
        "dark"
      ]
    },
    {
      "text": "electroclash fashion-zap",
      "tags": [
        "electro",
        "pop",
        "club",
        "retro",
        "synthetic"
      ]
    },
    {
      "text": "minimal wave cassette robotics",
      "tags": [
        "minimal",
        "synth",
        "retro",
        "cold",
        "machine"
      ]
    },
    {
      "text": "coldwave fluorescent basement-pop",
      "tags": [
        "cold",
        "synth",
        "dark",
        "minimal",
        "band"
      ]
    },
    {
      "text": "ethereal wave fog-vocal drift",
      "tags": [
        "goth",
        "dream",
        "vocal",
        "hazy",
        "dark"
      ]
    },
    {
      "text": "witch house chopped cathedral",
      "tags": [
        "dark",
        "trap",
        "glitch",
        "vocal",
        "slow"
      ]
    },
    {
      "text": "dungeon synth vending-machine quest",
      "tags": [
        "fantasy",
        "synth",
        "lofi",
        "medieval",
        "weird"
      ]
    },
    {
      "text": "Berlin school sequencer dream",
      "tags": [
        "synth",
        "ambient",
        "arpeggio",
        "retro",
        "cosmic"
      ]
    },
    {
      "text": "kosmische motorik drift",
      "tags": [
        "motorik",
        "synth",
        "psych",
        "steady",
        "retro"
      ]
    },
    {
      "text": "krautrock pulse ritual",
      "tags": [
        "motorik",
        "band",
        "psych",
        "steady",
        "minimal"
      ]
    },
    {
      "text": "library music chase cue",
      "tags": [
        "cinematic",
        "retro",
        "funk",
        "orchestral",
        "sample"
      ]
    },
    {
      "text": "exotica percussion postcard",
      "tags": [
        "tropical",
        "percussion",
        "retro",
        "lounge",
        "weird"
      ]
    },
    {
      "text": "sophisti-pop chrome lounge",
      "tags": [
        "pop",
        "smooth",
        "jazz",
        "retro",
        "polished"
      ]
    },
    {
      "text": "city pop rain-window drive",
      "tags": [
        "retro",
        "jazz",
        "pop",
        "smooth",
        "night"
      ]
    },
    {
      "text": "Shibuya-kei boutique collage",
      "tags": [
        "pop",
        "sample",
        "retro",
        "bright",
        "collage"
      ]
    },
    {
      "text": "kayōkyoku synth ballad",
      "tags": [
        "retro",
        "japanese",
        "pop",
        "melodic",
        "romantic"
      ]
    },
    {
      "text": "acid house smiley malfunction",
      "tags": [
        "acid",
        "house",
        "club",
        "squelch",
        "retro"
      ]
    },
    {
      "text": "acid techno sewer laser",
      "tags": [
        "acid",
        "techno",
        "hard",
        "club",
        "machine"
      ]
    },
    {
      "text": "Detroit techno glass motor",
      "tags": [
        "techno",
        "machine",
        "soulful",
        "club",
        "minimal"
      ]
    },
    {
      "text": "dub techno fog chamber",
      "tags": [
        "dub",
        "techno",
        "ambient",
        "deep",
        "minimal"
      ]
    },
    {
      "text": "Miami bass cartoon hydraulics",
      "tags": [
        "bass",
        "electro",
        "club",
        "bright",
        "bounce"
      ]
    },
    {
      "text": "freestyle roller-rink heartbreak",
      "tags": [
        "electro",
        "pop",
        "retro",
        "romantic",
        "dance"
      ]
    },
    {
      "text": "ghettotech machine tease",
      "tags": [
        "electro",
        "techno",
        "club",
        "raw",
        "fast"
      ]
    },
    {
      "text": "gqom basement swing",
      "tags": [
        "club",
        "percussion",
        "dark",
        "minimal",
        "bass"
      ]
    },
    {
      "text": "amapiano log-drum mirage",
      "tags": [
        "club",
        "piano",
        "bass",
        "groove",
        "warm"
      ]
    },
    {
      "text": "kuduro pressure carnival",
      "tags": [
        "club",
        "percussion",
        "fast",
        "bright",
        "tropical"
      ]
    },
    {
      "text": "batida glass percussion",
      "tags": [
        "club",
        "percussion",
        "electronic",
        "bright",
        "syncopated"
      ]
    },
    {
      "text": "baile funk goblin siren",
      "tags": [
        "club",
        "bass",
        "chant",
        "raw",
        "weird"
      ]
    },
    {
      "text": "neoperreo chrome dembow",
      "tags": [
        "club",
        "reggaeton",
        "digital",
        "dark",
        "pop"
      ]
    },
    {
      "text": "dembow plastic engine",
      "tags": [
        "club",
        "reggaeton",
        "percussion",
        "bounce",
        "minimal"
      ]
    },
    {
      "text": "digital cumbia modem accordion",
      "tags": [
        "cumbia",
        "digital",
        "folk",
        "bounce",
        "weird"
      ]
    },
    {
      "text": "cumbia villera synth scrape",
      "tags": [
        "cumbia",
        "folk",
        "raw",
        "synth",
        "groove"
      ]
    },
    {
      "text": "Tropicália sample garden",
      "tags": [
        "tropical",
        "psych",
        "song",
        "collage",
        "bright"
      ]
    },
    {
      "text": "MPB cloud-funk",
      "tags": [
        "brazilian",
        "jazz",
        "song",
        "smooth",
        "warm"
      ]
    },
    {
      "text": "bossa nova glitch kiosk",
      "tags": [
        "brazilian",
        "jazz",
        "glitch",
        "soft",
        "weird"
      ]
    },
    {
      "text": "samba de roda drum-machine",
      "tags": [
        "brazilian",
        "percussion",
        "dance",
        "organic",
        "groove"
      ]
    },
    {
      "text": "Afrobeat circuit brass",
      "tags": [
        "afrobeat",
        "funk",
        "brass",
        "groove",
        "warm"
      ]
    },
    {
      "text": "highlife synth-braid",
      "tags": [
        "african",
        "guitar",
        "bright",
        "groove",
        "melodic"
      ]
    },
    {
      "text": "soukous speed-guitar prism",
      "tags": [
        "guitar",
        "fast",
        "bright",
        "groove",
        "african"
      ]
    },
    {
      "text": "zouk chrome tide",
      "tags": [
        "tropical",
        "smooth",
        "romantic",
        "synth",
        "groove"
      ]
    },
    {
      "text": "raï cassette club",
      "tags": [
        "folk",
        "arabic",
        "synth",
        "dance",
        "retro"
      ]
    },
    {
      "text": "gnawa bass trance",
      "tags": [
        "trance",
        "percussion",
        "sacred",
        "bass",
        "organic"
      ]
    },
    {
      "text": "qawwali breakbeat ascension",
      "tags": [
        "sacred",
        "vocal",
        "breakbeat",
        "ecstatic",
        "fast"
      ]
    },
    {
      "text": "bhajan synth-pop procession",
      "tags": [
        "sacred",
        "pop",
        "synth",
        "chant",
        "bright"
      ]
    },
    {
      "text": "Bollywood disco chase",
      "tags": [
        "disco",
        "cinematic",
        "retro",
        "bright",
        "orchestral"
      ]
    },
    {
      "text": "Bhangra rave brass",
      "tags": [
        "club",
        "percussion",
        "brass",
        "bright",
        "bounce"
      ]
    },
    {
      "text": "Anatolian psych disco",
      "tags": [
        "psych",
        "disco",
        "guitar",
        "retro",
        "groove"
      ]
    },
    {
      "text": "Turkish electro-folk sprint",
      "tags": [
        "folk",
        "electro",
        "fast",
        "bright",
        "dance"
      ]
    },
    {
      "text": "klezmer bassline cartoon",
      "tags": [
        "folk",
        "brass",
        "bass",
        "weird",
        "fast"
      ]
    },
    {
      "text": "Balkan brass gabber wink",
      "tags": [
        "brass",
        "hard",
        "fast",
        "weird",
        "rave"
      ]
    },
    {
      "text": "celtic breakbeat sprint",
      "tags": [
        "folk",
        "breakbeat",
        "fast",
        "bright",
        "dance"
      ]
    },
    {
      "text": "bluegrass glitch shuffle",
      "tags": [
        "folk",
        "string",
        "glitch",
        "fast",
        "weird"
      ]
    },
    {
      "text": "zydeco synth squeeze",
      "tags": [
        "folk",
        "accordion",
        "groove",
        "bright",
        "dance"
      ]
    },
    {
      "text": "swamp pop vapor dub",
      "tags": [
        "dub",
        "retro",
        "song",
        "hazy",
        "warm"
      ]
    },
    {
      "text": "surf rock drum-machine mirage",
      "tags": [
        "guitar",
        "retro",
        "dance",
        "bright",
        "reverb"
      ]
    },
    {
      "text": "spaghetti western trap-sketch",
      "tags": [
        "cinematic",
        "guitar",
        "trap",
        "dry",
        "weird"
      ]
    },
    {
      "text": "math rock footwork hinge",
      "tags": [
        "guitar",
        "skitter",
        "odd",
        "fast",
        "band"
      ]
    },
    {
      "text": "post-rock rave build",
      "tags": [
        "band",
        "cinematic",
        "club",
        "crescendo",
        "wide"
      ]
    },
    {
      "text": "emo jungle window-glow",
      "tags": [
        "breakbeat",
        "band",
        "melodic",
        "sad",
        "fast"
      ]
    },
    {
      "text": "skramz synth flare",
      "tags": [
        "extreme",
        "band",
        "synth",
        "emotional",
        "rupture"
      ]
    },
    {
      "text": "blackgaze vapor squall",
      "tags": [
        "guitar",
        "noise",
        "hazy",
        "extreme",
        "melodic"
      ]
    },
    {
      "text": "doom metal dub chamber",
      "tags": [
        "heavy",
        "slow",
        "dub",
        "dark",
        "bass"
      ]
    },
    {
      "text": "sludge techno crawl",
      "tags": [
        "heavy",
        "techno",
        "slow",
        "industrial",
        "dark"
      ]
    },
    {
      "text": "noise pop candy abrasion",
      "tags": [
        "noise",
        "pop",
        "bright",
        "guitar",
        "melodic"
      ]
    },
    {
      "text": "no wave arcade funk",
      "tags": [
        "funk",
        "noise",
        "raw",
        "weird",
        "guitar"
      ]
    },
    {
      "text": "mutant disco slime-grid",
      "tags": [
        "disco",
        "weird",
        "groove",
        "club",
        "funk"
      ]
    },
    {
      "text": "post-internet prayer pop",
      "tags": [
        "internet",
        "pop",
        "glitch",
        "sacred",
        "weird"
      ]
    },
    {
      "text": "AI-core prompt debris pop",
      "tags": [
        "internet",
        "glitch",
        "collage",
        "digital",
        "weird"
      ]
    },
    {
      "text": "liminal rave waiting-room",
      "tags": [
        "rave",
        "ambient",
        "uncanny",
        "commercial",
        "club"
      ]
    },
    {
      "text": "bathroom-tile techno",
      "tags": [
        "techno",
        "reverb",
        "minimal",
        "weird",
        "club"
      ]
    },
    {
      "text": "elevator grime miniature",
      "tags": [
        "grime",
        "bass",
        "minimal",
        "commercial",
        "weird"
      ]
    },
    {
      "text": "gospel footwork compressor",
      "tags": [
        "sacred",
        "footwork",
        "fast",
        "vocal",
        "club"
      ]
    },
    {
      "text": "barbershop vapor-jungle",
      "tags": [
        "vocal",
        "vapor",
        "breakbeat",
        "retro",
        "weird"
      ]
    },
    {
      "text": "doo-wop glitchstep valentine",
      "tags": [
        "retro",
        "vocal",
        "glitch",
        "step",
        "romantic"
      ]
    },
    {
      "text": "motown chip-soul",
      "tags": [
        "soul",
        "chip",
        "retro",
        "bright",
        "groove"
      ]
    },
    {
      "text": "psychedelic soul tape-loop",
      "tags": [
        "soul",
        "psych",
        "retro",
        "warm",
        "sample"
      ]
    },
    {
      "text": "new jack swing cybermall",
      "tags": [
        "rnb",
        "swing",
        "retro",
        "digital",
        "bright"
      ]
    },
    {
      "text": "UK funky rainroom",
      "tags": [
        "club",
        "percussion",
        "garage",
        "groove",
        "warm"
      ]
    },
    {
      "text": "future garage wet pavement",
      "tags": [
        "garage",
        "bass",
        "melancholy",
        "space",
        "rain"
      ]
    },
    {
      "text": "wave trap cathedral",
      "tags": [
        "trap",
        "bass",
        "dark",
        "vocal",
        "wide"
      ]
    },
    {
      "text": "cloud rap arcade snowfall",
      "tags": [
        "rap",
        "dream",
        "lofi",
        "digital",
        "soft"
      ]
    },
    {
      "text": "glitch-hop vending machine",
      "tags": [
        "hiphop",
        "glitch",
        "funk",
        "digital",
        "weird"
      ]
    },
    {
      "text": "wonky synth-hop",
      "tags": [
        "hiphop",
        "bass",
        "odd",
        "synth",
        "groove"
      ]
    },
    {
      "text": "neurofunk insect engine",
      "tags": [
        "dnb",
        "bass",
        "dark",
        "machine",
        "fast"
      ]
    },
    {
      "text": "liquid funk aquarium rush",
      "tags": [
        "dnb",
        "fast",
        "smooth",
        "water",
        "bright"
      ]
    },
    {
      "text": "techstep steel corridor",
      "tags": [
        "dnb",
        "dark",
        "machine",
        "fast",
        "bass"
      ]
    },
    {
      "text": "ragga jungle laser toaster",
      "tags": [
        "jungle",
        "breakbeat",
        "bass",
        "chant",
        "weird"
      ]
    },
    {
      "text": "drill lullaby music-box",
      "tags": [
        "trap",
        "dark",
        "toy",
        "minimal",
        "weird"
      ]
    },
    {
      "text": "microtonal footwork lullaby",
      "tags": [
        "club",
        "skitter",
        "tender",
        "weird"
      ]
    },
    {
      "text": "rubberized zouk-noise miniature",
      "tags": [
        "tropical",
        "noise",
        "groove",
        "weird"
      ]
    },
    {
      "text": "broken toy gamelan garage",
      "tags": [
        "percussion",
        "lofi",
        "dance",
        "bright"
      ]
    },
    {
      "text": "cassette-era city pop dirge",
      "tags": [
        "retro",
        "smooth",
        "sad",
        "pop"
      ]
    },
    {
      "text": "sci-fi ragtime drill",
      "tags": [
        "syncopated",
        "trap",
        "weird",
        "playful"
      ]
    },
    {
      "text": "glitch bolero pressure-pop",
      "tags": [
        "latin",
        "glitch",
        "romantic",
        "pop"
      ]
    },
    {
      "text": "sub-bass madrigal stepper",
      "tags": [
        "choral",
        "bass",
        "dance",
        "ancient"
      ]
    },
    {
      "text": "hyperlocal kraut-funk sketch",
      "tags": [
        "motorik",
        "funk",
        "minimal",
        "groove"
      ]
    },
    {
      "text": "post-club sea-shanty fragment",
      "tags": [
        "club",
        "folk",
        "chant",
        "strange"
      ]
    },
    {
      "text": "chopped devotional jungle",
      "tags": [
        "breakbeat",
        "sacred",
        "fast",
        "ecstatic"
      ]
    },
    {
      "text": "bubblegum doom-dub",
      "tags": [
        "dub",
        "heavy",
        "cute",
        "slow"
      ]
    },
    {
      "text": "percussionless vapor-chant",
      "tags": [
        "ambient",
        "choral",
        "float",
        "minimal"
      ]
    },
    {
      "text": "mutant baile funk chamber piece",
      "tags": [
        "club",
        "strings",
        "groove",
        "weird"
      ]
    },
    {
      "text": "minimal synth tarantella",
      "tags": [
        "synth",
        "folk",
        "fast",
        "dance"
      ]
    },
    {
      "text": "clockwork reggaeton elegy",
      "tags": [
        "latin",
        "mechanical",
        "sad",
        "groove"
      ]
    },
    {
      "text": "granular shoegaze riddim",
      "tags": [
        "gaze",
        "dub",
        "texture",
        "dream"
      ]
    },
    {
      "text": "field-recorded bossa glitch",
      "tags": [
        "latin",
        "field",
        "glitch",
        "soft"
      ]
    },
    {
      "text": "abstract grime nursery hymn",
      "tags": [
        "grime",
        "childlike",
        "dark",
        "chant"
      ]
    },
    {
      "text": "muted trumpet 2-step séance",
      "tags": [
        "jazz",
        "garage",
        "ghost",
        "swing"
      ]
    },
    {
      "text": "plastic marimba trap ballad",
      "tags": [
        "trap",
        "percussion",
        "sad",
        "bright"
      ]
    },
    {
      "text": "coldwave calypso inversion",
      "tags": [
        "synth",
        "tropical",
        "dark",
        "groove"
      ]
    },
    {
      "text": "faux-medieval synth crunk",
      "tags": [
        "ancient",
        "synth",
        "club",
        "weird"
      ]
    },
    {
      "text": "smeared gospel footwork",
      "tags": [
        "gospel",
        "fast",
        "chopped",
        "ecstatic"
      ]
    },
    {
      "text": "industrial lullaby cha-cha",
      "tags": [
        "industrial",
        "latin",
        "tender",
        "groove"
      ]
    },
    {
      "text": "detuned uk garage prayer",
      "tags": [
        "garage",
        "sacred",
        "bass",
        "sad"
      ]
    },
    {
      "text": "spaghetti-western ambient drill",
      "tags": [
        "cinematic",
        "trap",
        "desert",
        "weird"
      ]
    },
    {
      "text": "kawaii musique concrète bop",
      "tags": [
        "cute",
        "concrete",
        "pop",
        "weird"
      ]
    },
    {
      "text": "slowcore dembow mirage",
      "tags": [
        "latin",
        "slow",
        "sad",
        "groove"
      ]
    },
    {
      "text": "atonal yacht-soul pocket",
      "tags": [
        "smooth",
        "soul",
        "jazz",
        "weird"
      ]
    },
    {
      "text": "rave-polka malfunction",
      "tags": [
        "rave",
        "folk",
        "fast",
        "playful"
      ]
    },
    {
      "text": "barbershop breakcore interlude",
      "tags": [
        "choral",
        "breakbeat",
        "fast",
        "weird"
      ]
    },
    {
      "text": "dusty library funk requiem",
      "tags": [
        "funk",
        "retro",
        "sad",
        "groove"
      ]
    },
    {
      "text": "toybox highlife dub",
      "tags": [
        "afro",
        "dub",
        "bright",
        "groove"
      ]
    },
    {
      "text": "spectral salsa minimalism",
      "tags": [
        "latin",
        "minimal",
        "ghost",
        "dance"
      ]
    },
    {
      "text": "new-jack field hymn",
      "tags": [
        "rnb",
        "field",
        "chant",
        "groove"
      ]
    },
    {
      "text": "drone-metal sambass sketch",
      "tags": [
        "heavy",
        "latin",
        "bass",
        "fast"
      ]
    },
    {
      "text": "glassy amapiano chamber loop",
      "tags": [
        "afro",
        "piano",
        "smooth",
        "dance"
      ]
    },
    {
      "text": "bedroom electroclash lament",
      "tags": [
        "synth",
        "lofi",
        "sad",
        "club"
      ]
    },
    {
      "text": "harmonium vapor-dancehall",
      "tags": [
        "dub",
        "sacred",
        "tropical",
        "groove"
      ]
    },
    {
      "text": "prepared-piano ska noir",
      "tags": [
        "jazz",
        "folk",
        "dark",
        "percussion"
      ]
    },
    {
      "text": "hypnagogic techno doo-wop",
      "tags": [
        "techno",
        "vocal",
        "retro",
        "dream"
      ]
    },
    {
      "text": "shredded tango club tool",
      "tags": [
        "latin",
        "club",
        "staccato",
        "dark"
      ]
    },
    {
      "text": "soft-machine hardstyle waltz",
      "tags": [
        "rave",
        "mechanical",
        "triple",
        "weird"
      ]
    },
    {
      "text": "lo-fi rave madrigal",
      "tags": [
        "rave",
        "choral",
        "lofi",
        "ecstatic"
      ]
    },
    {
      "text": "mutant swing dembow",
      "tags": [
        "swing",
        "latin",
        "groove",
        "playful"
      ]
    },
    {
      "text": "ghost-karaoke jungle ballad",
      "tags": [
        "breakbeat",
        "vocal",
        "sad",
        "fast"
      ]
    },
    {
      "text": "accordion cloud-rap miniature",
      "tags": [
        "trap",
        "folk",
        "dream",
        "soft"
      ]
    },
    {
      "text": "gqom chamber funeral-pop",
      "tags": [
        "afro",
        "strings",
        "dark",
        "club"
      ]
    },
    {
      "text": "celeste-led anti-folk grime",
      "tags": [
        "folk",
        "grime",
        "bright",
        "staccato"
      ]
    },
    {
      "text": "submerged hi-NRG chant",
      "tags": [
        "rave",
        "chant",
        "wet",
        "fast"
      ]
    },
    {
      "text": "brittle no-wave cumbia",
      "tags": [
        "latin",
        "noise",
        "dry",
        "groove"
      ]
    },
    {
      "text": "night-bus trip-hop corrido",
      "tags": [
        "hiphop",
        "latin",
        "sad",
        "downtempo"
      ]
    },
    {
      "text": "wrong-key soul carousel",
      "tags": [
        "soul",
        "retro",
        "weird",
        "smooth"
      ]
    },
    {
      "text": "chirped electro-tango aria",
      "tags": [
        "synth",
        "latin",
        "operatic",
        "dark"
      ]
    },
    {
      "text": "palm-muted math-dub",
      "tags": [
        "guitar",
        "dub",
        "odd",
        "minimal"
      ]
    },
    {
      "text": "soft drill choir practice",
      "tags": [
        "trap",
        "choral",
        "tender",
        "dark"
      ]
    },
    {
      "text": "frosted eurodance canticle",
      "tags": [
        "rave",
        "sacred",
        "bright",
        "fast"
      ]
    },
    {
      "text": "scratch-orchestra proto-rap",
      "tags": [
        "hiphop",
        "concrete",
        "retro",
        "percussion"
      ]
    },
    {
      "text": "drumless acid-folk lament",
      "tags": [
        "acid",
        "folk",
        "sad",
        "minimal"
      ]
    },
    {
      "text": "zither-led bounce music",
      "tags": [
        "folk",
        "club",
        "bright",
        "groove"
      ]
    },
    {
      "text": "tape-melt bachata noir",
      "tags": [
        "latin",
        "lofi",
        "dark",
        "romantic"
      ]
    },
    {
      "text": "handbell gabber prayer",
      "tags": [
        "rave",
        "sacred",
        "fast",
        "bright"
      ]
    },
    {
      "text": "whispered opera jersey club",
      "tags": [
        "club",
        "operatic",
        "fast",
        "weird"
      ]
    },
    {
      "text": "prepared-kalimba synth punk",
      "tags": [
        "percussion",
        "synth",
        "punk",
        "bright"
      ]
    },
    {
      "text": "minimal maracatu dream-pop",
      "tags": [
        "afro",
        "gaze",
        "soft",
        "groove"
      ]
    },
    {
      "text": "crooked klezmer trap",
      "tags": [
        "folk",
        "trap",
        "odd",
        "dark"
      ]
    },
    {
      "text": "sitar vapor grime",
      "tags": [
        "folk",
        "grime",
        "dream",
        "bass"
      ]
    },
    {
      "text": "choirboy electro mambo",
      "tags": [
        "choral",
        "latin",
        "synth",
        "playful"
      ]
    },
    {
      "text": "accordion IDM ranchera",
      "tags": [
        "folk",
        "glitch",
        "latin",
        "weird"
      ]
    },
    {
      "text": "pirate-radio chamber garage",
      "tags": [
        "garage",
        "strings",
        "field",
        "club"
      ]
    },
    {
      "text": "thrift-store synth merengue",
      "tags": [
        "latin",
        "synth",
        "lofi",
        "bright"
      ]
    },
    {
      "text": "anti-drop trance lullaby",
      "tags": [
        "rave",
        "tender",
        "float",
        "club"
      ]
    }
  ],
  "rhythmEngine": [
    {
      "text": "lopsided 5-step kick lattice with one missing downbeat",
      "tags": [
        "odd",
        "club"
      ]
    },
    {
      "text": "swung dembow skeleton with jittered ghost claps",
      "tags": [
        "latin",
        "groove"
      ]
    },
    {
      "text": "half-time stomp under double-time rim chatter",
      "tags": [
        "trap",
        "heavy"
      ]
    },
    {
      "text": "motorik pulse that briefly forgets its own grid",
      "tags": [
        "motorik",
        "minimal"
      ]
    },
    {
      "text": "3-over-4 handclap braid",
      "tags": [
        "polyrhythm",
        "percussion"
      ]
    },
    {
      "text": "stuttering footwork triplets over a slow bass heartbeat",
      "tags": [
        "fast",
        "bass"
      ]
    },
    {
      "text": "bolero drag with micro-pauses before each snare",
      "tags": [
        "latin",
        "slow"
      ]
    },
    {
      "text": "shuffled 2-step garage snap with elastic swing",
      "tags": [
        "garage",
        "swing"
      ]
    },
    {
      "text": "marching-band cadence cut into glitch hiccups",
      "tags": [
        "percussion",
        "glitch"
      ]
    },
    {
      "text": "waltz pulse disguised as a club pattern",
      "tags": [
        "triple",
        "club"
      ]
    },
    {
      "text": "clave pattern inverted every fourth bar",
      "tags": [
        "latin",
        "odd"
      ]
    },
    {
      "text": "dry post-punk tom grid with off-axis tambourine",
      "tags": [
        "punk",
        "dry"
      ]
    },
    {
      "text": "skipping cassette hi-hat loop that slowly steadies",
      "tags": [
        "lofi",
        "texture"
      ]
    },
    {
      "text": "fast breakbeat chopped into polite little coughs",
      "tags": [
        "breakbeat",
        "fast"
      ]
    },
    {
      "text": "808 cowbell ostinato with lazy swing",
      "tags": [
        "trap",
        "swing"
      ]
    },
    {
      "text": "single kick drum treated like a ritual bell",
      "tags": [
        "minimal",
        "sacred"
      ]
    },
    {
      "text": "hand-drum circle quantized almost but not quite",
      "tags": [
        "percussion",
        "field"
      ]
    },
    {
      "text": "pogo-punk eighth notes interrupted by ceremonial silence",
      "tags": [
        "punk",
        "rupture"
      ]
    },
    {
      "text": "syncopated marimba ostinato driving the whole track",
      "tags": [
        "percussion",
        "bright"
      ]
    },
    {
      "text": "dragging trip-hop pocket with impatient shaker blur",
      "tags": [
        "downtempo",
        "texture"
      ]
    },
    {
      "text": "Jersey-club bed squeak rhythm translated to wooden blocks",
      "tags": [
        "club",
        "percussion"
      ]
    },
    {
      "text": "gqom-style empty-space stomp with huge negative gaps",
      "tags": [
        "afro",
        "club"
      ]
    },
    {
      "text": "soft bossa brush pattern under brutal sub pulses",
      "tags": [
        "latin",
        "soft"
      ]
    },
    {
      "text": "samba-school percussion reduced to three tiny samples",
      "tags": [
        "latin",
        "percussion"
      ]
    },
    {
      "text": "rave kick that ducks away instead of hitting harder",
      "tags": [
        "rave",
        "club"
      ]
    },
    {
      "text": "ticking metronome groove that blooms into dancehall",
      "tags": [
        "mechanical",
        "dub"
      ]
    },
    {
      "text": "odd-meter finger snaps with a fake straight chorus",
      "tags": [
        "odd",
        "vocal"
      ]
    },
    {
      "text": "clatter-pop rhythm built from tiny dropped objects",
      "tags": [
        "foley",
        "bright"
      ]
    },
    {
      "text": "floor tom heartbeat with nervous sixteenth-note teeth",
      "tags": [
        "heavy",
        "dark"
      ]
    },
    {
      "text": "distant parade drums sidechained to a whisper",
      "tags": [
        "field",
        "vocal"
      ]
    },
    {
      "text": "drone track with only one violent rhythmic entrance",
      "tags": [
        "ambient",
        "rupture"
      ]
    },
    {
      "text": "tarantella pulse sliced into granular flakes",
      "tags": [
        "folk",
        "glitch"
      ]
    },
    {
      "text": "percussion that answers the vocal instead of leading it",
      "tags": [
        "vocal",
        "minimal"
      ]
    },
    {
      "text": "drum machine pattern collapsing into handclaps",
      "tags": [
        "synth",
        "human"
      ]
    },
    {
      "text": "constant shaker cloud hiding a sparse kick code",
      "tags": [
        "texture",
        "minimal"
      ]
    },
    {
      "text": "schoolyard stomp-clap rhythm with adult harmonic dread",
      "tags": [
        "childlike",
        "dark"
      ]
    },
    {
      "text": "two incompatible grooves alternating by breath length",
      "tags": [
        "weird",
        "rupture"
      ]
    },
    {
      "text": "slow swing pocket with fast mechanical inner gears",
      "tags": [
        "swing",
        "mechanical"
      ]
    },
    {
      "text": "reggaeton tresillo stretched until it feels ceremonial",
      "tags": [
        "latin",
        "sacred"
      ]
    },
    {
      "text": "breakcore velocity but nursery-rhyme impact level",
      "tags": [
        "breakbeat",
        "cute"
      ]
    },
    {
      "text": "tap-dance percussion edited like trap hi-hats",
      "tags": [
        "percussion",
        "trap"
      ]
    },
    {
      "text": "dry tabla syllables treated as a drum machine",
      "tags": [
        "percussion",
        "sacred"
      ]
    },
    {
      "text": "unison claps that drift apart like bad choreography",
      "tags": [
        "human",
        "lofi"
      ]
    },
    {
      "text": "acid-house pulse with no kick until the second hook",
      "tags": [
        "acid",
        "club"
      ]
    },
    {
      "text": "wooden clave against rubbery bass slaps",
      "tags": [
        "latin",
        "groove"
      ]
    },
    {
      "text": "lurching doom pulse under chirping micro-percussion",
      "tags": [
        "heavy",
        "bright"
      ]
    },
    {
      "text": "train-track rhythm slowly turns into swing",
      "tags": [
        "mechanical",
        "swing"
      ]
    },
    {
      "text": "4-on-the-floor implied by sidechain only",
      "tags": [
        "club",
        "minimal"
      ]
    },
    {
      "text": "hyperactive tambourine doing the lead melody's job",
      "tags": [
        "bright",
        "percussion"
      ]
    },
    {
      "text": "tiny rimshot maze with every exit delayed",
      "tags": [
        "staccato",
        "odd"
      ]
    }
  ],
  "tempoBehavior": [
    {
      "text": "tempo breathes by two BPM during each verse",
      "tags": [
        "human"
      ]
    },
    {
      "text": "chorus arrives slightly too fast then settles",
      "tags": [
        "rupture"
      ]
    },
    {
      "text": "ritardando fakeout before every hook",
      "tags": [
        "fakeout"
      ]
    },
    {
      "text": "constant tempo with perceived acceleration from denser subdivisions",
      "tags": [
        "minimal"
      ]
    },
    {
      "text": "slow intro becomes double-time without announcing it",
      "tags": [
        "fast"
      ]
    },
    {
      "text": "micro-rushes on the last beat of each phrase",
      "tags": [
        "human"
      ]
    },
    {
      "text": "bridge drops into half-speed while vocals keep urgency",
      "tags": [
        "slow"
      ]
    },
    {
      "text": "tempo map feels hand-cranked",
      "tags": [
        "mechanical"
      ]
    },
    {
      "text": "final chorus drifts slower instead of bigger",
      "tags": [
        "sad"
      ]
    },
    {
      "text": "beatless opening snaps into exact tempo after a spoken cue",
      "tags": [
        "vocal"
      ]
    },
    {
      "text": "BPM stays fixed while percussion sounds drunk",
      "tags": [
        "lofi"
      ]
    },
    {
      "text": "last hook accelerates like a cheap tape motor",
      "tags": [
        "lofi"
      ]
    },
    {
      "text": "middle eight becomes a false radio edit at a different tempo",
      "tags": [
        "field"
      ]
    },
    {
      "text": "gradual speed bloom hidden under stable bass",
      "tags": [
        "bass"
      ]
    },
    {
      "text": "every fourth bar lags like a scratched disc",
      "tags": [
        "glitch"
      ]
    },
    {
      "text": "sudden 3-second freeze then same tempo returns",
      "tags": [
        "glitch"
      ]
    },
    {
      "text": "verse in lazy swing, hook quantized hard",
      "tags": [
        "swing"
      ]
    },
    {
      "text": "tempo stutters only when the singer lies",
      "tags": [
        "lyric"
      ]
    },
    {
      "text": "drums rush while harmonic bed remains suspended",
      "tags": [
        "dream"
      ]
    },
    {
      "text": "ending slows into a mechanical wind-down",
      "tags": [
        "mechanical"
      ]
    }
  ],
  "percussionSource": [
    {
      "text": "coin taps, bottle caps, and clipped room knocks",
      "tags": [
        "foley",
        "bright"
      ]
    },
    {
      "text": "cardboard kick drum and plastic-bucket snares",
      "tags": [
        "lofi",
        "percussion"
      ]
    },
    {
      "text": "finger snaps through a cracked telephone mic",
      "tags": [
        "vocal",
        "lofi"
      ]
    },
    {
      "text": "tiny bell tree chopped like hi-hats",
      "tags": [
        "bright",
        "glitch"
      ]
    },
    {
      "text": "stomped floorboards with exaggerated sub transient",
      "tags": [
        "human",
        "bass"
      ]
    },
    {
      "text": "ceramic cup rims tuned into a drum rack",
      "tags": [
        "foley",
        "bright"
      ]
    },
    {
      "text": "muted frame drum and dry ankle bells",
      "tags": [
        "sacred",
        "percussion"
      ]
    },
    {
      "text": "toy drum kit crushed through tape saturation",
      "tags": [
        "childlike",
        "lofi"
      ]
    },
    {
      "text": "brushes on paper, amplified until they hiss",
      "tags": [
        "soft",
        "texture"
      ]
    },
    {
      "text": "tin-can snares with dub delay tails",
      "tags": [
        "dub",
        "lofi"
      ]
    },
    {
      "text": "metal locker doors used as toms",
      "tags": [
        "industrial",
        "heavy"
      ]
    },
    {
      "text": "MIDI conga pattern played by broken solenoids",
      "tags": [
        "mechanical",
        "latin"
      ]
    },
    {
      "text": "handclaps sampled from three different rooms",
      "tags": [
        "human",
        "field"
      ]
    },
    {
      "text": "subtle teeth clicks and tongue pops",
      "tags": [
        "vocal",
        "minimal"
      ]
    },
    {
      "text": "distant parade bass drum filtered through rain",
      "tags": [
        "field",
        "wet"
      ]
    },
    {
      "text": "shopping cart rattles gated into sixteenths",
      "tags": [
        "foley",
        "mechanical"
      ]
    },
    {
      "text": "glass bead shaker rolling in a bowl",
      "tags": [
        "bright",
        "foley"
      ]
    },
    {
      "text": "drum machine made of elevator buttons",
      "tags": [
        "mechanical",
        "synth"
      ]
    },
    {
      "text": "dry rimshots from a cheap keyboard kit",
      "tags": [
        "lofi",
        "staccato"
      ]
    },
    {
      "text": "tabla bols resampled into synthetic ticks",
      "tags": [
        "percussion",
        "glitch"
      ]
    },
    {
      "text": "snare built from paper tear plus gated reverb",
      "tags": [
        "foley",
        "retro"
      ]
    },
    {
      "text": "kick drum doubled by a closing car door",
      "tags": [
        "field",
        "bass"
      ]
    },
    {
      "text": "cowbell pattern softened with chorus",
      "tags": [
        "latin",
        "smooth"
      ]
    },
    {
      "text": "taiko hits reduced to thumbnail-sized thuds",
      "tags": [
        "percussion",
        "heavy"
      ]
    },
    {
      "text": "tambourine that sounds like keys in a pocket",
      "tags": [
        "bright",
        "foley"
      ]
    },
    {
      "text": "water-drop percussion with no obvious source",
      "tags": [
        "wet",
        "ambient"
      ]
    },
    {
      "text": "pencil percussion on a wooden desk",
      "tags": [
        "foley",
        "minimal"
      ]
    },
    {
      "text": "bitcrushed castanets",
      "tags": [
        "latin",
        "glitch"
      ]
    },
    {
      "text": "mechanical shutter clicks as snare ghosts",
      "tags": [
        "mechanical",
        "staccato"
      ]
    },
    {
      "text": "damped marching snare with missing flams",
      "tags": [
        "percussion",
        "dry"
      ]
    },
    {
      "text": "soft mallet drum samples reversed into hits",
      "tags": [
        "dream",
        "glitch"
      ]
    },
    {
      "text": "hissing aerosol can used as open hat",
      "tags": [
        "industrial",
        "texture"
      ]
    },
    {
      "text": "handbells abused as crash cymbals",
      "tags": [
        "sacred",
        "bright"
      ]
    },
    {
      "text": "flamenco palmas made intentionally uneven",
      "tags": [
        "latin",
        "human"
      ]
    },
    {
      "text": "rubber ball bounces sequenced as tom fills",
      "tags": [
        "playful",
        "foley"
      ]
    },
    {
      "text": "cassette button clicks for the entire groove",
      "tags": [
        "lofi",
        "mechanical"
      ]
    },
    {
      "text": "vinyl crackle shaped into percussion envelopes",
      "tags": [
        "retro",
        "texture"
      ]
    },
    {
      "text": "woodblock melody masquerading as drums",
      "tags": [
        "percussion",
        "melodic"
      ]
    },
    {
      "text": "distant fireworks trimmed into soft snares",
      "tags": [
        "field",
        "rupture"
      ]
    },
    {
      "text": "contact-mic zipper rhythm",
      "tags": [
        "foley",
        "staccato"
      ]
    },
    {
      "text": "drum fills made from chopped laughter",
      "tags": [
        "vocal",
        "weird"
      ]
    },
    {
      "text": "ping-pong ball rolls as background shaker",
      "tags": [
        "foley",
        "playful"
      ]
    },
    {
      "text": "granular rain splats as hi-hats",
      "tags": [
        "wet",
        "glitch"
      ]
    },
    {
      "text": "floor fan ticks quantized into a clave",
      "tags": [
        "mechanical",
        "latin"
      ]
    },
    {
      "text": "brass mouthpiece pops as kick accents",
      "tags": [
        "jazz",
        "vocal"
      ]
    },
    {
      "text": "door-latch percussion on the offbeats",
      "tags": [
        "foley",
        "staccato"
      ]
    },
    {
      "text": "panned scissors snips with no gore vibe",
      "tags": [
        "foley",
        "bright"
      ]
    },
    {
      "text": "tiny cymbals slowed into gong-like sighs",
      "tags": [
        "dream",
        "sacred"
      ]
    },
    {
      "text": "broken metronome click layered under trap hats",
      "tags": [
        "trap",
        "mechanical"
      ]
    },
    {
      "text": "palm-muted guitar knocks instead of snare",
      "tags": [
        "guitar",
        "dry"
      ]
    }
  ],
  "bassBehavior": [
    {
      "text": "sub-bass speaks in short questions",
      "tags": [
        "bass",
        "minimal"
      ]
    },
    {
      "text": "rubbery bassline slides late into every root",
      "tags": [
        "groove",
        "swing"
      ]
    },
    {
      "text": "one-note doom pedal with tiny melodic scars",
      "tags": [
        "heavy",
        "dark"
      ]
    },
    {
      "text": "fretless bass sighs under synthetic drums",
      "tags": [
        "smooth",
        "human"
      ]
    },
    {
      "text": "808s tuned like a sour choir",
      "tags": [
        "trap",
        "choral"
      ]
    },
    {
      "text": "bass disappears whenever the vocal becomes direct",
      "tags": [
        "vocal",
        "minimal"
      ]
    },
    {
      "text": "dub bass answers the snare with long afterimages",
      "tags": [
        "dub",
        "bass"
      ]
    },
    {
      "text": "round synth bass bouncing like wet rubber",
      "tags": [
        "synth",
        "playful"
      ]
    },
    {
      "text": "distorted bass doubles the lead melody one octave below",
      "tags": [
        "heavy",
        "melodic"
      ]
    },
    {
      "text": "bassline avoids the root until the final hook",
      "tags": [
        "jazz",
        "tension"
      ]
    },
    {
      "text": "tiny plucked bass with huge room shadow",
      "tags": [
        "minimal",
        "field"
      ]
    },
    {
      "text": "sub pulses sidechained to mouth noises",
      "tags": [
        "bass",
        "vocal"
      ]
    },
    {
      "text": "walking bass in the wrong emotional register",
      "tags": [
        "jazz",
        "weird"
      ]
    },
    {
      "text": "acid bassline reduced to three bent notes",
      "tags": [
        "acid",
        "minimal"
      ]
    },
    {
      "text": "bass swells like an organ pedal",
      "tags": [
        "sacred",
        "slow"
      ]
    },
    {
      "text": "syncopated bass stabs leave deliberate holes",
      "tags": [
        "club",
        "groove"
      ]
    },
    {
      "text": "bass morphs from upright thump to square wave",
      "tags": [
        "jazz",
        "synth"
      ]
    },
    {
      "text": "sub drops are implied by silence instead of impact",
      "tags": [
        "minimal",
        "club"
      ]
    },
    {
      "text": "bass sounds sampled from a detuned brass section",
      "tags": [
        "jazz",
        "weird"
      ]
    },
    {
      "text": "cheap keyboard bass with heroic confidence",
      "tags": [
        "lofi",
        "playful"
      ]
    },
    {
      "text": "bassline keeps changing accents but not notes",
      "tags": [
        "minimal",
        "odd"
      ]
    },
    {
      "text": "octave-jumping synth bass with nursery rhythm",
      "tags": [
        "synth",
        "childlike"
      ]
    },
    {
      "text": "muddy dub bass filtered like a neighbor's party",
      "tags": [
        "dub",
        "field"
      ]
    },
    {
      "text": "plucked cello bass snaps under club drums",
      "tags": [
        "strings",
        "club"
      ]
    },
    {
      "text": "gated bass thumps like a broken PA",
      "tags": [
        "lofi",
        "heavy"
      ]
    },
    {
      "text": "bass plays around the kick instead of with it",
      "tags": [
        "groove",
        "club"
      ]
    },
    {
      "text": "soft sine bass under sharp metallic percussion",
      "tags": [
        "bass",
        "bright"
      ]
    },
    {
      "text": "bass glissandos behave like sighing machinery",
      "tags": [
        "mechanical",
        "sad"
      ]
    },
    {
      "text": "bassline becomes the hook after the singer gives up",
      "tags": [
        "hook",
        "sad"
      ]
    },
    {
      "text": "detuned mono bass wobbles without becoming dubstep",
      "tags": [
        "bass",
        "weird"
      ]
    }
  ],
  "harmonicFlavor": [
    {
      "text": "major key harmony with one infected borrowed chord",
      "tags": [
        "bright",
        "tension"
      ]
    },
    {
      "text": "modal dorian loop with chrome-plated sadness",
      "tags": [
        "jazz",
        "sad"
      ]
    },
    {
      "text": "whole-tone shimmer over grounded bass",
      "tags": [
        "dream",
        "weird"
      ]
    },
    {
      "text": "minor ii-V fragments that never resolve",
      "tags": [
        "jazz",
        "tension"
      ]
    },
    {
      "text": "parallel fourths like cheap ancient software",
      "tags": [
        "ancient",
        "synth"
      ]
    },
    {
      "text": "gospel turnaround smeared through granular delay",
      "tags": [
        "gospel",
        "glitch"
      ]
    },
    {
      "text": "bittersweet sixth chords on toy keyboard",
      "tags": [
        "retro",
        "childlike"
      ]
    },
    {
      "text": "phrygian bass pressure under sugary topline",
      "tags": [
        "dark",
        "bright"
      ]
    },
    {
      "text": "quartal jazz chords played too stiffly",
      "tags": [
        "jazz",
        "mechanical"
      ]
    },
    {
      "text": "microtonal detune around otherwise simple triads",
      "tags": [
        "weird",
        "pop"
      ]
    },
    {
      "text": "pedal point harmony with changing emotional weather",
      "tags": [
        "minimal",
        "slow"
      ]
    },
    {
      "text": "Lydian lift collapsing into minor seconds",
      "tags": [
        "bright",
        "tension"
      ]
    },
    {
      "text": "barbershop close harmony against club drums",
      "tags": [
        "choral",
        "club"
      ]
    },
    {
      "text": "cluster chords hidden under cute bells",
      "tags": [
        "cute",
        "tension"
      ]
    },
    {
      "text": "one-chord vamp with orchestral side-notes",
      "tags": [
        "minimal",
        "strings"
      ]
    },
    {
      "text": "fake key change that only the backing vocals believe",
      "tags": [
        "vocal",
        "playful"
      ]
    },
    {
      "text": "modal folk drone under chrome synth pads",
      "tags": [
        "folk",
        "synth"
      ]
    },
    {
      "text": "suspended chords refusing emotional closure",
      "tags": [
        "dream",
        "sad"
      ]
    },
    {
      "text": "noir minor-major sevenths on plastic piano",
      "tags": [
        "dark",
        "retro"
      ]
    },
    {
      "text": "harmonium drones with glittering wrong notes",
      "tags": [
        "sacred",
        "bright"
      ]
    },
    {
      "text": "chromatic bass walk under static vocal melody",
      "tags": [
        "jazz",
        "vocal"
      ]
    },
    {
      "text": "sunny chord loop with sinister inversions",
      "tags": [
        "bright",
        "dark"
      ]
    },
    {
      "text": "atonal interjections inside a catchy pop loop",
      "tags": [
        "pop",
        "weird"
      ]
    },
    {
      "text": "open fifths that keep getting reharmonized",
      "tags": [
        "ancient",
        "tension"
      ]
    },
    {
      "text": "romantic bolero chords through a broken sampler",
      "tags": [
        "latin",
        "lofi"
      ]
    },
    {
      "text": "diminished passing chords treated as hooks",
      "tags": [
        "jazz",
        "hook"
      ]
    },
    {
      "text": "harmony moves only when the percussion drops out",
      "tags": [
        "minimal",
        "arrangement"
      ]
    },
    {
      "text": "three-chord loop with one bar of impossible luxury",
      "tags": [
        "pop",
        "smooth"
      ]
    },
    {
      "text": "Aeolian melody over stubborn major bass",
      "tags": [
        "sad",
        "bright"
      ]
    },
    {
      "text": "choir-pad chords split into left and right emotional halves",
      "tags": [
        "choral",
        "weird"
      ]
    }
  ],
  "melodicObject": [
    {
      "text": "two-note whistle hook with unstable pitch",
      "tags": [
        "hook",
        "human"
      ]
    },
    {
      "text": "kalimba ostinato that answers the snare",
      "tags": [
        "percussion",
        "bright"
      ]
    },
    {
      "text": "bent synth flute playing almost-speech",
      "tags": [
        "synth",
        "vocal"
      ]
    },
    {
      "text": "prepared piano motif made of clipped harmonics",
      "tags": [
        "piano",
        "staccato"
      ]
    },
    {
      "text": "accordion line that keeps smiling through dread",
      "tags": [
        "folk",
        "dark"
      ]
    },
    {
      "text": "tiny choir sample used like a lead synth",
      "tags": [
        "choral",
        "synth"
      ]
    },
    {
      "text": "marimba figure with one note always late",
      "tags": [
        "percussion",
        "groove"
      ]
    },
    {
      "text": "detuned music-box riff in a grown-up key",
      "tags": [
        "childlike",
        "sad"
      ]
    },
    {
      "text": "muted trumpet lick chopped into syllables",
      "tags": [
        "jazz",
        "glitch"
      ]
    },
    {
      "text": "vocal hum becoming the lead instrument",
      "tags": [
        "vocal",
        "minimal"
      ]
    },
    {
      "text": "glissando zither sparks between phrases",
      "tags": [
        "folk",
        "bright"
      ]
    },
    {
      "text": "toy organ melody with fake religious gravity",
      "tags": [
        "sacred",
        "lofi"
      ]
    },
    {
      "text": "guitar harmonic droplets panned like insects",
      "tags": [
        "guitar",
        "texture"
      ]
    },
    {
      "text": "siren-like portamento hook kept gentle",
      "tags": [
        "dark",
        "soft"
      ]
    },
    {
      "text": "steel drum fragment reversed into a question",
      "tags": [
        "tropical",
        "glitch"
      ]
    },
    {
      "text": "saxophone stab looped until it becomes percussion",
      "tags": [
        "jazz",
        "percussion"
      ]
    },
    {
      "text": "choir vowels making a staircase melody",
      "tags": [
        "choral",
        "sacred"
      ]
    },
    {
      "text": "cheap ROMpler pan flute doing avant-garde work",
      "tags": [
        "retro",
        "weird"
      ]
    },
    {
      "text": "plucked strings playing a melody too small for the beat",
      "tags": [
        "strings",
        "minimal"
      ]
    },
    {
      "text": "single celeste phrase repeated with different scars",
      "tags": [
        "bright",
        "dream"
      ]
    },
    {
      "text": "synth lead with vowel-filter gossip",
      "tags": [
        "synth",
        "vocal"
      ]
    },
    {
      "text": "theremin-adjacent line that never becomes spooky",
      "tags": [
        "weird",
        "soft"
      ]
    },
    {
      "text": "harmonica lick drowned in sidechain",
      "tags": [
        "folk",
        "club"
      ]
    },
    {
      "text": "clarinet riff edited like a vocal chop",
      "tags": [
        "jazz",
        "glitch"
      ]
    },
    {
      "text": "pitched doorbell motif used as main hook",
      "tags": [
        "foley",
        "hook"
      ]
    },
    {
      "text": "koto-like pluck through a bitcrusher",
      "tags": [
        "folk",
        "glitch"
      ]
    },
    {
      "text": "high synth arpeggio missing every obvious note",
      "tags": [
        "synth",
        "odd"
      ]
    },
    {
      "text": "bassoon counter-melody in a club pocket",
      "tags": [
        "orchestral",
        "club"
      ]
    },
    {
      "text": "calliope riff with melancholy vibrato",
      "tags": [
        "retro",
        "sad"
      ]
    },
    {
      "text": "wordless crowd chant reduced to vowel shards",
      "tags": [
        "vocal",
        "field"
      ]
    }
  ],
  "vocalTreatment": [
    {
      "text": "dry close-mic whisper with huge distant doubles",
      "tags": [
        "vocal",
        "intimate"
      ]
    },
    {
      "text": "formant-shifted chorus that sounds like one person wearing masks",
      "tags": [
        "vocal",
        "weird"
      ]
    },
    {
      "text": "call-and-response between clean lead and degraded tape ghost",
      "tags": [
        "lofi",
        "vocal"
      ]
    },
    {
      "text": "pitched-down ad-libs acting as bass percussion",
      "tags": [
        "bass",
        "vocal"
      ]
    },
    {
      "text": "choir stack sidechained to kick drum",
      "tags": [
        "choral",
        "club"
      ]
    },
    {
      "text": "telephone-band verses exploding into full-spectrum hook",
      "tags": [
        "lofi",
        "pop"
      ]
    },
    {
      "text": "granular vocal dust around every sustained note",
      "tags": [
        "glitch",
        "dream"
      ]
    },
    {
      "text": "spoken radio IDs interrupting sung lines",
      "tags": [
        "field",
        "vocal"
      ]
    },
    {
      "text": "hocketed syllables bouncing left-right",
      "tags": [
        "vocal",
        "staccato"
      ]
    },
    {
      "text": "autotune used gently but obviously unstable",
      "tags": [
        "pop",
        "weird"
      ]
    },
    {
      "text": "group chant buried like a memory",
      "tags": [
        "chant",
        "sad"
      ]
    },
    {
      "text": "breathy falsetto doubled by toy synth",
      "tags": [
        "soft",
        "synth"
      ]
    },
    {
      "text": "deadpan spoken verses with melodramatic backing vocals",
      "tags": [
        "vocal",
        "playful"
      ]
    },
    {
      "text": "vocoder harmony doing emotional translation",
      "tags": [
        "synth",
        "vocal"
      ]
    },
    {
      "text": "mouth percussion woven under the lead",
      "tags": [
        "percussion",
        "vocal"
      ]
    },
    {
      "text": "sampled crowd vocals cut into hook syllables",
      "tags": [
        "field",
        "hook"
      ]
    },
    {
      "text": "single-take vocal with visible room noise",
      "tags": [
        "human",
        "lofi"
      ]
    },
    {
      "text": "choir pad made from one chopped breath",
      "tags": [
        "choral",
        "minimal"
      ]
    },
    {
      "text": "nasal punk chant softened by lush reverb",
      "tags": [
        "punk",
        "dream"
      ]
    },
    {
      "text": "robotic harmonizer that misreads tenderness",
      "tags": [
        "mechanical",
        "tender"
      ]
    },
    {
      "text": "overlapping narrators finishing each other's lines",
      "tags": [
        "vocal",
        "lyric"
      ]
    },
    {
      "text": "lead vocal ducks behind percussion on key words",
      "tags": [
        "arrangement",
        "vocal"
      ]
    },
    {
      "text": "melismatic hook interrupted by glitches",
      "tags": [
        "gospel",
        "glitch"
      ]
    },
    {
      "text": "whispered hook louder than the belted verse",
      "tags": [
        "intimate",
        "rupture"
      ]
    },
    {
      "text": "pitched vocal chops behaving like steel drums",
      "tags": [
        "tropical",
        "vocal"
      ]
    },
    {
      "text": "choirboys through a cheap sampler",
      "tags": [
        "choral",
        "lofi"
      ]
    },
    {
      "text": "dry mono vocal surrounded by stereo debris",
      "tags": [
        "vocal",
        "texture"
      ]
    },
    {
      "text": "sung lead shadowed by spoken translation fragments",
      "tags": [
        "vocal",
        "lyric"
      ]
    },
    {
      "text": "vocal harmonies detune wider each chorus",
      "tags": [
        "vocal",
        "weird"
      ]
    },
    {
      "text": "yelled gang vocals mixed politely low",
      "tags": [
        "punk",
        "soft"
      ]
    }
  ],
  "vocalPersona": [
    {
      "text": "a calm announcer slowly becoming emotionally involved",
      "tags": [
        "vocal",
        "narrative"
      ]
    },
    {
      "text": "a choir pretending to be a drum machine",
      "tags": [
        "choral",
        "mechanical"
      ]
    },
    {
      "text": "a tired romantic singing with procedural accuracy",
      "tags": [
        "sad",
        "romantic"
      ]
    },
    {
      "text": "a playful liar whose rhythm gives them away",
      "tags": [
        "playful",
        "lyric"
      ]
    },
    {
      "text": "a ceremony leader trying not to laugh",
      "tags": [
        "sacred",
        "human"
      ]
    },
    {
      "text": "a customer-service voice with private heartbreak",
      "tags": [
        "smooth",
        "sad"
      ]
    },
    {
      "text": "a childlike chorus with adult harmonic instincts",
      "tags": [
        "childlike",
        "jazz"
      ]
    },
    {
      "text": "a club vocalist treating instructions like prophecy",
      "tags": [
        "club",
        "sacred"
      ]
    },
    {
      "text": "a gossiping duet that keeps switching emotional sides",
      "tags": [
        "vocal",
        "weird"
      ]
    },
    {
      "text": "a deadpan narrator overreacting only in ad-libs",
      "tags": [
        "vocal",
        "playful"
      ]
    },
    {
      "text": "a tender villain who never raises their voice",
      "tags": [
        "dark",
        "soft"
      ]
    },
    {
      "text": "a small crowd trying to remember a ritual hook",
      "tags": [
        "chant",
        "field"
      ]
    },
    {
      "text": "a singer imitating an instrument imitating a singer",
      "tags": [
        "weird",
        "vocal"
      ]
    },
    {
      "text": "a late-night host trapped inside the chorus",
      "tags": [
        "field",
        "hook"
      ]
    },
    {
      "text": "a choir of almost-identical selves",
      "tags": [
        "choral",
        "dream"
      ]
    },
    {
      "text": "a dancer giving technical notes mid-song",
      "tags": [
        "club",
        "spoken"
      ]
    },
    {
      "text": "a lonely machine learning slang from the beat",
      "tags": [
        "mechanical",
        "lyric"
      ]
    },
    {
      "text": "a festival caller with no festival attached",
      "tags": [
        "chant",
        "weird"
      ]
    },
    {
      "text": "a narrator whose confidence is entirely rhythmic",
      "tags": [
        "vocal",
        "groove"
      ]
    },
    {
      "text": "a sweetheart voice singing harsh little facts",
      "tags": [
        "tender",
        "dark"
      ]
    }
  ],
  "arrangementRupture": [
    {
      "text": "hook arrives as a small percussion change, not a bigger chorus",
      "tags": [
        "minimal",
        "hook"
      ]
    },
    {
      "text": "full track cuts to one mouth click and returns",
      "tags": [
        "rupture",
        "vocal"
      ]
    },
    {
      "text": "verse two swaps the lead instrument with the bass",
      "tags": [
        "arrangement",
        "bass"
      ]
    },
    {
      "text": "bridge becomes a fake commercial jingle for six seconds",
      "tags": [
        "retro",
        "rupture"
      ]
    },
    {
      "text": "chorus removes the drums but increases urgency",
      "tags": [
        "minimal",
        "vocal"
      ]
    },
    {
      "text": "one bar of orchestral luxury appears and vanishes",
      "tags": [
        "strings",
        "rupture"
      ]
    },
    {
      "text": "final hook is whispered over the loudest beat",
      "tags": [
        "vocal",
        "heavy"
      ]
    },
    {
      "text": "intro sample returns later as a bassline",
      "tags": [
        "arrangement",
        "bass"
      ]
    },
    {
      "text": "pre-chorus gets interrupted by a wrong-but-catchy motif",
      "tags": [
        "hook",
        "weird"
      ]
    },
    {
      "text": "beat drops into field recording instead of impact",
      "tags": [
        "field",
        "fakeout"
      ]
    },
    {
      "text": "song pretends to end halfway then restarts smaller",
      "tags": [
        "fakeout",
        "minimal"
      ]
    },
    {
      "text": "climax is a harmony change with no volume increase",
      "tags": [
        "harmonic",
        "minimal"
      ]
    },
    {
      "text": "every hook loses one instrument and gains one voice",
      "tags": [
        "vocal",
        "arrangement"
      ]
    },
    {
      "text": "drum fill triggers a sudden key-color change",
      "tags": [
        "percussion",
        "harmonic"
      ]
    },
    {
      "text": "spoken aside opens a secret second groove",
      "tags": [
        "spoken",
        "groove"
      ]
    },
    {
      "text": "second chorus replaced by group humming",
      "tags": [
        "choral",
        "rupture"
      ]
    },
    {
      "text": "all bright elements vanish for eight cold beats",
      "tags": [
        "dark",
        "rupture"
      ]
    },
    {
      "text": "breakdown turns percussion into melody",
      "tags": [
        "percussion",
        "melodic"
      ]
    },
    {
      "text": "drop is delayed until after the lyric resolves",
      "tags": [
        "lyric",
        "club"
      ]
    },
    {
      "text": "final phrase fractures into call-and-response debris",
      "tags": [
        "vocal",
        "glitch"
      ]
    },
    {
      "text": "middle section changes room size instead of instrumentation",
      "tags": [
        "mix",
        "field"
      ]
    },
    {
      "text": "bass solo lasts two bars and sounds embarrassed",
      "tags": [
        "bass",
        "playful"
      ]
    },
    {
      "text": "last chorus reharmonized like the singer learned something",
      "tags": [
        "harmonic",
        "narrative"
      ]
    },
    {
      "text": "sudden unison chant flattens the arrangement",
      "tags": [
        "chant",
        "minimal"
      ]
    },
    {
      "text": "lead drops out and backing vocals carry the plot",
      "tags": [
        "vocal",
        "lyric"
      ]
    }
  ],
  "transitionBehavior": [
    {
      "text": "reverse cymbal replaced by reversed breath",
      "tags": [
        "vocal",
        "glitch"
      ]
    },
    {
      "text": "hard cut masked by tape button click",
      "tags": [
        "lofi",
        "mechanical"
      ]
    },
    {
      "text": "filter sweep stops one beat too early",
      "tags": [
        "club",
        "fakeout"
      ]
    },
    {
      "text": "room tone changes announce new section",
      "tags": [
        "field",
        "mix"
      ]
    },
    {
      "text": "snare fill becomes a spoken count-off",
      "tags": [
        "percussion",
        "spoken"
      ]
    },
    {
      "text": "transition is a tiny wrong chord",
      "tags": [
        "harmonic",
        "minimal"
      ]
    },
    {
      "text": "beat evaporates through granular tail",
      "tags": [
        "glitch",
        "dream"
      ]
    },
    {
      "text": "door slam edits the song into the hook",
      "tags": [
        "foley",
        "rupture"
      ]
    },
    {
      "text": "melody folds into percussion through stutters",
      "tags": [
        "melodic",
        "percussion"
      ]
    },
    {
      "text": "sub drop replaced by sudden clean silence",
      "tags": [
        "bass",
        "minimal"
      ]
    },
    {
      "text": "phrase turns around on a laugh sample",
      "tags": [
        "vocal",
        "playful"
      ]
    },
    {
      "text": "tape wow pulls the whole track sideways",
      "tags": [
        "lofi",
        "weird"
      ]
    },
    {
      "text": "transition uses crowd inhale instead of riser",
      "tags": [
        "field",
        "vocal"
      ]
    },
    {
      "text": "one bar switches to mono before opening wide",
      "tags": [
        "mix",
        "pop"
      ]
    },
    {
      "text": "tiny bell cue marks emotional pivots",
      "tags": [
        "bright",
        "hook"
      ]
    },
    {
      "text": "vinyl stop used gently, not dramatically",
      "tags": [
        "retro",
        "soft"
      ]
    },
    {
      "text": "kick drum mutes while hats keep sprinting",
      "tags": [
        "club",
        "fast"
      ]
    },
    {
      "text": "fake radio scan finds the next section",
      "tags": [
        "field",
        "retro"
      ]
    },
    {
      "text": "harmony pivots through an ugly passing note",
      "tags": [
        "harmonic",
        "tension"
      ]
    },
    {
      "text": "transition sounds like a machine politely failing",
      "tags": [
        "mechanical",
        "weird"
      ]
    }
  ],
  "mixProductionTrick": [
    {
      "text": "sidechain pumps only the reverb tail",
      "tags": [
        "club",
        "mix"
      ]
    },
    {
      "text": "lead vocal dry, everything else underwater",
      "tags": [
        "vocal",
        "wet"
      ]
    },
    {
      "text": "mono drums with absurdly wide whispers",
      "tags": [
        "mix",
        "vocal"
      ]
    },
    {
      "text": "bitcrush appears only on emotionally important words",
      "tags": [
        "glitch",
        "lyric"
      ]
    },
    {
      "text": "cassette saturation on bright percussion",
      "tags": [
        "lofi",
        "bright"
      ]
    },
    {
      "text": "subtle wow/flutter on the harmonic bed",
      "tags": [
        "lofi",
        "dream"
      ]
    },
    {
      "text": "dub delay throws that answer like another singer",
      "tags": [
        "dub",
        "vocal"
      ]
    },
    {
      "text": "room reverb changes as if the song moves locations",
      "tags": [
        "field",
        "mix"
      ]
    },
    {
      "text": "compression makes the tiny sounds feel enormous",
      "tags": [
        "mix",
        "foley"
      ]
    },
    {
      "text": "noise gate chops the choir into rhythm",
      "tags": [
        "choral",
        "percussion"
      ]
    },
    {
      "text": "hard-panned micro-hooks that trade ears",
      "tags": [
        "hook",
        "mix"
      ]
    },
    {
      "text": "grain delay smears only the last syllable of each line",
      "tags": [
        "glitch",
        "vocal"
      ]
    },
    {
      "text": "tape hiss blooms during silences",
      "tags": [
        "lofi",
        "texture"
      ]
    },
    {
      "text": "kick transient softened but bass made violent",
      "tags": [
        "bass",
        "club"
      ]
    },
    {
      "text": "cheap chorus pedal on expensive chords",
      "tags": [
        "retro",
        "smooth"
      ]
    },
    {
      "text": "high frequencies duck when the singer gets honest",
      "tags": [
        "lyric",
        "mix"
      ]
    },
    {
      "text": "reverb predelay becomes a rhythmic element",
      "tags": [
        "mix",
        "rhythm"
      ]
    },
    {
      "text": "distortion tucked under clean sweetness",
      "tags": [
        "dark",
        "bright"
      ]
    },
    {
      "text": "vinyl crackle keyed to chord changes",
      "tags": [
        "retro",
        "harmonic"
      ]
    },
    {
      "text": "fake surround movement using simple pan automation",
      "tags": [
        "mix",
        "movement"
      ]
    },
    {
      "text": "dry percussion in front of distant pads",
      "tags": [
        "percussion",
        "dream"
      ]
    },
    {
      "text": "low-pass filter opens like a curtain, then snaps shut",
      "tags": [
        "club",
        "fakeout"
      ]
    },
    {
      "text": "chorus stacked with one deliberately sour double",
      "tags": [
        "vocal",
        "tension"
      ]
    },
    {
      "text": "room impulse sounds like a tiled hallway",
      "tags": [
        "field",
        "mix"
      ]
    },
    {
      "text": "vocoder hidden beneath natural lead",
      "tags": [
        "synth",
        "vocal"
      ]
    },
    {
      "text": "sample-rate reduction on decorative fills",
      "tags": [
        "glitch",
        "retro"
      ]
    },
    {
      "text": "snare reverb cut off by mouth noise",
      "tags": [
        "vocal",
        "percussion"
      ]
    },
    {
      "text": "automated tremolo makes pads shiver in tempo",
      "tags": [
        "synth",
        "rhythm"
      ]
    },
    {
      "text": "bass widened only for one forbidden note",
      "tags": [
        "bass",
        "weird"
      ]
    },
    {
      "text": "mix gets narrower as arrangement gets stranger",
      "tags": [
        "mix",
        "weird"
      ]
    }
  ],
  "textureFoleySource": [
    {
      "text": "ticket-machine chirps",
      "tags": [
        "mechanical",
        "bright"
      ]
    },
    {
      "text": "rain on thin plastic",
      "tags": [
        "wet",
        "field"
      ]
    },
    {
      "text": "distant hallway PA bleed",
      "tags": [
        "field",
        "lofi"
      ]
    },
    {
      "text": "cheap toy speaker fizz",
      "tags": [
        "childlike",
        "lofi"
      ]
    },
    {
      "text": "contact-mic zipper grains",
      "tags": [
        "foley",
        "staccato"
      ]
    },
    {
      "text": "bicycle spokes plucked like harp strings",
      "tags": [
        "foley",
        "bright"
      ]
    },
    {
      "text": "cassette shell creaks",
      "tags": [
        "lofi",
        "mechanical"
      ]
    },
    {
      "text": "elevator motor hum tuned to the key",
      "tags": [
        "mechanical",
        "bass"
      ]
    },
    {
      "text": "glass beads rolling in a bowl",
      "tags": [
        "foley",
        "bright"
      ]
    },
    {
      "text": "wet sneaker squeaks",
      "tags": [
        "foley",
        "playful"
      ]
    },
    {
      "text": "CRT whine softened into a pad",
      "tags": [
        "retro",
        "synth"
      ]
    },
    {
      "text": "wind through a cracked window",
      "tags": [
        "field",
        "sad"
      ]
    },
    {
      "text": "fluorescent light buzz sidechained gently",
      "tags": [
        "industrial",
        "texture"
      ]
    },
    {
      "text": "pencil scratches as rhythmic garnish",
      "tags": [
        "foley",
        "minimal"
      ]
    },
    {
      "text": "walkie-talkie squelch as section marker",
      "tags": [
        "field",
        "retro"
      ]
    },
    {
      "text": "tiny servo whirs",
      "tags": [
        "mechanical",
        "cute"
      ]
    },
    {
      "text": "accordion key clacks",
      "tags": [
        "folk",
        "percussion"
      ]
    },
    {
      "text": "mouth breaths stacked like soft cymbals",
      "tags": [
        "vocal",
        "soft"
      ]
    },
    {
      "text": "train brake squeal repitched into harmony",
      "tags": [
        "field",
        "harmonic"
      ]
    },
    {
      "text": "old keyboard demo-song ghosts",
      "tags": [
        "retro",
        "synth"
      ]
    },
    {
      "text": "coins sorted on a table",
      "tags": [
        "foley",
        "bright"
      ]
    },
    {
      "text": "paper bag crinkle percussion",
      "tags": [
        "foley",
        "dry"
      ]
    },
    {
      "text": "small crowd murmurs cut into vowels",
      "tags": [
        "field",
        "vocal"
      ]
    },
    {
      "text": "static bursts shaped like confetti",
      "tags": [
        "glitch",
        "bright"
      ]
    },
    {
      "text": "cheap plastic flute overtones",
      "tags": [
        "childlike",
        "bright"
      ]
    },
    {
      "text": "floor fan wobble",
      "tags": [
        "mechanical",
        "lofi"
      ]
    },
    {
      "text": "underwater room tone",
      "tags": [
        "wet",
        "dream"
      ]
    },
    {
      "text": "hard-drive chatter as hi-hat ghost",
      "tags": [
        "mechanical",
        "glitch"
      ]
    },
    {
      "text": "velcro rip as transition percussion",
      "tags": [
        "foley",
        "staccato"
      ]
    },
    {
      "text": "distant sports whistle used tenderly",
      "tags": [
        "field",
        "bright"
      ]
    },
    {
      "text": "old answering-machine beep",
      "tags": [
        "retro",
        "vocal"
      ]
    },
    {
      "text": "rain gutter drips pitched into scale",
      "tags": [
        "wet",
        "melodic"
      ]
    },
    {
      "text": "soda can tab clicks",
      "tags": [
        "foley",
        "bright"
      ]
    },
    {
      "text": "tiny arcade button taps",
      "tags": [
        "retro",
        "playful"
      ]
    },
    {
      "text": "radio scan ghosts",
      "tags": [
        "field",
        "retro"
      ]
    },
    {
      "text": "plastic jewelry rattles",
      "tags": [
        "foley",
        "cute"
      ]
    },
    {
      "text": "wooden chair creaks tuned down",
      "tags": [
        "foley",
        "bass"
      ]
    },
    {
      "text": "distant fireworks as soft noise blooms",
      "tags": [
        "field",
        "rupture"
      ]
    },
    {
      "text": "mic handling noise left in intentionally",
      "tags": [
        "lofi",
        "human"
      ]
    },
    {
      "text": "choir page turns",
      "tags": [
        "choral",
        "foley"
      ]
    },
    {
      "text": "air conditioner drone in the tonic",
      "tags": [
        "field",
        "drone"
      ]
    },
    {
      "text": "tin roof rain turned granular",
      "tags": [
        "wet",
        "glitch"
      ]
    },
    {
      "text": "toy laser zaps made melancholy",
      "tags": [
        "childlike",
        "sad"
      ]
    },
    {
      "text": "clattering dishes behind the beat",
      "tags": [
        "foley",
        "human"
      ]
    },
    {
      "text": "digital camera focus chirps",
      "tags": [
        "retro",
        "mechanical"
      ]
    },
    {
      "text": "umbrella opening as reverse hit",
      "tags": [
        "foley",
        "transition"
      ]
    },
    {
      "text": "vinyl runout groove as intro bed",
      "tags": [
        "retro",
        "lofi"
      ]
    },
    {
      "text": "bubble wrap pops used sparingly",
      "tags": [
        "foley",
        "playful"
      ]
    },
    {
      "text": "pocket change shimmer under the chorus",
      "tags": [
        "foley",
        "bright"
      ]
    },
    {
      "text": "faraway dog bark repitched into a chord",
      "tags": [
        "field",
        "weird"
      ]
    },
    {
      "text": "handheld fan Doppler",
      "tags": [
        "mechanical",
        "movement"
      ]
    },
    {
      "text": "fingernails on glass as delicate hats",
      "tags": [
        "foley",
        "staccato"
      ]
    },
    {
      "text": "public-domain choir sample dust",
      "tags": [
        "choral",
        "retro"
      ]
    },
    {
      "text": "piano bench squeak before emotional lines",
      "tags": [
        "piano",
        "human"
      ]
    },
    {
      "text": "tape leader silence",
      "tags": [
        "lofi",
        "minimal"
      ]
    },
    {
      "text": "train announcement vowels with no words",
      "tags": [
        "field",
        "vocal"
      ]
    },
    {
      "text": "soft plastic crunches",
      "tags": [
        "foley",
        "dry"
      ]
    },
    {
      "text": "alarm clock ticks swung by hand",
      "tags": [
        "mechanical",
        "swing"
      ]
    },
    {
      "text": "shortwave fizz as harmonic halo",
      "tags": [
        "field",
        "retro"
      ]
    },
    {
      "text": "metal spoon tremolo",
      "tags": [
        "foley",
        "bright"
      ]
    }
  ],
  "hookMechanism": [
    {
      "text": "hook is a rhythm, not a melody",
      "tags": [
        "rhythm",
        "minimal"
      ]
    },
    {
      "text": "one wrong word repeats with changing meaning",
      "tags": [
        "lyric",
        "hook"
      ]
    },
    {
      "text": "bassline becomes singable before the vocal does",
      "tags": [
        "bass",
        "hook"
      ]
    },
    {
      "text": "chorus hook is a group inhale plus two notes",
      "tags": [
        "vocal",
        "minimal"
      ]
    },
    {
      "text": "melody hook appears first as background debris",
      "tags": [
        "melodic",
        "arrangement"
      ]
    },
    {
      "text": "call sign repeats in different emotional costumes",
      "tags": [
        "vocal",
        "lyric"
      ]
    },
    {
      "text": "hook arrives as a missing beat everyone anticipates",
      "tags": [
        "rhythm",
        "club"
      ]
    },
    {
      "text": "tiny bell motif tags every important line",
      "tags": [
        "bright",
        "hook"
      ]
    },
    {
      "text": "refrain shortens each time until only consonants remain",
      "tags": [
        "vocal",
        "glitch"
      ]
    },
    {
      "text": "anti-chorus hook: everything stops for the title phrase",
      "tags": [
        "minimal",
        "lyric"
      ]
    },
    {
      "text": "catchy percussion fill answers the singer",
      "tags": [
        "percussion",
        "vocal"
      ]
    },
    {
      "text": "hook is a harmony change under a static topline",
      "tags": [
        "harmonic",
        "vocal"
      ]
    },
    {
      "text": "vocal chop says almost a word",
      "tags": [
        "vocal",
        "glitch"
      ]
    },
    {
      "text": "chorus pivots on a stupidly satisfying chord stab",
      "tags": [
        "harmonic",
        "pop"
      ]
    },
    {
      "text": "audience chant is introduced before the lead",
      "tags": [
        "field",
        "chant"
      ]
    },
    {
      "text": "one sample becomes funnier and sadder with repetition",
      "tags": [
        "lofi",
        "sad"
      ]
    },
    {
      "text": "hook uses a melodic question with no answer",
      "tags": [
        "melodic",
        "tension"
      ]
    },
    {
      "text": "title phrase appears only as backing vocal",
      "tags": [
        "vocal",
        "lyric"
      ]
    },
    {
      "text": "main hook is a production move",
      "tags": [
        "mix",
        "weird"
      ]
    },
    {
      "text": "chorus repeats a technical instruction as emotion",
      "tags": [
        "lyric",
        "playful"
      ]
    }
  ],
  "lyricGrammar": [
    {
      "text": "short command phrases interrupted by accidental confessions",
      "tags": [
        "lyric",
        "direct"
      ]
    },
    {
      "text": "inventory-list verses that become intimate by accumulation",
      "tags": [
        "lyric",
        "minimal"
      ]
    },
    {
      "text": "chorus repeats one line with changing punctuation",
      "tags": [
        "lyric",
        "hook"
      ]
    },
    {
      "text": "half of each line sounds like stage direction",
      "tags": [
        "lyric",
        "meta"
      ]
    },
    {
      "text": "call-and-response where the response misunderstands",
      "tags": [
        "vocal",
        "playful"
      ]
    },
    {
      "text": "plainspoken objects used as emotional witnesses",
      "tags": [
        "lyric",
        "concrete"
      ]
    },
    {
      "text": "questions answered by percussion instead of words",
      "tags": [
        "rhythm",
        "lyric"
      ]
    },
    {
      "text": "first-person plural that keeps cracking into singular",
      "tags": [
        "lyric",
        "social"
      ]
    },
    {
      "text": "instructions for a dance that reveal a breakup",
      "tags": [
        "club",
        "sad"
      ]
    },
    {
      "text": "consumer-manual syntax used tenderly",
      "tags": [
        "lyric",
        "weird"
      ]
    },
    {
      "text": "nursery-rhyme repetition with adult stakes",
      "tags": [
        "childlike",
        "dark"
      ]
    },
    {
      "text": "radio-announcer fragments bleeding into confession",
      "tags": [
        "field",
        "vocal"
      ]
    },
    {
      "text": "vowels stretched on lies, consonants clipped on truth",
      "tags": [
        "vocal",
        "lyric"
      ]
    },
    {
      "text": "ritual phrases that never name the ritual",
      "tags": [
        "sacred",
        "lyric"
      ]
    },
    {
      "text": "over-specific verbs, under-specific nouns",
      "tags": [
        "lyric",
        "weird"
      ]
    },
    {
      "text": "two narrators disagreeing inside one melody",
      "tags": [
        "vocal",
        "narrative"
      ]
    },
    {
      "text": "chorus as a warning label no one follows",
      "tags": [
        "lyric",
        "playful"
      ]
    },
    {
      "text": "verses behave like overheard instructions",
      "tags": [
        "field",
        "lyric"
      ]
    },
    {
      "text": "line endings rhyme with sounds, not words",
      "tags": [
        "vocal",
        "weird"
      ]
    },
    {
      "text": "tiny bureaucratic phrases made romantic",
      "tags": [
        "romantic",
        "lyric"
      ]
    },
    {
      "text": "simple verbs repeated until they become uncanny",
      "tags": [
        "minimal",
        "dark"
      ]
    },
    {
      "text": "ad-libs reveal more plot than the lead lyric",
      "tags": [
        "vocal",
        "narrative"
      ]
    },
    {
      "text": "chorus refuses metaphor and becomes stronger",
      "tags": [
        "lyric",
        "direct"
      ]
    },
    {
      "text": "bridge is a list of things not to say",
      "tags": [
        "lyric",
        "sad"
      ]
    },
    {
      "text": "hook lands on a mundane noun with sacred weight",
      "tags": [
        "sacred",
        "concrete"
      ]
    }
  ],
  "socialFunction": [
    {
      "text": "sounds like a song used to restart a room after awkward silence",
      "tags": [
        "social",
        "human"
      ]
    },
    {
      "text": "works as a private dance instruction disguised as confession",
      "tags": [
        "club",
        "lyric"
      ]
    },
    {
      "text": "feels like a communal apology with no clear offender",
      "tags": [
        "social",
        "sad"
      ]
    },
    {
      "text": "built for walking somewhere you are not ready to arrive",
      "tags": [
        "movement",
        "sad"
      ]
    },
    {
      "text": "sounds like a tiny anthem for temporary strangers",
      "tags": [
        "social",
        "chant"
      ]
    },
    {
      "text": "could be sung while assembling something fragile",
      "tags": [
        "human",
        "minimal"
      ]
    },
    {
      "text": "a radio bumper that accidentally became sacred",
      "tags": [
        "field",
        "sacred"
      ]
    },
    {
      "text": "a club tool for people who do not want to look excited",
      "tags": [
        "club",
        "dark"
      ]
    },
    {
      "text": "a lullaby for staying awake on purpose",
      "tags": [
        "tender",
        "night"
      ]
    },
    {
      "text": "a work song for doing emotional maintenance",
      "tags": [
        "human",
        "lyric"
      ]
    },
    {
      "text": "a flirtation protocol with faulty steps",
      "tags": [
        "romantic",
        "playful"
      ]
    },
    {
      "text": "a chant for a crowd too shy to shout",
      "tags": [
        "chant",
        "soft"
      ]
    },
    {
      "text": "a theme song for fixing a machine you hate",
      "tags": [
        "mechanical",
        "human"
      ]
    },
    {
      "text": "a goodbye song that keeps leaving its bag behind",
      "tags": [
        "sad",
        "playful"
      ]
    },
    {
      "text": "a rehearsal loop for feeling brave in public",
      "tags": [
        "social",
        "bright"
      ]
    },
    {
      "text": "a background song that slowly demands foreground attention",
      "tags": [
        "ambient",
        "hook"
      ]
    },
    {
      "text": "a pop song pretending to be documentation",
      "tags": [
        "pop",
        "lyric"
      ]
    },
    {
      "text": "a ritual for making cheap objects feel beloved",
      "tags": [
        "sacred",
        "foley"
      ]
    },
    {
      "text": "a dance-floor truce between incompatible moods",
      "tags": [
        "club",
        "contradiction"
      ]
    },
    {
      "text": "a song for finding your friend in a noisy place",
      "tags": [
        "social",
        "field"
      ]
    }
  ],
  "emotionalContradiction": [
    {
      "text": "euphoric but physically exhausted",
      "tags": [
        "bright",
        "sad"
      ]
    },
    {
      "text": "cute but structurally ominous",
      "tags": [
        "cute",
        "dark"
      ]
    },
    {
      "text": "ceremonial but badly improvised",
      "tags": [
        "sacred",
        "lofi"
      ]
    },
    {
      "text": "romantic but administratively precise",
      "tags": [
        "romantic",
        "lyric"
      ]
    },
    {
      "text": "aggressive but whisper-soft",
      "tags": [
        "heavy",
        "soft"
      ]
    },
    {
      "text": "luxurious but made from trashy materials",
      "tags": [
        "smooth",
        "lofi"
      ]
    },
    {
      "text": "funny but not joking",
      "tags": [
        "playful",
        "sad"
      ]
    },
    {
      "text": "devotional but danceable",
      "tags": [
        "sacred",
        "club"
      ]
    },
    {
      "text": "lonely but crowded",
      "tags": [
        "field",
        "sad"
      ]
    },
    {
      "text": "mechanical but embarrassed",
      "tags": [
        "mechanical",
        "human"
      ]
    },
    {
      "text": "bright but morally uncertain",
      "tags": [
        "bright",
        "dark"
      ]
    },
    {
      "text": "tender but rhythmically hostile",
      "tags": [
        "tender",
        "odd"
      ]
    },
    {
      "text": "minimal but emotionally overbuilt",
      "tags": [
        "minimal",
        "maximal"
      ]
    },
    {
      "text": "playful but doomed",
      "tags": [
        "playful",
        "dark"
      ]
    },
    {
      "text": "ancient but made of cheap plastic",
      "tags": [
        "ancient",
        "lofi"
      ]
    },
    {
      "text": "smooth but full of tiny injuries",
      "tags": [
        "smooth",
        "glitch"
      ]
    },
    {
      "text": "public-facing but secretly intimate",
      "tags": [
        "social",
        "intimate"
      ]
    },
    {
      "text": "nostalgic for something that never existed",
      "tags": [
        "retro",
        "dream"
      ]
    },
    {
      "text": "confident but always late",
      "tags": [
        "groove",
        "human"
      ]
    },
    {
      "text": "sacred but customer-service polite",
      "tags": [
        "sacred",
        "smooth"
      ]
    },
    {
      "text": "melancholy but absurdly catchy",
      "tags": [
        "sad",
        "hook"
      ]
    },
    {
      "text": "violent in texture, gentle in intent",
      "tags": [
        "heavy",
        "tender"
      ]
    },
    {
      "text": "clean melody over dirty machinery",
      "tags": [
        "melodic",
        "industrial"
      ]
    },
    {
      "text": "childlike surface, adult harmonic weather",
      "tags": [
        "childlike",
        "jazz"
      ]
    },
    {
      "text": "cool-headed panic",
      "tags": [
        "dark",
        "minimal"
      ]
    }
  ],
  "controlledContradictions": [
    {
      "text": "one brutally dry element inside an otherwise wet mix",
      "tags": [
        "dry",
        "wet"
      ]
    },
    {
      "text": "one polished chord stack against deliberately cheap drums",
      "tags": [
        "smooth",
        "lofi"
      ]
    },
    {
      "text": "a nursery-like motif under adult bass pressure",
      "tags": [
        "childlike",
        "bass"
      ]
    },
    {
      "text": "formal choral harmony over street-level percussion",
      "tags": [
        "choral",
        "percussion"
      ]
    },
    {
      "text": "a dance rhythm that keeps refusing the obvious drop",
      "tags": [
        "club",
        "fakeout"
      ]
    },
    {
      "text": "a happy hook supported by unresolved harmony",
      "tags": [
        "bright",
        "tension"
      ]
    },
    {
      "text": "a tiny acoustic sound treated like the main event",
      "tags": [
        "foley",
        "maximal"
      ]
    },
    {
      "text": "vocal intimacy fighting public-address production",
      "tags": [
        "vocal",
        "field"
      ]
    },
    {
      "text": "organic percussion locked to mechanical timing",
      "tags": [
        "human",
        "mechanical"
      ]
    },
    {
      "text": "smooth bassline under jagged vocal edits",
      "tags": [
        "bass",
        "glitch"
      ]
    },
    {
      "text": "sacred cadence interrupted by a mundane foley cue",
      "tags": [
        "sacred",
        "foley"
      ]
    },
    {
      "text": "maximal texture with a minimal melodic idea",
      "tags": [
        "texture",
        "minimal"
      ]
    },
    {
      "text": "sweet lead melody with cold industrial room tone",
      "tags": [
        "melodic",
        "industrial"
      ]
    },
    {
      "text": "club structure with no obvious peak",
      "tags": [
        "club",
        "anti-drop"
      ]
    },
    {
      "text": "retro instrumentation arranged like future software",
      "tags": [
        "retro",
        "synth"
      ]
    },
    {
      "text": "playful percussion under grave vocal phrasing",
      "tags": [
        "playful",
        "sad"
      ]
    },
    {
      "text": "stiff quantization with sloppy human ad-libs",
      "tags": [
        "mechanical",
        "human"
      ]
    },
    {
      "text": "a field recording used as a harmonic instrument",
      "tags": [
        "field",
        "harmonic"
      ]
    },
    {
      "text": "lush harmony in a narrow mono image",
      "tags": [
        "smooth",
        "mix"
      ]
    },
    {
      "text": "violent bass movement under apologetic lyrics",
      "tags": [
        "bass",
        "lyric"
      ]
    }
  ],
  "forbiddenCliche": [
    {
      "text": "avoid generic cinematic trailer build",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid normal pop-punk angst",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid festival EDM riser-drop formula",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid vague dark mysterious atmosphere",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid simply saying experimental",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid stock cyberpunk neon mood",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid heroic orchestral swell unless corrupted",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid generic trap beat with weird nouns pasted on",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid normal sad piano ballad",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid lo-fi beats to study to",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid standard vaporwave nostalgia wash",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid naming a lore place unless the sound implies it",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid broad mood labels without sonic evidence",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid four-on-floor default unless mutated",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid normal rock band arrangement",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid generic choir epicness",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid smooth jazz wallpaper",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid ordinary rap flex grammar",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid unedited field recording as decoration",
      "tags": [
        "anti"
      ]
    },
    {
      "text": "avoid random object lists with no groove logic",
      "tags": [
        "anti"
      ]
    }
  ]
};


const defaultBanks = banks;

const MAX_STYLE_CHARS = 1000;

const BANK_LABELS = {
  genreSubstrate: 'Genre substrate',
  rhythmEngine: 'Rhythm engine',
  tempoBehavior: 'Tempo behavior',
  percussionSource: 'Percussion source',
  bassBehavior: 'Bass behavior',
  harmonicFlavor: 'Harmonic flavor',
  melodicObject: 'Melodic object',
  vocalTreatment: 'Vocal treatment',
  vocalPersona: 'Vocal persona',
  arrangementRupture: 'Arrangement rupture',
  transitionBehavior: 'Transition behavior',
  mixProductionTrick: 'Mix / production trick',
  textureFoleySource: 'Texture / foley source',
  hookMechanism: 'Hook mechanism',
  lyricGrammar: 'Lyric grammar',
  socialFunction: 'Social function',
  emotionalContradiction: 'Emotional contradiction',
  controlledContradictions: 'Controlled contradiction',
  forbiddenCliche: 'Forbidden cliché / anti-pattern'
};

const GROUPS = [
  { id: 'rhythm', label: 'Rhythm', keys: ['rhythmEngine', 'tempoBehavior', 'percussionSource', 'bassBehavior'] },
  { id: 'genre', label: 'Genre substrate', keys: ['genreSubstrate'] },
  { id: 'vocals', label: 'Vocals', keys: ['vocalTreatment', 'vocalPersona'] },
  { id: 'texture', label: 'Texture', keys: ['textureFoleySource', 'mixProductionTrick'] },
  { id: 'arrangement', label: 'Arrangement', keys: ['arrangementRupture', 'transitionBehavior', 'hookMechanism'] },
  { id: 'lyric', label: 'Lyric behavior', keys: ['lyricGrammar', 'socialFunction'] },
  { id: 'emotion', label: 'Emotion', keys: ['emotionalContradiction', 'controlledContradictions'] }
];

const BANK_ORDER = [
  'genreSubstrate',
  'rhythmEngine',
  'tempoBehavior',
  'percussionSource',
  'bassBehavior',
  'harmonicFlavor',
  'melodicObject',
  'vocalTreatment',
  'vocalPersona',
  'arrangementRupture',
  'transitionBehavior',
  'mixProductionTrick',
  'textureFoleySource',
  'hookMechanism',
  'lyricGrammar',
  'socialFunction',
  'emotionalContradiction',
  'controlledContradictions',
  'forbiddenCliche'
];

const STYLE_KEYS = [
  'genreSubstrate',
  'rhythmEngine',
  'tempoBehavior',
  'percussionSource',
  'bassBehavior',
  'harmonicFlavor',
  'melodicObject',
  'vocalTreatment',
  'vocalPersona',
  'arrangementRupture',
  'transitionBehavior',
  'mixProductionTrick',
  'textureFoleySource',
  'hookMechanism',
  'emotionalContradiction',
  'controlledContradictions',
  'forbiddenCliche'
];

const RECENT_OVERLAP_LIMIT = 4;
const LYRIC_WORD_RE = /\b(lyric|lyrics|rhyme|rhymes|verse|chorus|stanza|words|wordplay|narrator|narrative|character|plot|lore|line|lines|syllable|syllables|consonant|consonants|refrain|title phrase|word|meaning|meaningful|lie|lies|truth|confession|confessional)\b/i;

function xmur3(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i += 1) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function nextHash() {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}

function mulberry32(a) {
  return function rng() {
    let t = (a += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rngFromSeed(seed) {
  const hash = xmur3(String(seed));
  return mulberry32(hash());
}

function makeSeed() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const now = Date.now().toString(36).toUpperCase();
  let randomPart = '';
  for (let i = 0; i < 5; i += 1) randomPart += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `SJ-${now}-${randomPart}`;
}

function textOf(entry) {
  return typeof entry === 'string' ? entry : entry?.text ?? '';
}

function tagsOf(entry) {
  return Array.isArray(entry?.tags) ? entry.tags : [];
}

function weightOf(entry) {
  const value = Number(entry?.weight ?? 1);
  return Number.isFinite(value) ? Math.max(0, value) : 1;
}

function normalizeText(value = '') {
  return String(value).trim().replace(/\s+/g, ' ');
}

function overlapScore(a = [], b = []) {
  if (!a.length || !b.length) return 0;
  const bSet = new Set(b);
  return a.reduce((score, tag) => score + (bSet.has(tag) ? 1 : 0), 0);
}

function weightedPick(entries = [], rng, options = {}) {
  const {
    preferTags = [],
    avoidTexts = new Set(),
    usedTexts = new Set(),
    coherence = 65,
    chaos = 40,
    forceWild = false,
    styleSafeOnly = false
  } = options;

  let candidates = entries
    .filter(entry => normalizeText(textOf(entry)))
    .filter(entry => weightOf(entry) > 0)
    .filter(entry => !styleSafeOnly || !LYRIC_WORD_RE.test(textOf(entry)));

  const unusedCandidates = candidates.filter(entry => !usedTexts.has(normalizeText(textOf(entry))));
  if (unusedCandidates.length) candidates = unusedCandidates;

  const weighted = candidates
    .map(entry => {
      const text = normalizeText(textOf(entry));
      const tagScore = overlapScore(tagsOf(entry), preferTags);
      const coherencePush = forceWild ? (100 - coherence) / 100 : coherence / 100;
      const compatibility = tagScore * (0.55 + coherencePush * 2.9);
      const entryTags = tagsOf(entry);
      const weirdLift = entryTags.some(tag => ['weird', 'uncanny', 'glitch', 'internet', 'bio'].includes(tag)) ? chaos / 80 : 0;
      const oddLift = entryTags.some(tag => ['odd', 'rupture', 'foley', 'mechanical', 'extreme', 'toy'].includes(tag)) ? chaos / 110 : 0;
      const avoidPenalty = avoidTexts.has(text) ? 0.08 : 1;
      const usedPenalty = usedTexts.has(text) ? 0.02 : 1;
      const wildNoise = forceWild ? rng() * 3 : rng() * Math.max(0.15, 1.4 - coherence / 130);
      return { entry, weight: Math.max(0.001, weightOf(entry) * (1 + compatibility + weirdLift + oddLift + wildNoise) * avoidPenalty * usedPenalty) };
    });

  if (!weighted.length) return entries.find(entry => normalizeText(textOf(entry))) ?? null;
  const total = weighted.reduce((sum, item) => sum + item.weight, 0);
  let roll = rng() * total;
  for (const item of weighted) {
    roll -= item.weight;
    if (roll <= 0) return item.entry;
  }
  return weighted[weighted.length - 1]?.entry ?? null;
}

function pickMany(bankName, count, rng, options, activeBanks) {
  const entries = activeBanks[bankName] ?? [];
  const picks = [];
  const usedTexts = options.usedTexts ?? new Set();
  for (let i = 0; i < count; i += 1) {
    const picked = weightedPick(entries, rng, { ...options, usedTexts });
    if (!picked) continue;
    const text = normalizeText(textOf(picked));
    usedTexts.add(text);
    picks.push(picked);
  }
  return picks;
}

function addCue(cuesByKey, key, entry) {
  const text = normalizeText(textOf(entry));
  if (text) cuesByKey[key] = text;
}

function groupIsLocked(groupId, locks) {
  return Boolean(locks?.[groupId]);
}

function restoreLockedGroups(cuesByKey, previous, locks) {
  GROUPS.forEach(group => {
    if (!groupIsLocked(group.id, locks)) return;
    group.keys.forEach(key => {
      const prevValue = previous?.cuesByKey?.[key];
      if (prevValue) cuesByKey[key] = prevValue;
    });
  });
}

function cueListWithLimit(cuesByKey, limit = MAX_STYLE_CHARS) {
  const final = [];
  for (const key of STYLE_KEYS) {
    const cue = normalizeText(cuesByKey[key]);
    if (!cue) continue;
    const next = [...final, cue].join(', ');
    if (next.length <= limit) final.push(cue);
  }
  return final;
}

function countOverlap(a, b) {
  if (!a || !b) return 0;
  const one = new Set(a.styleBlock.split(',').map(s => s.trim()));
  return b.styleBlock.split(',').map(s => s.trim()).filter(cue => one.has(cue)).length;
}

function genreTagsFromPrevious(previous, activeBanks) {
  const prev = normalizeText(previous?.cuesByKey?.genreSubstrate ?? '').toLowerCase();
  if (!prev) return [];
  const found = (activeBanks.genreSubstrate ?? []).find(entry => prev.includes(normalizeText(textOf(entry)).toLowerCase()));
  return tagsOf(found);
}

function generateCore(seed, settings, previousGeneration, locks = {}, activeBanks = defaultBanks) {
  const chaos = Number(settings.chaos ?? 40);
  const coherence = Number(settings.coherence ?? 65);
  const maxChars = Number(settings.maxChars ?? MAX_STYLE_CHARS);
  const rng = rngFromSeed(`${seed}|${chaos}|${coherence}|${maxChars}`);
  const usedTexts = new Set();
  const previousCueValues = Object.values(previousGeneration?.cuesByKey ?? {});
  const avoidTexts = new Set();
  previousCueValues.forEach(value => {
    const cue = normalizeText(value);
    if (!cue) return;
    avoidTexts.add(cue);
    cue.split(' + ').forEach(part => avoidTexts.add(normalizeText(part)));
  });

  const cuesByKey = {};
  const central = weightedPick(activeBanks.genreSubstrate, rng, {
    coherence,
    chaos,
    usedTexts,
    avoidTexts,
    forceWild: coherence < 35
  });
  let centralTags = tagsOf(central);

  if (!groupIsLocked('genre', locks)) {
    addCue(cuesByKey, 'genreSubstrate', central);
    usedTexts.add(textOf(central));

    const extraSubstrateCount = coherence < 22 ? 2 : coherence < 58 ? 1 : chaos > 88 ? 1 : 0;
    if (extraSubstrateCount) {
      const extras = pickMany('genreSubstrate', extraSubstrateCount, rng, {
        preferTags: centralTags,
        avoidTexts,
        usedTexts,
        coherence: Math.max(0, coherence - 35),
        chaos,
        forceWild: true
      }, activeBanks).map(entry => textOf(entry));
      if (extras.length) cuesByKey.genreSubstrate = `${cuesByKey.genreSubstrate} x ${extras.join(' x ')}`;
    }
  } else {
    centralTags = genreTagsFromPrevious(previousGeneration, activeBanks);
  }

  const baseOptions = { preferTags: centralTags, avoidTexts, usedTexts, coherence, chaos };
  const styleOptions = { ...baseOptions, styleSafeOnly: true };

  if (!groupIsLocked('rhythm', locks)) {
    addCue(cuesByKey, 'rhythmEngine', weightedPick(activeBanks.rhythmEngine, rng, styleOptions));
    addCue(cuesByKey, 'tempoBehavior', weightedPick(activeBanks.tempoBehavior, rng, styleOptions));
    addCue(cuesByKey, 'percussionSource', weightedPick(activeBanks.percussionSource, rng, styleOptions));
    addCue(cuesByKey, 'bassBehavior', weightedPick(activeBanks.bassBehavior, rng, styleOptions));
  }

  if (!groupIsLocked('vocals', locks)) {
    addCue(cuesByKey, 'vocalTreatment', weightedPick(activeBanks.vocalTreatment, rng, styleOptions));
    addCue(cuesByKey, 'vocalPersona', weightedPick(activeBanks.vocalPersona, rng, styleOptions));
  }

  if (!groupIsLocked('texture', locks)) {
    const textureCount = chaos > 72 ? 2 : 1;
    const textures = pickMany('textureFoleySource', textureCount, rng, styleOptions, activeBanks).map(entry => textOf(entry));
    if (textures.length) cuesByKey.textureFoleySource = textures.join(' + ');
    addCue(cuesByKey, 'mixProductionTrick', weightedPick(activeBanks.mixProductionTrick, rng, styleOptions));
  }

  if (!groupIsLocked('arrangement', locks)) {
    addCue(cuesByKey, 'arrangementRupture', weightedPick(activeBanks.arrangementRupture, rng, styleOptions));
    addCue(cuesByKey, 'transitionBehavior', weightedPick(activeBanks.transitionBehavior, rng, styleOptions));
    addCue(cuesByKey, 'hookMechanism', weightedPick(activeBanks.hookMechanism, rng, styleOptions));
  }

  if (!groupIsLocked('lyric', locks)) {
    addCue(cuesByKey, 'lyricGrammar', weightedPick(activeBanks.lyricGrammar, rng, baseOptions));
    addCue(cuesByKey, 'socialFunction', weightedPick(activeBanks.socialFunction, rng, baseOptions));
  }

  if (!groupIsLocked('emotion', locks)) {
    addCue(cuesByKey, 'emotionalContradiction', weightedPick(activeBanks.emotionalContradiction, rng, styleOptions));
    const contradictionCount = chaos > 88 ? 2 : 1;
    const contradictions = pickMany('controlledContradictions', contradictionCount, rng, {
      ...styleOptions,
      forceWild: chaos > 70 || coherence < 45
    }, activeBanks).map(entry => textOf(entry));
    if (contradictions.length) cuesByKey.controlledContradictions = contradictions.join(' + ');
  }

  // Harmony and melody act as musical glue, so they stay outside the lock groups.
  addCue(cuesByKey, 'harmonicFlavor', weightedPick(activeBanks.harmonicFlavor, rng, styleOptions));
  addCue(cuesByKey, 'melodicObject', weightedPick(activeBanks.melodicObject, rng, styleOptions));

  restoreLockedGroups(cuesByKey, previousGeneration, locks);

  const antiPatternChance = chaos > 80 ? 0.72 : chaos > 45 ? 0.38 : 0.14;
  if (rng() < antiPatternChance) {
    addCue(cuesByKey, 'forbiddenCliche', weightedPick(activeBanks.forbiddenCliche, rng, {
      chaos,
      coherence,
      usedTexts,
      avoidTexts,
      styleSafeOnly: true
    }));
  }

  const styleCues = cueListWithLimit(cuesByKey, maxChars);
  const styleBlock = styleCues.join(', ');
  const lyricRequest = buildLyricRequest(styleBlock, cuesByKey);

  return {
    id: `${seed}-${Math.floor(rng() * 1e8).toString(36)}`,
    seed,
    createdAt: new Date().toISOString(),
    settings: { chaos, coherence, maxChars },
    locks: { ...locks },
    cuesByKey,
    styleCues,
    styleBlock,
    lyricRequest
  };
}

function generateSignal({ seed = makeSeed(), settings, previousGeneration, locks = {}, enforceFreshness = true, activeBanks = defaultBanks }) {
  let finalSeed = seed;
  let generation = generateCore(finalSeed, settings, previousGeneration, locks, activeBanks);

  if (enforceFreshness && previousGeneration) {
    for (let attempt = 1; attempt <= 7 && countOverlap(generation, previousGeneration) > RECENT_OVERLAP_LIMIT; attempt += 1) {
      finalSeed = `${seed}-R${attempt}`;
      generation = generateCore(finalSeed, settings, previousGeneration, locks, activeBanks);
    }
  }

  return generation;
}

function buildLyricRequest(styleBlock, cuesByKey) {
  const grammar = cuesByKey.lyricGrammar ?? 'the lyric behavior implied by the style block';
  const social = cuesByKey.socialFunction ?? 'the implied setting or use-case';
  const emotion = cuesByKey.emotionalContradiction ?? 'the emotional contradiction already implied by the sound';

  return `Write complete song lyrics that match this style block: ${styleBlock}. Keep the lyrics driven by the sound, rhythm, vocal treatment, hook behavior, and emotional tension already present. Use this lyric behavior only as guidance: ${grammar}. Let the song function like: ${social}. Preserve this emotional contradiction: ${emotion}. Do not add extra lore, named places, plot themes, characters, or worldbuilding nouns unless they are directly implied by the style block. Keep it singable, concrete, and structurally aware.`;
}

function trimHistory(history, nextGeneration) {
  const combined = [nextGeneration, ...history.filter(item => item.id !== nextGeneration.id)];
  return combined.slice(0, 25);
}


const HISTORY_KEY = 'signal-jumbler-history-v2-2';
const SETTINGS_KEY = 'signal-jumbler-settings-v2-2';
const LOCKS_KEY = 'signal-jumbler-locks-v2-2';
const BANK_STATE_KEY = 'signal-jumbler-bank-state-v2-2';

const DEFAULT_SETTINGS = { chaos: 62, coherence: 58, maxChars: MAX_STYLE_CHARS };
const DEFAULT_LOCKS = GROUPS.reduce((acc, group) => ({ ...acc, [group.id]: false }), {});
const DEFAULT_BANK_STATE = { custom: {}, disabled: {}, weights: {} };

const app = document.querySelector('#app');

const storage = {
  getItem(key) {
    try { return window.storage.getItem(key); }
    catch { return null; }
  },
  setItem(key, value) {
    try { window.storage.setItem(key, value); }
    catch { /* localStorage can fail in locked-down browsers; app still runs in memory */ }
  }
};

function showFatalError(error) {
  const message = error?.message || String(error || 'Unknown error');
  if (!app) return;
  app.innerHTML = `
    <section class="panel fatal-panel">
      <p class="eyebrow">Signal Jumbler hit a startup snag</p>
      <h1>Soft crash caught</h1>
      <p>This build now catches startup errors instead of vanishing. Try clearing site data, then reload with <code>?v=2.2</code>.</p>
      <pre>${escapeHtml(message)}</pre>
      <button type="button" id="clearStorageButton">Clear local data and reload</button>
    </section>
  `;
  app.querySelector('#clearStorageButton')?.addEventListener('click', () => {
    try { window.localStorage.clear(); } catch {}
    try { navigator.serviceWorker?.getRegistrations?.().then(regs => regs.forEach(reg => reg.unregister())); } catch {}
    window.location.reload();
  });
}

window.addEventListener('error', event => showFatalError(event.error || event.message));
window.addEventListener('unhandledrejection', event => showFatalError(event.reason));

function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function normalizeTerm(value = '') {
  return String(value).trim().replace(/\s+/g, ' ');
}

function dedupeTerms(entries = []) {
  const seen = new Set();
  return entries.filter(entry => {
    const text = normalizeTerm(textOf(entry));
    const key = text.toLowerCase();
    if (!text || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function arrayFromObjectList(value) {
  return Array.isArray(value) ? value : [];
}

function sanitizeBankState(input = {}) {
  const state = { custom: {}, disabled: {}, weights: {} };
  for (const bankName of BANK_ORDER) {
    state.custom[bankName] = arrayFromObjectList(input.custom?.[bankName]).map(entry => ({
      text: normalizeTerm(textOf(entry)),
      tags: Array.isArray(entry.tags) ? entry.tags.map(normalizeTerm).filter(Boolean) : inferTags(bankName, textOf(entry)),
      weight: Number(entry.weight ?? 1) || 1,
      custom: true
    })).filter(entry => entry.text);
    state.disabled[bankName] = arrayFromObjectList(input.disabled?.[bankName]).map(normalizeTerm).filter(Boolean);
    state.weights[bankName] = { ...(input.weights?.[bankName] ?? {}) };
  }
  return state;
}

function loadHistory() {
  const value = safeJsonParse(storage.getItem(HISTORY_KEY), []);
  return Array.isArray(value) ? value : [];
}

function loadSettings() {
  return { ...DEFAULT_SETTINGS, ...safeJsonParse(storage.getItem(SETTINGS_KEY), DEFAULT_SETTINGS) };
}

function loadLocks() {
  return { ...DEFAULT_LOCKS, ...safeJsonParse(storage.getItem(LOCKS_KEY), DEFAULT_LOCKS) };
}

function loadBankState() {
  return sanitizeBankState(safeJsonParse(storage.getItem(BANK_STATE_KEY), DEFAULT_BANK_STATE));
}

let history = loadHistory();
let settings = loadSettings();
let locks = loadLocks();
let bankState = loadBankState();
let current = history[0] ?? null;
let seedInput = current?.seed ?? '';
let toast = '';
let toastTimer = null;
let importBuffer = '';
let bankEditorOpen = false;
let openBanks = new Set(['genreSubstrate']);

function persist() {
  storage.setItem(HISTORY_KEY, JSON.stringify(history));
  storage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  storage.setItem(LOCKS_KEY, JSON.stringify(locks));
  storage.setItem(BANK_STATE_KEY, JSON.stringify(bankState));
}

function showToast(message) {
  toast = message;
  clearTimeout(toastTimer);
  render();
  toastTimer = setTimeout(() => {
    toast = '';
    render();
  }, 1500);
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const node = document.createElement('textarea');
  node.value = text;
  node.setAttribute('readonly', '');
  node.style.position = 'fixed';
  node.style.opacity = '0';
  document.body.appendChild(node);
  node.select();
  document.execCommand('copy');
  document.body.removeChild(node);
}

function inferTags(bankName, term = '') {
  const text = normalizeTerm(term).toLowerCase();
  const tags = new Set();
  const add = (...items) => items.forEach(item => tags.add(item));

  if (bankName.includes('genre')) add('custom', 'genre');
  if (bankName.includes('rhythm') || bankName.includes('tempo') || bankName.includes('percussion')) add('rhythm');
  if (bankName.includes('vocal')) add('vocal');
  if (bankName.includes('texture') || bankName.includes('mix')) add('texture');
  if (bankName.includes('arrangement') || bankName.includes('transition') || bankName.includes('hook')) add('structure');
  if (bankName.includes('lyric') || bankName.includes('social')) add('lyric');
  if (bankName.includes('emotion') || bankName.includes('contradiction')) add('emotion');

  const map = [
    [['house','garage','techno','rave','club','dance','funky','gqom','baile','dembow','kuduro','amapiano'], ['club','dance','groove']],
    [['jungle','drum and bass','dnb','breakcore','footwork','juke','breakbeat'], ['breakbeat','fast','bass']],
    [['future funk','city pop','disco','italo','hi-nrg','mallsoft','vapor','slushwave'], ['retro','bright','sample']],
    [['synthwave','darkwave','coldwave','minimal wave','cyberpunk','ebm','industrial'], ['synth','machine','dark']],
    [['hyperpop','nightcore','bitpop','chiptune','weirdcore','dreamcore','post-internet'], ['digital','glitch','internet','bright']],
    [['grindcore','gabber','hardcore','hard house','sludge','doom','blast'], ['hard','fast','extreme']],
    [['shoegaze','blackgaze','dream pop','ethereal'], ['hazy','guitar','wide']],
    [['jazz','bossa','acid jazz','soul','funk','mpb'], ['jazz','warm','groove']],
    [['dub','dub techno','illbient','ambient','fourth world'], ['space','deep','ambient']],
    [['toy','gnome','music-box','arcade','sticker'], ['toy','playful','weird']],
    [['bio','wet','flesh','mold','cell'], ['bio','wet','weird']],
    [['glitch','broken','stutter','corrupt'], ['glitch','rupture','weird']],
    [['water','aero','frutiger','glass','chrome'], ['clean','bright','digital']]
  ];
  for (const [needles, labels] of map) {
    if (needles.some(needle => text.includes(needle))) add(...labels);
  }
  if (tags.size === 0) add('custom');
  return [...tags];
}

function activeBanks() {
  const active = {};
  for (const bankName of BANK_ORDER) {
    const disabled = new Set((bankState.disabled[bankName] ?? []).map(item => item.toLowerCase()));
    const weights = bankState.weights[bankName] ?? {};
    const defaults = (defaultBanks[bankName] ?? []).map(entry => {
      const text = normalizeTerm(textOf(entry));
      const weight = Number(weights[text] ?? entry.weight ?? 1);
      return { ...entry, text, weight, custom: false };
    });
    const custom = (bankState.custom[bankName] ?? []).map(entry => {
      const text = normalizeTerm(textOf(entry));
      const weight = Number(weights[text] ?? entry.weight ?? 1);
      return { ...entry, text, weight, tags: entry.tags?.length ? entry.tags : inferTags(bankName, text), custom: true };
    });
    active[bankName] = dedupeTerms([...custom, ...defaults]).filter(entry => !disabled.has(entry.text.toLowerCase()));
  }
  return active;
}

function editorEntries(bankName) {
  const disabled = new Set((bankState.disabled[bankName] ?? []).map(item => item.toLowerCase()));
  const weights = bankState.weights[bankName] ?? {};
  const custom = (bankState.custom[bankName] ?? []).map(entry => ({
    ...entry,
    text: normalizeTerm(entry.text),
    weight: Number(weights[entry.text] ?? entry.weight ?? 1),
    custom: true,
    muted: disabled.has(normalizeTerm(entry.text).toLowerCase())
  }));
  const defaults = (defaultBanks[bankName] ?? []).map(entry => ({
    ...entry,
    text: normalizeTerm(textOf(entry)),
    weight: Number(weights[normalizeTerm(textOf(entry))] ?? entry.weight ?? 1),
    custom: false,
    muted: disabled.has(normalizeTerm(textOf(entry)).toLowerCase())
  }));
  return dedupeTerms([...custom, ...defaults]);
}

function saveGeneration(generation) {
  current = generation;
  seedInput = generation.seed;
  history = trimHistory(history, generation);
  persist();
  render();
}

function randomize() {
  const generation = generateSignal({
    seed: makeSeed(),
    settings,
    previousGeneration: current,
    locks,
    activeBanks: activeBanks(),
    enforceFreshness: true
  });
  saveGeneration(generation);
}

function rebuildSeed() {
  const seed = seedInput.trim() || makeSeed();
  const generation = generateSignal({
    seed,
    settings,
    previousGeneration: null,
    locks,
    activeBanks: activeBanks(),
    enforceFreshness: false
  });
  saveGeneration(generation);
  showToast('Seed rebuilt with current banks');
}

function loadHistoryItem(index) {
  const item = history[index];
  if (!item) return;
  current = item;
  seedInput = item.seed;
  if (item.settings) settings = { ...DEFAULT_SETTINGS, ...item.settings };
  if (item.locks) locks = { ...DEFAULT_LOCKS, ...item.locks };
  persist();
  render();
  showToast('Loaded from history');
}

function updateSetting(name, value) {
  settings = { ...settings, [name]: Number(value) };
  persist();
  render();
}

function toggleLock(groupId) {
  locks = { ...locks, [groupId]: !locks[groupId] };
  persist();
  render();
}

function setTermState(bankName, term) {
  const text = normalizeTerm(term);
  if (!text) return;
  const weights = { ...(bankState.weights[bankName] ?? {}) };
  const disabled = new Set(bankState.disabled[bankName] ?? []);
  const isMuted = [...disabled].some(item => item.toLowerCase() === text.toLowerCase());
  const currentWeight = Number(weights[text] ?? 1);

  if (isMuted) {
    bankState.disabled[bankName] = [...disabled].filter(item => item.toLowerCase() !== text.toLowerCase());
    delete weights[text];
    showToast('Term restored');
  } else if (currentWeight >= 2.5) {
    disabled.add(text);
    delete weights[text];
    bankState.disabled[bankName] = [...disabled];
    showToast('Term muted');
  } else {
    weights[text] = 3;
    showToast('Term boosted ×3');
  }

  bankState.weights[bankName] = weights;
  persist();
  render();
}

function removeTerm(bankName, term) {
  const text = normalizeTerm(term);
  if (!text) return;
  const isCustom = (bankState.custom[bankName] ?? []).some(entry => normalizeTerm(entry.text).toLowerCase() === text.toLowerCase());
  if (isCustom) {
    bankState.custom[bankName] = (bankState.custom[bankName] ?? []).filter(entry => normalizeTerm(entry.text).toLowerCase() !== text.toLowerCase());
    showToast('Custom term removed');
  } else {
    const disabled = new Set(bankState.disabled[bankName] ?? []);
    disabled.add(text);
    bankState.disabled[bankName] = [...disabled];
    showToast('Default term hidden');
  }
  delete (bankState.weights[bankName] ?? {})[text];
  persist();
  render();
}

function addTerms(bankName, raw) {
  const parts = String(raw ?? '')
    .split(/[,\n]/g)
    .map(normalizeTerm)
    .filter(Boolean);
  if (!parts.length) return;

  const existing = new Set(editorEntries(bankName).map(entry => entry.text.toLowerCase()));
  const additions = parts
    .filter(term => !existing.has(term.toLowerCase()))
    .map(term => ({ text: term, tags: inferTags(bankName, term), weight: 1, custom: true }));

  if (!additions.length) {
    showToast('No new terms added');
    return;
  }

  bankState.custom[bankName] = [...additions, ...(bankState.custom[bankName] ?? [])];
  persist();
  render();
  showToast(`Added ${additions.length} term${additions.length === 1 ? '' : 's'}`);
}

function resetBank(bankName) {
  bankState.custom[bankName] = [];
  bankState.disabled[bankName] = [];
  bankState.weights[bankName] = {};
  persist();
  render();
  showToast(`${BANK_LABELS[bankName]} reset`);
}

function resetAllBanks() {
  bankState = sanitizeBankState(DEFAULT_BANK_STATE);
  persist();
  render();
  showToast('All banks reset');
}

function importBanks(raw) {
  const parsed = safeJsonParse(raw, null);
  if (!parsed) {
    showToast('Import failed: invalid JSON');
    return;
  }
  bankState = sanitizeBankState(parsed.bankState ?? parsed);
  importBuffer = '';
  persist();
  render();
  showToast('Bank state imported');
}

function cueLabel(key) {
  return BANK_LABELS[key] ?? key.replace(/([A-Z])/g, ' $1').toLowerCase();
}

function dateLabel(createdAt) {
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return 'Saved';
  return date.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function renderSlider(name, label, lowLabel, highLabel, help) {
  const value = settings[name];
  return `
    <label class="slider-card">
      <span class="slider-topline"><span>${label}</span><strong>${value}</strong></span>
      <input type="range" min="0" max="100" value="${value}" data-setting="${name}" />
      <span class="slider-scale"><small>${lowLabel}</small><small>${highLabel}</small></span>
      <em>${help}</em>
    </label>
  `;
}

function renderLocks() {
  return GROUPS.map(group => {
    const active = Boolean(locks[group.id]);
    const lockedCount = group.keys.filter(key => current?.cuesByKey?.[key]).length;
    return `
      <button type="button" class="lock-pill ${active ? 'locked' : ''}" data-lock="${group.id}" aria-pressed="${active}">
        <span class="lock-icon">${active ? '🔒' : '🔓'}</span>
        <span>${escapeHtml(group.label)}</span>
        ${lockedCount > 0 ? `<small>${lockedCount}</small>` : ''}
      </button>
    `;
  }).join('');
}

function renderCueRows() {
  const visibleKeys = BANK_ORDER.filter(key => current?.cuesByKey?.[key]);
  return visibleKeys.map(key => `
    <div class="cue-row ${key === 'lyricGrammar' || key === 'socialFunction' ? 'lyric-only-row' : ''}">
      <small>${escapeHtml(cueLabel(key))}${key === 'lyricGrammar' || key === 'socialFunction' ? ' · lyric request only' : ''}</small>
      <span>${escapeHtml(current.cuesByKey[key])}</span>
    </div>
  `).join('');
}

function renderHistory() {
  return history.map((item, index) => `
    <button class="history-item" type="button" data-history-index="${index}">
      <span class="history-meta">
        <strong>${escapeHtml(item.seed)}</strong>
        <small>${escapeHtml(dateLabel(item.createdAt))} · chaos ${escapeHtml(item.settings?.chaos ?? '—')} · coherence ${escapeHtml(item.settings?.coherence ?? '—')}</small>
      </span>
      <span class="history-text">${escapeHtml(item.styleBlock)}</span>
    </button>
  `).join('');
}

function bankStats(bankName) {
  const total = editorEntries(bankName).length;
  const custom = bankState.custom[bankName]?.length ?? 0;
  const muted = bankState.disabled[bankName]?.length ?? 0;
  const boosted = Object.values(bankState.weights[bankName] ?? {}).filter(value => Number(value) >= 2.5).length;
  return { total, custom, muted, boosted };
}

function renderChips(bankName) {
  return editorEntries(bankName).map(entry => {
    const weight = Number(entry.weight ?? 1);
    const boosted = weight >= 2.5 && !entry.muted;
    const classes = ['term-chip', entry.custom ? 'custom' : 'default', entry.muted ? 'muted' : '', boosted ? 'boosted' : ''].filter(Boolean).join(' ');
    const title = entry.muted ? 'Muted: tap to restore' : boosted ? 'Boosted: tap to mute' : 'Normal: tap to boost';
    return `
      <span class="chip-wrap">
        <button type="button" class="${classes}" data-chip-bank="${bankName}" data-chip-term="${escapeHtml(entry.text)}" title="${title}">
          ${escapeHtml(entry.text)}${boosted ? ' ×3' : ''}${entry.muted ? ' · muted' : ''}
        </button>
        <button type="button" class="chip-remove" data-remove-bank="${bankName}" data-remove-term="${escapeHtml(entry.text)}" aria-label="Remove ${escapeHtml(entry.text)}">×</button>
      </span>
    `;
  }).join('');
}

function renderBankPanel(bankName, index) {
  const stats = bankStats(bankName);
  const open = openBanks.has(bankName);
  return `
    <details class="bank-card" data-bank-details="${bankName}" ${open ? 'open' : ''}>
      <summary>
        <span>${escapeHtml(BANK_LABELS[bankName] ?? bankName)}</span>
        <small>${stats.total} terms · ${stats.custom} custom · ${stats.boosted} boosted · ${stats.muted} muted</small>
      </summary>
      ${open ? `
        <div class="bank-tools">
          <textarea data-bank-input="${bankName}" rows="3" placeholder="Add comma-separated terms to ${escapeHtml(BANK_LABELS[bankName] ?? bankName)}..."></textarea>
          <div class="bank-actions">
            <button type="button" data-add-bank="${bankName}">Add terms</button>
            <button type="button" data-reset-bank="${bankName}">Reset this bank</button>
          </div>
          <p class="bank-help">Tap a tag: normal → boosted ×3 → muted → normal. Use × to remove custom tags or hide default tags.</p>
        </div>
        <div class="chip-cloud">${renderChips(bankName)}</div>
      ` : `<p class="bank-help lazy-bank-note">Open this bank to load and edit its tags.</p>`}
    </details>
  `;
}

function renderBankEditor() {
  const customTotal = Object.values(bankState.custom).reduce((sum, list) => sum + (list?.length ?? 0), 0);
  const mutedTotal = Object.values(bankState.disabled).reduce((sum, list) => sum + (list?.length ?? 0), 0);

  if (!bankEditorOpen) {
    return `
      <section class="panel bank-editor collapsed-editor" aria-label="Bank editor">
        <div class="section-title">
          <h2>Bank Editor</h2>
          <small>${customTotal} custom · ${mutedTotal} muted</small>
        </div>
        <p class="editor-note">Tap in when you want to add genre fuel or tune the banks. Kept collapsed by default so mobile startup stays light.</p>
        <button type="button" class="open-editor-button" id="toggleBankEditor">Open Bank Editor</button>
      </section>
    `;
  }

  return `
    <section class="panel bank-editor" aria-label="Bank editor">
      <div class="section-title">
        <h2>Bank Editor</h2>
        <small>${customTotal} custom · ${mutedTotal} muted</small>
      </div>
      <p class="editor-note">Mobile-editable word banks. Custom terms save locally on this device. Genre has the biggest gravity, so it stays open by default.</p>
      <button type="button" class="close-editor-button" id="toggleBankEditor">Collapse Bank Editor</button>
      <div class="bank-list">${BANK_ORDER.map(renderBankPanel).join('')}</div>
      <details class="backup-card">
        <summary><span>Backup / import custom bank state</span><small>localStorage JSON</small></summary>
        <div class="bank-actions backup-actions">
          <button type="button" id="copyBankJsonButton">Copy bank JSON</button>
          <button type="button" id="resetAllBanksButton">Reset all banks</button>
        </div>
        <textarea id="importBankTextarea" rows="5" placeholder="Paste exported bank JSON here..."></textarea>
        <button type="button" id="importBankJsonButton">Import pasted JSON</button>
      </details>
    </section>
  `;
}

function render() {
  const lockSummary = Object.values(locks).filter(Boolean).length;
  const cueCount = current?.styleCues?.length ?? current?.styleBlock?.split(',').filter(Boolean).length ?? 0;
  const styleLength = current?.styleBlock?.length ?? 0;
  const styleWarning = styleLength > settings.maxChars ? 'over-limit' : styleLength > settings.maxChars - 80 ? 'near-limit' : '';

  app.innerHTML = `
    <header class="hero">
      <div>
        <p class="eyebrow">Seedable prompt mutation engine · V2.2</p>
        <h1>Signal Jumbler</h1>
        <p class="hero-copy">Generate compact, concrete, musically usable AI-music style blocks. The style output is capped at ${settings.maxChars} characters and contains no lyric-only instructions.</p>
      </div>
      <div class="sigil" aria-hidden="true">∿</div>
    </header>

    <section class="panel action-panel" aria-label="Main controls">
      <button class="randomize-button" type="button" id="randomizeButton">Randomize</button>
      <div class="copy-grid">
        <button type="button" id="copyStyleButton">Copy Style Block</button>
        <button type="button" id="copyLyricButton">Copy Lyric Request</button>
      </div>
    </section>

    <section class="panel output-panel" aria-label="Generated output">
      <div class="output-header"><span>Style / Prompt Block</span><small class="char-count ${styleWarning}">${styleLength}/${settings.maxChars} · ${cueCount} cues</small></div>
      <p class="style-output">${escapeHtml(current?.styleBlock ?? '')}</p>
    </section>

    <section class="panel lyric-panel" aria-label="Lyric request">
      <div class="output-header"><span>Lyric Request</span><small>separate from style</small></div>
      <p>${escapeHtml(current?.lyricRequest ?? '')}</p>
    </section>

    <section class="panel seed-panel" aria-label="Seed controls">
      <label>
        <span>Seed</span>
        <input id="seedInput" value="${escapeHtml(seedInput)}" spellcheck="false" />
      </label>
      <button type="button" id="rebuildSeedButton">Rebuild Seed</button>
      <p>Seed reproduction uses the current local bank state. History keeps exact saved outputs.</p>
    </section>

    <section class="controls-grid" aria-label="Sliders">
      ${renderSlider('chaos', 'Chaos', 'clean', 'feral', 'Adds extra strangeness, foley pressure, anti-patterns, and controlled contradictions.')}
      ${renderSlider('coherence', 'Coherence', 'hybrid', 'focused', 'Higher values hug one spine; lower values invite wider genre collision.')}
    </section>

    <section class="panel locks-panel" aria-label="Lock toggles">
      <div class="section-title"><h2>Locks</h2><small>${lockSummary ? `${lockSummary} active` : 'tap to preserve categories'}</small></div>
      <div class="lock-grid">${renderLocks()}</div>
    </section>

    <section class="panel anatomy-panel" aria-label="Current cue anatomy">
      <div class="section-title"><h2>Cue Anatomy</h2><small>lyric rows do not enter style</small></div>
      <div class="cue-list">${renderCueRows()}</div>
    </section>

    ${renderBankEditor()}

    <section class="panel history-panel" aria-label="History">
      <div class="section-title"><h2>Last 25</h2><small>${history.length} saved locally</small></div>
      <div class="history-list">${renderHistory()}</div>
    </section>

    ${toast ? `<div class="toast" role="status">${escapeHtml(toast)}</div>` : ''}
  `;

  wireEvents();
}

function wireEvents() {
  app.querySelector('#toggleBankEditor')?.addEventListener('click', () => {
    bankEditorOpen = !bankEditorOpen;
    render();
  });
  app.querySelectorAll('[data-bank-details]').forEach(detail => {
    detail.addEventListener('toggle', event => {
      const bankName = event.currentTarget.dataset.bankDetails;
      if (!bankName) return;
      if (event.currentTarget.open) openBanks.add(bankName);
      else openBanks.delete(bankName);
      render();
    });
  });
  app.querySelector('#randomizeButton')?.addEventListener('click', randomize);
  app.querySelector('#copyStyleButton')?.addEventListener('click', async () => {
    await copyText(current?.styleBlock ?? '');
    showToast('Style block copied');
  });
  app.querySelector('#copyLyricButton')?.addEventListener('click', async () => {
    await copyText(current?.lyricRequest ?? '');
    showToast('Lyric request copied');
  });
  app.querySelector('#seedInput')?.addEventListener('input', event => {
    seedInput = event.target.value;
  });
  app.querySelector('#rebuildSeedButton')?.addEventListener('click', rebuildSeed);
  app.querySelectorAll('[data-setting]').forEach(input => {
    input.addEventListener('input', event => updateSetting(event.target.dataset.setting, event.target.value));
  });
  app.querySelectorAll('[data-lock]').forEach(button => {
    button.addEventListener('click', event => toggleLock(event.currentTarget.dataset.lock));
  });
  app.querySelectorAll('[data-history-index]').forEach(button => {
    button.addEventListener('click', event => loadHistoryItem(Number(event.currentTarget.dataset.historyIndex)));
  });
  app.querySelectorAll('[data-chip-bank]').forEach(button => {
    button.addEventListener('click', event => setTermState(event.currentTarget.dataset.chipBank, event.currentTarget.dataset.chipTerm));
  });
  app.querySelectorAll('[data-remove-bank]').forEach(button => {
    button.addEventListener('click', event => {
      event.stopPropagation();
      removeTerm(event.currentTarget.dataset.removeBank, event.currentTarget.dataset.removeTerm);
    });
  });
  app.querySelectorAll('[data-add-bank]').forEach(button => {
    button.addEventListener('click', event => {
      const bankName = event.currentTarget.dataset.addBank;
      const input = app.querySelector(`[data-bank-input="${bankName}"]`);
      addTerms(bankName, input?.value ?? '');
    });
  });
  app.querySelectorAll('[data-reset-bank]').forEach(button => {
    button.addEventListener('click', event => resetBank(event.currentTarget.dataset.resetBank));
  });
  app.querySelector('#copyBankJsonButton')?.addEventListener('click', async () => {
    await copyText(JSON.stringify({ version: 2, bankState }, null, 2));
    showToast('Bank JSON copied');
  });
  app.querySelector('#resetAllBanksButton')?.addEventListener('click', resetAllBanks);
  app.querySelector('#importBankTextarea')?.addEventListener('input', event => {
    importBuffer = event.target.value;
  });
  app.querySelector('#importBankJsonButton')?.addEventListener('click', () => importBanks(importBuffer || app.querySelector('#importBankTextarea')?.value));
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

try {
  if (!current) randomize();
  else render();
} catch (error) {
  showFatalError(error);
}
