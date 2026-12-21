window.LEVEL4_SPECIALIST_PROJECTS = {
  version: '3.60.0',
  intro: {
    title: 'Level 4 Specialist Projects',
    kicker: 'Level 4 specialist projects',
    summary: 'Choose one project for your portfolio. Read the brief and check what you’ll need to hand in before you start.'
  },
  researchTask: {
    "title": "Game Development Research — Play, Analyse, Plan",
    "label": "Level 4 • Research lesson • 1 hour 40 minutes",
    "intro": "Pick a moment in a game that caught your attention. Find out how the developers made it work, then plan something you could make for a first-person shooter (FPS) or action game.",
    "focus": "Choose one or two areas you’d like to work on. Use the questions below to decide what to look for as you play.",
    "specialisms": [
      {
        "name": "3D Modelling",
        "look": "Where are the joins on a weapon or prop? Which parts change its outline and which details come from the texture?"
      },
      {
        "name": "2D Art",
        "look": "What colours and shapes make a character stand out against the background?"
      },
      {
        "name": "Level Design",
        "look": "Where did you go first? What could you see that made you choose that route?"
      },
      {
        "name": "Programming",
        "look": "What starts the interaction? What changes if you try it again or approach from another direction?"
      },
      {
        "name": "UI / UX",
        "look": "How do you know you’re low on health while you’re watching the action?"
      },
      {
        "name": "Music & Sound",
        "look": "Listen just before a fight starts. What tells you there’s trouble before you see an enemy?"
      },
      {
        "name": "Animation & VFX",
        "look": "Pause on an impact. Which parts of the movement, particles or lighting make the hit feel heavy?"
      }
    ],
    "steps": [
      {
        "n": "01",
        "time": "10 minutes",
        "title": "Choose your specialism",
        "actions": [
          "Pick one or two areas from the list above.",
          "Think of something you could make for an FPS or action game, such as a reload sound or a health display.",
          "Write down your choice and why it interests you."
        ],
        "check": "Can you name the feature you want to study and what you might make?"
      },
      {
        "n": "02",
        "time": "30 minutes",
        "title": "Play and investigate",
        "actions": [
          "Choose a game and focus on one level, scene or feature.",
          "Play the same section twice. On the second run, pause just before the moment you’re interested in.",
          "What changes on screen or in the sound? What does that tell the player, and what might they do next?",
          "Note the details you want to look at again. If you can’t play the game, use recorded gameplay or a developer breakdown."
        ],
        "check": "Name the game and describe one moment in enough detail for someone else to find it."
      },
      {
        "n": "03",
        "time": "25 minutes",
        "title": "Annotate at least six examples",
        "actions": [
          "Collect at least six examples that fit your specialism. Use screenshots, reference images, sketches or short video or audio clips.",
          "Write a short note for each example. Point out a specific detail and explain the effect it has on the player.",
          "For audio and animation, include a timestamp or link to the exact moment.",
          "Choose one idea you could adapt. Explain what you’d change to make it work in your game."
        ],
        "check": "Read one note aloud. Does it explain why the detail matters? “The health bar turns red” tells us what changed. “I spotted the red bar while aiming and moved into cover” explains the effect."
      },
      {
        "n": "04",
        "time": "20 minutes",
        "title": "Develop your own ideas",
        "actions": [
          "Sketch or describe your own idea. You could use concept art, a model sketch, a map, pseudocode, a UI wireframe, an audio plan or a storyboard.",
          "Use the format that best shows how your idea works. An audio plan, for instance, could show when each sound starts and stops.",
          "Label at least three decisions. Link each one to an example from your research."
        ],
        "check": "Can someone point to three choices you made and see which examples influenced them?"
      },
      {
        "n": "05",
        "time": "15 minutes",
        "title": "Make a simple project plan",
        "actions": [
          "Say what you want to make and which games or developers gave you the idea.",
          "List the software you’ll use and any techniques you need to practise.",
          "Pick one thing you can build or test next lesson. For a HUD, you might try two warning colours against the same busy background."
        ],
        "check": "Could you open the right software next lesson and get started from this plan?"
      }
    ],
    "evidence": [
      "Your chosen specialism or specialisms, why you chose them and the game you studied",
      "At least six annotated examples, with timestamps or links for audio and animation",
      "Your first design or plan, with at least three decisions linked to your research",
      "A short plan covering what you’ll make, your influences, software, skills to practise and your first task"
    ],
    "submit": "Put everything in one document or presentation and upload it to the assignment in Teams.",
    "next": "Start with the small test in your plan. Compare the result with your reference and decide what you’d change next."
  },
  researchExamples: [
    {
      "id": "titanfall-2",
      "game": "Titanfall 2",
      "specialism": "Level design • Movement",
      "eyebrow": "Action blocks, flow & verticality",
      "image": "https://www.mapcore.org/uploads/monthly_2018_02/11.jpg.735f4558773e6dd1e7c365d92fa441ff.jpg",
      "imageAlt": "Elevated balcony looking down into an overgrown science atrium in Titanfall 2.",
      "imageCredit": "Screenshot: Mapcore level breakdown",
      "imageSource": "https://www.mapcore.org/articles/development/effect-and-cause-titanfall-2-level-breakdown-r96/",
      "look": "How height, route choices and time-shifting turn one space into different challenges.",
      "prompt": "Mark a vantage point, a possible route and where the next action happens.",
      "video": {
        "label": "Respawn developer talk • Action Blocks (GDC)",
        "url": "https://www.youtube.com/watch?v=CkHGuHd9BgU"
      },
      "article": {
        "label": "Effect and Cause • Level breakdown",
        "url": "https://www.mapcore.org/articles/development/effect-and-cause-titanfall-2-level-breakdown-r96/"
      }
    },
    {
      "id": "doom-eternal",
      "game": "DOOM Eternal",
      "specialism": "Gameplay design • Programming",
      "eyebrow": "Combat loops & player behaviour",
      "image": "https://www.pcgames.de/screenshots/1280x1024/2020/03/DoomEternal-PCGAMES-Test-Review003-pc-games.jpg",
      "imageAlt": "DOOM Eternal first-person combat against demons in a large stone arena.",
      "imageCredit": "Screenshot: PC Games",
      "imageSource": "https://www.pcgames.de/Doom-Eternal-Spiel-72610/Tests/Review-Video-Performance-Tuning-Release-Termin-1345835/2/",
      "look": "What encourages movement, target choice and the use of ammo, health and abilities.",
      "prompt": "Choose one combat rule. Explain what it makes the player do and sketch how you could prototype it.",
      "video": {
        "label": "id Software talk • DOOM (2016) combat design",
        "url": "https://www.youtube.com/watch?v=2KQNpQD8Ayo"
      },
      "article": {
        "label": "DOOM Eternal • Combat design interview",
        "url": "https://www.gamedeveloper.com/design/q-a-evolving-the-combat-design-of-id-software-s-i-doom-eternal-i-"
      }
    },
    {
      "id": "uncharted-4",
      "game": "Uncharted 4",
      "specialism": "3D modelling • Environment art",
      "eyebrow": "Concept to finished environment",
      "image": "https://www.gamepressure.com/uncharted4/gfx/word/8483640.jpg",
      "imageAlt": "Uncharted 4 jeep amid rocky tracks and trees in Madagascar.",
      "imageCredit": "Screenshot: Gamepressure",
      "imageSource": "https://www.gamepressure.com/uncharted4/not-a-cairn-in-the-world/zd8a3a",
      "look": "How terrain, materials, vegetation, props and landmarks make a space believable.",
      "prompt": "Identify three reusable assets. Sketch or list how you would model and texture one.",
      "video": {
        "label": "Naughty Dog • Cinematic Environment Production (GDC)",
        "url": "https://www.youtube.com/watch?v=bEIX-EQNZuQ"
      },
      "article": {
        "label": "Uncharted 4 • Environment pipeline",
        "url": "https://www.gamedeveloper.com/art/video-behind-i-uncharted-4-s-i-environment-production-pipeline"
      }
    },
    {
      "id": "hades",
      "game": "Hades",
      "specialism": "2D art • Character modelling",
      "eyebrow": "Style, silhouettes & hand-painted detail",
      "image": "https://images.ctfassets.net/5owu3y35gz1g/7mmFbBQ6ey6ke4dd7fQ72g/f4bca802a1f8f8ce130f8db728f167ee/night_Post_01.jpg?q=80&w=1920",
      "imageAlt": "Supergiant's illustrated character design of Nyx from Hades.",
      "imageCredit": "Character artwork: Supergiant Games",
      "imageSource": "https://www.supergiantgames.com/games/hades/",
      "look": "How strong silhouettes, colours and hand-painted detail keep characters recognisable.",
      "prompt": "Pick one character. Annotate shape, colour, costume and how the 2D art influences the model.",
      "video": {
        "label": "Supergiant • Making Nyx character art",
        "url": "https://www.youtube.com/watch?v=cYJ6d1ifSqA"
      },
      "article": {
        "label": "Hades • From painted design to 3D model",
        "url": "https://www.gamedeveloper.com/art/learn-how-supergiant-brought-i-hades-i-hand-painted-characters-to-life"
      }
    },
    {
      "id": "god-of-war",
      "game": "God of War Ragnarök",
      "specialism": "UI / UX • Player feedback",
      "eyebrow": "Readable information during action",
      "image": "https://cdn.playdome.hu/gallery/7845/image50.jpg",
      "imageAlt": "God of War Ragnarök combat scene with health and status HUD elements.",
      "imageCredit": "Screenshot: PlayDome",
      "imageSource": "https://www.playdome.hu/cikk/59377/god-of-war-ragnarok-teszt-sorsdonto-apa-fia-kaland",
      "look": "What the HUD shows, hides or emphasises while the player is fighting.",
      "prompt": "Annotate three UI elements. Explain what each communicates and when it matters.",
      "video": {
        "label": "Santa Monica Studio • UI for a AAA sequel (GDC)",
        "url": "https://www.youtube.com/watch?v=C5gfkeFXDq8"
      },
      "article": {
        "label": "Studio presentation • UI design process",
        "url": "https://sms.playstation.com/stories/gdc-2023-presentations/media/1001"
      }
    },
    {
      "id": "dead-space",
      "game": "Dead Space (2023)",
      "specialism": "Music & sound • Game systems",
      "eyebrow": "Fear, distance & dynamic audio",
      "image": "https://www.gamereactor.jp/media/66/conviertenosuno_3876693b.jpg",
      "imageAlt": "Dead Space remake: Isaac in a dark ship corridor with a creature ahead.",
      "imageCredit": "Screenshot: Gamereactor",
      "imageSource": "https://www.gamereactor.jp/dead-space-remake-1235693/",
      "look": "How breathing, distant sounds, occlusion and quiet sections build suspense.",
      "prompt": "Record a timecode for one sound. Explain how it changes what you expect or do next.",
      "video": {
        "label": "Motive • Audio occlusion developer deep dive",
        "url": "https://www.youtube.com/watch?v=4LzfGOT6bQo"
      },
      "article": {
        "label": "EA Motive • Audio developer breakdown",
        "url": "https://www.ea.com/ea-studios/motive/amp/news/focus-on-deadspace-audio-design"
      }
    },
    {
      "id": "dishonored-2",
      "game": "Dishonored 2",
      "specialism": "Level design • Player choice",
      "eyebrow": "Alternative routes & environmental storytelling",
      "image": "https://images.gamersyde.com/image_dishonored_2-32054-3262_0015.jpg",
      "imageAlt": "Dishonored 2 architecture and the streets of Karnaca.",
      "imageCredit": "Screenshot: Gamersyde",
      "imageSource": "https://www.gamersyde.com/news_e3_new_dishonored_2_screens-17959_en.html",
      "look": "How rooftops, doors and changing sight lines support different approaches.",
      "prompt": "Sketch two ways through the same area. What makes the routes feel different?",
      "video": {
        "label": "Arkane level designer • Dishonored 2 Q&A",
        "url": "https://www.youtube.com/watch?v=rb9_UHGu8HQ"
      },
      "article": {
        "label": "Bethesda / Arkane • Themed missions",
        "url": "https://bethesda.net/en-US/news/dishonored-2-inside-the-epic-themed-missions"
      }
    },
    {
      "id": "pyre",
      "game": "Pyre",
      "specialism": "Animation • VFX",
      "eyebrow": "Readable movement & stylised feedback",
      "image": "https://img.itch.zone/aW1hZ2UvMzkxMDQ1LzE5ODYyOTMuanBn/original/srppae.jpg",
      "imageAlt": "Pyre by Supergiant Games with characters and bright magic effects in a stylised arena.",
      "imageCredit": "Screenshot: Supergiant Games",
      "imageSource": "https://supergiant-games.itch.io/pyre",
      "look": "How poses, movement arcs and glowing effects explain actions without long instructions.",
      "prompt": "Capture an action sequence. Mark anticipation, main pose, impact and recovery.",
      "video": {
        "label": "Supergiant animator • Transistor & Pyre (GDC)",
        "url": "https://www.youtube.com/watch?v=g79fH5blPmU"
      },
      "article": {
        "label": "Supergiant animation process • GDC write-up",
        "url": "https://www.gamedeveloper.com/design/video-building-animating-characters-in-supergiant-s-i-transistor-i-i-pyre-i-"
      }
    }
  ],
  projects: [
    {
      id:'what-happened-here', icon:'✦', title:'What Happened Here?', role:'Environment / Level Design', time:'1–2 weeks',
      strap:'Build a space that tells a story. See what another player can work out from the objects you leave behind.',
      outcome:'Make a small playable environment in Unreal, mainly using the What Remains of Edith Finch assets. Let a player explore without your help. Can they tell who used the space, what normally happened there, what changed and what was left behind?',
      heroImage:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Workshop_interior_filled_with_tools%2C_wood_materials%2C_and_natural_light_illuminating_the_creative_space.jpg/960px-Workshop_interior_filled_with_tools%2C_wood_materials%2C_and_natural_light_illuminating_the_creative_space.jpg',
      heroFallback:'assets/book/best-practices/environmental-clues-dressing.webp',
      heroAlt:'A real working workshop filled with tools, timber, work surfaces and evidence of repeated use.',
      imageCaption:'REAL-WORLD REFERENCE: do not copy the room. Study why things are where they are. Tools cluster around work areas, materials gather near the job they belong to, paths stay clearer than storage zones, and repeated use creates wear and mess with a reason.',
      imageCredit:'Workshop interior — Nenad Stojković / Shixart1985, CC BY 2.0, Wikimedia Commons', imageLink:'https://commons.wikimedia.org/wiki/File:Workshop_interior_filled_with_tools,_wood_materials,_and_natural_light_illuminating_the_creative_space.jpg',
      secondaryImage:'assets/book/best-practices/environmental-clues-dressing.webp',
      secondaryAlt:'A before-and-after environment showing how carefully chosen props change a generic space into a story-rich scene.',
      secondaryCaption:'PRODUCTION REFERENCE: compare the two halves. The geometry barely changes; the story comes from deliberate set dressing. Props should explain use, history and behaviour — not simply fill empty floor.',
      theory:[
        {label:'GDC Vault — What Happened Here? Environmental Storytelling',url:'https://www.gdcvault.com/play/1012696/What-Happened-Here-Environmental'},
        {label:'What Remains of Edith Finch — official game page',url:'https://www.annapurna.com/interactive/what-remains-of-edith-finch'},
        {label:'Gone Home — official game page',url:'https://gonehome.com/'},
        {label:'Epic UE5 — Decal Materials',url:'https://dev.epicgames.com/documentation/unreal-engine/decal-materials-in-unreal-engine'},
        {label:'Hub — Lighting fundamentals',url:'#/design'},
        {label:'Hub — Sequencer / presentation guide',url:'#/tutorial/sequencer-master-guide'}
      ],
      briefRules:[
        'One small space. A bedroom, workshop, kitchen, office, shed, basement, tiny shop or short exterior is enough.',
        'Tell the story through the environment first. A note can support the scene, but a paragraph of text cannot be the scene.',
        'Build a clear BEFORE → EVENT → AFTER chain.',
        'Use at least five readable clues and make one of them the hero clue.',
        'Every prop needs a reason to exist. No Content Browser confetti.',
        'Someone who has not seen your work must be able to read the scene without you explaining it.'
      ],
      storyPrompts:[
        {title:'They left in a hurry',text:'Normal routine is still visible, but one interrupted action and one missing/abandoned object suggest a sudden departure.'},
        {title:'A repair went wrong',text:'The space shows repeated practical work. One failed repair, damaged object or improvised fix becomes the event.'},
        {title:'A celebration changed',text:'The room was prepared for something positive, but the aftermath suggests the evening did not finish as planned.'},
        {title:'Someone was hiding something',text:'Most of the room appears ordinary. One cluster of objects reveals a second use or secret behaviour.'},
        {title:'This room has not moved on',text:'Daily life stopped on one specific day. The player should feel the contrast between ordinary routine and frozen aftermath.'},
        {title:'Make your own',text:'Use the same structure: ordinary life → disruption → evidence. Keep the event simple enough to communicate physically.'}
      ],
      gameReferences:[
        {title:'What Remains of Edith Finch',look:'Personal objects, room identity, visual routes and spaces that feel owned by specific people.',url:'https://www.annapurna.com/interactive/what-remains-of-edith-finch'},
        {title:'Gone Home',look:'Domestic normality, absence, drawers/shelves/notes and how mundane objects become evidence.',url:'https://gonehome.com/'},
        {title:'The Last of Us',look:'Aftermath. Look for abandoned routines, improvised survival, blocked routes and objects that suggest who was here before.',url:'https://www.playstation.com/en-gb/games/the-last-of-us-part-i/'},
        {title:'BioShock',look:'Strong focal points, damaged spaces and props arranged to imply an event happened before the player arrived.',url:'https://store.playstation.com/en-gb/concept/216051'}
      ],
      learn:['Environmental storytelling','Set dressing with purpose','Before / Event / After logic','Clue hierarchy','Composition and player guidance','Lighting and sound as attention tools','Blind playtesting','Professional scene organisation'],
      stages:[
        {n:'01',title:'Write down what happened before opening Unreal',actions:[
          'Open a blank document, slide or piece of paper. Write the heading BEFORE.',
          'Under BEFORE, write one sentence saying who normally uses the space.',
          'Write one sentence saying what that person normally does there.',
          'Add the heading EVENT. Write one sentence describing the thing that changed the room.',
          'Add the heading AFTER. Write one sentence describing what the player arrives to find.',
          'Write a list of five physical clues the player could see. Do not use five notes or five pieces of text.',
          'Put a star beside one clue. This is your HERO CLUE — the clearest or most important piece of evidence.',
          'Read the whole idea aloud in under 30 seconds. If it needs lots of backstory to make sense, simplify it now.'
        ],why:'A room full of props cannot communicate a story you have not decided yet.',check:'You have four short statements: WHO / NORMAL ROUTINE / EVENT / AFTERMATH, plus five physical clues and one starred hero clue.',fix:'If your idea is “a murder happened” but nothing explains who lived there or what normal life looked like, add the BEFORE layer first.'},
        {n:'02',title:'Find references for how people use the space',actions:[
          'Collect 6–10 REAL photographs of the type of space you are making.',
          'Find at least three references that show people using the space.',
          'For each reference, circle or label one useful observation: storage, clutter, wear, object grouping, lighting, access or scale.',
          'Add 2–4 game/film references for mood or storytelling. Use them for ideas, not as something to copy exactly.',
          'Beside each game or film reference, write “What I’m taking from this” and name a detail you could use.',
          'If you can’t say how an image helps you design the scene, take it off the board.',
          'Put the reference board on your second screen or somewhere visible while you build.',
          'Before continuing, point to three reference details you intend to use in your own environment.'
        ],why:'A photo might show that people always leave keys beside a door. A game might put those keys under a lamp so you notice them as soon as you walk in.',check:'Point to one reference that tells you where someone would leave their things and another that shows signs of regular use.',fix:'If every image is concept art, go back and find photographs of real bedrooms, workshops, sheds, kitchens, offices or shops.'},
        {n:'03',title:'Create the level and organise the Outliner',actions:[
          'Open the Edith Finch asset project in Unreal Engine.',
          'Create or open the clean map you will use for the task. Save it immediately as L4_WHH_YourName.',
          'In the World Outliner, create folders named 01_ARCHITECTURE, 02_BEFORE, 03_EVENT_AFTER, 04_LIGHTING, 05_AUDIO and 06_HELPERS.',
          'Place a Player Start at the doorway or approach where you want the player to enter.',
          'Rotate the Player Start so the arrow points toward the first part of the room you want the player to see.',
          'Press Play and check where the player actually spawns and which direction they face.',
          'Move the Player Start until the first view is useful. Do not accept a spawn facing a blank wall.',
          'Save the level again before building.'
        ],why:'A clean Outliner and intentional starting view make the rest of the task easier to control and easier to present.',check:'Press Play: you spawn in the correct place, face into the scene, and the Outliner already has clear folders.',fix:'If Play starts somewhere unexpected, check that the correct GameMode/character is active and that the Player Start is not colliding with geometry.'},
        {n:'04',title:'Block out one small space',actions:[
          'Choose the smallest footprint that can tell your story. One room is enough.',
          'Use simple geometry or large Edith Finch architectural pieces to establish floor, walls, doorway and major furniture positions.',
          'Keep a Third Person character or known doorway nearby as a scale reference.',
          'Walk through the room in Play mode. Check doors, gaps and furniture spacing from player height.',
          'Stand at the Player Start and decide exactly where the first focal area will be.',
          'Move or rotate the largest shapes so they frame that focal area instead of fighting it.',
          'Remove any extra corridor, second room or empty corner that does not help the story.',
          'Take one blockout screenshot. This is your BEFORE-DRESSING evidence.'
        ],why:'Small scenes become detailed. Large scenes become empty. The task is storytelling density, not square metres.',check:'You can walk the whole playable area in a few seconds and already know where the player is likely to look first.',fix:'If you are building a house, street or huge warehouse, cut it down. Pick the single strongest room or corner.'},
        {n:'05',title:'Show an ordinary day in this space',actions:[
          'Ignore the dramatic event for a moment. Pretend nothing bad or unusual has happened yet.',
          'Choose three activity zones, for example bed + bedside table, desk + chair, workbench + tool storage.',
          'In each zone, place one anchor object first — the biggest object that explains what the area is for.',
          'Add 2–5 related props around each anchor object. Keep objects that are used together physically near each other.',
          'Rotate and offset repeated props so they do not look copied and pasted.',
          'Add at least one personal choice that says something about the occupant: hobby, taste, job, routine or habit.',
          'Add one sign of repeated use: worn area, stacked items, opened container, half-used material, moved chair or similar.',
          'Leave some clear floor and quiet wall space. Do not fill every centimetre.'
        ],why:'The event only means something if the player can understand what “normal” looked like before it happened.',check:'Hide the objects you added for the event. Can a new player still guess who uses the space and what they usually do there?',fix:'If props look evenly sprinkled across the floor, stop. Pull them into purposeful clusters around activities.'},
        {n:'06',title:'Change what the event would have affected',actions:[
          'Read your EVENT sentence again before touching the scene.',
          'Pick 3–5 existing objects that the event would physically change.',
          'Move, rotate, open, tip, break, remove or displace those objects in a way that follows cause and effect.',
          'Add one new object only if the event genuinely needs it.',
          'Use direction: knocked-over objects should suggest where force or movement came from.',
          'Use height and gravity: fallen items should land somewhere believable, not float or balance impossibly.',
          'Keep at least one area mostly untouched so the disturbance has contrast.',
          'Press Play and walk through. Ask yourself: can I see the EVENT without knowing the written story?'
        ],why:'Random destruction is noise. Cause-and-effect lets the player reconstruct what happened.',check:'Pick any damaged or moved object. What happened to it during the event?',fix:'If the answer is “because it looks messy”, undo it and make the change serve the event.'},
        {n:'07',title:'Decide how your five clues fit together',actions:[
          'Open your original five-clue list and find each clue in the level.',
          'Make CLUE 1 easy to notice from or near the entrance. It should create a question, not answer everything.',
          'Place CLUE 2 deeper into the room so the player has a reason to investigate.',
          'Place CLUE 3 so it confirms or develops the first idea.',
          'Make your starred HERO CLUE the strongest visual moment. Give it space around it instead of burying it in clutter.',
          'Use CLUE 5 as a consequence or reframe: something that changes, complicates or completes the player’s first interpretation.',
          'Make sure at least four of the five clues are physical/environmental rather than text.',
          'Stand in Play mode at each clue and check it can actually be seen from player height.'
        ],why:'A player might notice an open window first and muddy footprints second. The order changes what they suspect happened.',check:'Your five clues have different jobs: question → investigate → confirm → hero clue → consequence/reframe.',fix:'If all five clues say the same thing, change one so it adds new information rather than repeating the message.'},
        {n:'08',title:'Plan the first 30 seconds of play',actions:[
          'Press Play and do not move for three seconds. Write down the FIRST object your eye goes to.',
          'If it is not intentional, change the composition before adding more detail.',
          'Use a doorway, furniture edge, beam, shelf or other large shape to frame the intended first clue.',
          'Rotate chairs, tools, fallen objects or furniture so their lines subtly point toward useful areas.',
          'Use brighter/darker contrast to separate important clues from background clutter.',
          'Walk from the start to Clue 1, then to Clue 2, then toward the hero clue. Remove obstacles that make this route awkward by accident.',
          'If players miss a clue, adjust its position or lighting. Leave out floating arrows and objective markers.',
          'Ask a classmate to enter the level for ten seconds and point at the thing they noticed first.'
        ],why:'Players cannot interpret clues they never notice. Composition is part of level design, not decoration.',check:'Watch where your tester looks first. Do they spot the main clue or something that leads them towards it?',fix:'Strengthen framing, contrast, spacing or object orientation before making the clue physically bigger.'},
        {n:'09',title:'Light the clues so players can spot them',actions:[
          'Decide the main mood in one phrase: warm but abandoned, cold morning, emergency red spill, late-night workshop, etc.',
          'Use your existing main light setup first. Do not immediately add lots of tiny lights.',
          'Place or adjust one key practical light near the most important activity/focal area.',
          'Set intensity and attenuation so the light has a believable local effect instead of washing the whole room.',
          'Use colour temperature or subtle colour difference only where it supports the mood.',
          'Walk to every clue in Play mode and make sure it remains readable.',
          'If using Post Process, make small exposure/contrast changes and test them in Play mode.',
          'Take a screenshot, then temporarily disable the key light. If nothing important changes, the light is not doing a job.'
        ],why:'Lighting tells the eye where to go and separates narrative information from background detail.',check:'Stand where the player starts. Can you pick out the main clue? Walk into the shadows and check that you can still see the smaller clues.',fix:'If “moody” means “I cannot see anything”, increase local readability instead of turning the whole scene brighter.'},
        {n:'10',title:'Add local sounds and surface details',actions:[
          'Choose one background ambience that belongs to the location: rain, distant traffic, electrical hum, sea, wind, machinery or similar.',
          'Place an Ambient Sound actor in or near the room and assign the sound.',
          'Use attenuation so the sound belongs to this area instead of following the player across the whole level.',
          'Add one local sound source only if it helps a clue — for example a failing machine, dripping pipe, television or buzzing light.',
          'Add small decals/dirt/damage where repeated use or the EVENT would logically create them.',
          'Keep detail strongest around story areas and quieter elsewhere.',
          'Press Play with headphones and walk in/out of the area. Check volume and attenuation.',
          'Mute the audio once. If the story becomes clearer with it muted, your sound is distracting rather than helping.'
        ],why:'A dripping tap can draw a player towards a wet floor. If every object makes a noise, it’s harder to pick out that clue.',check:'Walk towards a sound, then away from it. Does it seem to come from the right object? Check that the busiest part of the room draws attention to a clue.',fix:'If every surface has grime and every object has a sound, remove half of it. Contrast makes detail noticeable.'},
        {n:'11',title:'Watch someone play without giving hints',actions:[
          'Save the level and invite a classmate who has not heard your story.',
          'Tell them only: “Explore this space and tell me what you think happened.”',
          'Do not point, prompt, explain or apologise while they play.',
          'Watch where they go first and write it down.',
          'When they finish, ask: Who used this place?',
          'Ask: What do you think happened here?',
          'Ask: Which three objects made you think that?',
          'Ask: Was anything confusing or did anything look important but turn out not to matter?',
          'Compare their answer with your BEFORE / EVENT / AFTER statement.',
          'Choose two changes based on the test and make them before asking a second person.'
        ],why:'If the story only works after the creator explains it, the environment is not yet doing the storytelling.',check:'Compare the tester’s account with your own. Which clues helped them work it out? Where did they get a different impression?',fix:'Do not solve confusion by adding an explanatory note first. Change prop placement, clue order, framing, lighting or evidence.'},
        {n:'12',title:'Check the level and prepare your evidence',actions:[
          'Open the World Outliner and move every important actor into the correct folder.',
          'Rename any major custom actors that are still called StaticMeshActor_42 or similar.',
          'Walk the complete scene in Play mode and look for bad collision, floating props, impossible scale and blocked routes.',
          'Check movable/static settings on lights and objects you changed. Do not leave everything Movable without a reason.',
          'Check the scene at PLAYER eye height, not only from the editor flying camera.',
          'Take one strong final screenshot from a view that communicates the environment clearly.',
          'Record a short player walkthrough showing the intended clue route without narration.',
          'Capture one screenshot of your organised Outliner and one development/blockout image.',
          'Write 3 short bullets explaining three storytelling decisions you made.',
          'Add your blind-playtest answers and the two changes you made because of them.'
        ],why:'Your screenshots show how you built the space. The playtest tells you whether the story came across.',check:'Can someone see the finished scene, follow how you made it and read what your tester thought had happened?',fix:'If your best screenshot only works from a camera position the player can never reach, capture an additional player-view image.'}
      ],
      deliver:['Playable small environment','BEFORE → EVENT → AFTER planning statement','Reference board with labelled observations','At least five physical narrative clues','One clear hero clue','Intentional player route / first focal point','Lighting + local audio pass','Blind playtest notes + changes','Blockout screenshot + final screenshot','Short player walkthrough','Organised Outliner evidence'],
      stretch:'Let the first three clues suggest one explanation. Add a later clue that makes the player reconsider. Ask your tester when they changed their mind.'
    },
    {
      id:'2d-visual-development', icon:'◈', title:'Visual Development — Design One Game Location', role:'2D Art', time:'1 week · 3 studio sessions',
      strap:'Sketch six ways to show one location. Choose the strongest idea and develop it into a finished concept image.',
      outcome:'Design one indoor, outdoor or partly covered location. Show how you used references, thumbnails, light and dark values and colour tests to get to your final image.',
      heroImage:'https://upload.wikimedia.org/wikipedia/commons/9/9c/An_original_Madonna%27s_Drowned_World_concept_sketch_by_production_designer_Bruce_Rodgers.jpg',
      heroFallback:'assets/tutorials/sequencer-master/virtual-filmmaking-p439.webp',
      heroAlt:'A production concept sketch exploring the look and staging of a large environment before final production.',
      imageCaption:'This is environment visual development: deciding what one place looks and feels like before production. Your place can be inside, outside or somewhere in-between. The early drawings are allowed to be rough — they exist to test composition, scale, mood and focal point.',
      imageCredit:'Bruce Rodgers — Drowned World production concept sketch (Public Domain), Wikimedia Commons', imageLink:'https://commons.wikimedia.org/wiki/File:An_original_Madonna%27s_Drowned_World_concept_sketch_by_production_designer_Bruce_Rodgers.jpg',
      secondaryImage:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Workshop%20Interior.jpg?width=1280',
      secondaryFallback:'assets/book/best-practices/environmental-clues-dressing.webp',
      secondaryAlt:'A real workshop interior filled with tools, machinery, storage and practical clutter.',
      secondaryCaption:'REAL-WORLD REFERENCE EXAMPLE: this happens to be an interior, but your project does not have to be. Study how the place is actually organised and used: scale, routes, storage, materials, wear, light and repeated shapes. If you choose an exterior, study the same things in streets, yards, rooftops, courtyards or landscapes. Workshop Interior — 35mmMan, CC BY 2.0, Wikimedia Commons.',
      theory:[
        {label:'GDC: Uncharted 2 Art Direction — 2D concept to finished game environment',url:'https://www.gdcvault.com/play/1012359/Uncharted-2-Art'},
        {label:'Naughty Dog: The Last of Us — Wasteland Beautiful',url:'https://www.naughtydog.com/blog/the_last_of_us_development_series_episode_2_wasteland_beautiful'},
        {label:'GDC: The Art of Uncharted 3 — colour scripts, sketches and environment design',url:'https://www.gdcvault.com/play/1016382/The-Art-of-Uncharted'}
      ],
      learn:['Using reference with purpose','Fast thumbnailing','Composition and value','Shape language','Colour keys','Focal points','Turning development into one finished concept'],
      scopeTitle:'What counts as one game location?',
      scopeLead:'Choose a place you can show in one image. A rooftop, a covered market stall or a room could all work.',
      scopeChoices:[
        {title:'INSIDE',text:'One contained interior: an arcade, workshop, bedroom, café corner, shrine, control room, spaceship bay or similar.'},
        {title:'OUTSIDE',text:'One small exterior pocket: an alley, rooftop, campsite, courtyard, street corner, beach-hut yard, ruined shrine or similar.'},
        {title:'IN-BETWEEN',text:'A covered or semi-open place: a market stall, train platform, greenhouse, underpass, porch, hangar doorway or similar.'}
      ],
      briefRules:[
        'Your final concept can be INSIDE, OUTSIDE or IN-BETWEEN. A room is only one possible choice.',
        'Design one contained location only — something the viewer can understand in one main image. Do not design a whole town, level or world.',
        'You do not need a character sheet, creature sheet or separate prop sheet. Small figures are optional only if they help show scale.',
        'Make six quick thumbnails — they are six composition ideas, not six finished drawings.',
        'Use real-world reference first, whether your place is a workshop, alley, rooftop, courtyard, campsite or fantasy location.',
        'Leave the early sketches rough. Save the detailed work for the image you choose.',
        'The Photoshop instructions below are the default. Krita, Procreate or another drawing app is fine if you create the same outcomes with equivalent tools.'
      ],
      promptTitle:'Pick a direction — inside, outside or in-between',
      promptLead:'Use one of these, change one, or invent your own. Notice that half of the examples are not rooms.',
      storyPrompts:[
        {title:'INSIDE — Seaside arcade after closing',text:'A small coastal arcade after closing. Machines provide most of the light and the space should feel fun at first glance but slightly strange on a longer look.'},
        {title:'INSIDE — Repair shop at night',text:'A cramped bike or electronics repair shop where every surface has a job and one unfinished repair becomes the focal point.'},
        {title:'OUTSIDE — Coastal bus stop in bad weather',text:'A lonely bus stop beside the sea. Wind, rain, road markings, shelter, lighting and surrounding buildings should make the place feel believable and exposed.'},
        {title:'OUTSIDE — Ruined hillside shrine',text:'A small abandoned shrine or monument on a path. Use terrain, vegetation, weathering and one strong silhouette to show age and purpose.'},
        {title:'IN-BETWEEN — Rooftop greenhouse',text:'A small improvised greenhouse on a city roof. The design should show reused materials, limited space, skyline context and how somebody actually works there.'},
        {title:'IN-BETWEEN — Night market stall',text:'One covered trader stall at closing time. Design the canopy, counter, stock, light sources and surrounding edge of the street around what is being sold and who runs it.'}
      ],
      gameReferences:[
        {title:'The Last of Us — Wasteland Beautiful',look:'Look for: real-world logic first, then contrast, overgrowth, light and story layered over believable spaces.',url:'https://www.naughtydog.com/blog/the_last_of_us_development_series_episode_2_wasteland_beautiful'},
        {title:'Uncharted 2 — Art Direction',look:'Look for: how rough 2D decisions become readable 3D spaces without losing the original composition and mood.',url:'https://www.gdcvault.com/play/1012359/Uncharted-2-Art'},
        {title:'Uncharted 3 — Concept Development',look:'Look for: colour scripts, environment sketches and how many ideas are explored before one direction is chosen.',url:'https://www.gdcvault.com/play/1016382/The-Art-of-Uncharted'}
      ],
      stages:[
        {n:'01',title:'Choose a location and write a short brief',actions:[
          'Open Word, OneNote or a blank text document. Title it Visual Development — Your Name.',
          'At the top write one of these three words in capitals: INSIDE, OUTSIDE or IN-BETWEEN.',
          'Now choose one contained location from the examples above, or invent your own. Do not choose a whole level, town or world.',
          'Write one sentence beginning: “I am designing…” Example: “I am designing an exposed coastal bus stop on a wet winter evening.”',
          'On the next line write: “Who uses this place?” Answer in one short sentence. If nobody uses it now, say who used to use it.',
          'On the next line write: “What is this place for?” Answer in one short sentence.',
          'Add a line called “TIME / WEATHER”. Write something useful such as late afternoon, blue hour, heavy rain, hot midday or clear moonlight.',
          'Choose four visual keywords. Good examples: cramped, exposed, improvised, faded, damp, ceremonial, cosy, industrial, cheerful, sterile, windswept, overgrown.',
          'Delete any keyword that is only a genre word such as fantasy, sci-fi or horror. Replace it with a detail someone could point to in the image.',
          'Write one visual problem you want the image to solve. Example: “The location should feel exposed and lonely, but the shelter must still be the obvious focal point.”',
          'Read the brief back. Ask: could one main concept image show this place clearly? If not, make the idea smaller.',
          'Save the document. You will use this sentence, time/weather and four keywords throughout the project.'
        ],why:'A covered bus stop and a closed waiting room might serve the same purpose, but you’d need different references, camera angles and lighting for each.',check:'Check your brief for the location type (INSIDE, OUTSIDE or IN-BETWEEN), one sentence about the place, time and weather, four visual keywords and one visual problem.',fix:'If your idea needs several streets, rooms or zones to explain it, zoom in. Pick the single most interesting place inside that larger idea.'},
        {n:'02',title:'Collect four real-world images and two media references',actions:[
          'Create a folder on your computer called VisualDev_Reference.',
          'Start with photographs of a real place like yours. For interiors use architecture, museums, workplaces and repair photos. For exteriors use street photography, maps/street view, travel photography, landscape or architecture sources.',
          'Save four real-world images that answer different questions: SPACE/LAYOUT, OBJECTS or LANDMARKS, MATERIALS, and LIGHT / WEATHER.',
          'Do not save four nearly identical images of the same angle.',
          'Now find two useful images from games, films, animation, theatre sets or concept art.',
          'Choose media images because they solve a specific problem — not simply because you like the game.',
          'Open Photoshop and choose File → New.',
          'Set Width to 1920 px, Height to 1080 px, Resolution to 72 ppi and Colour Mode to RGB Color, then click Create.',
          'Drag your six reference images onto the canvas and resize them into a simple board.',
          'Under EACH image, add a short label beginning “USE THIS FOR:” followed by one thing only — for example MATERIALS, LAYOUT, LIGHTING, CLUTTER, SHAPES or COLOUR.',
          'Add the source name or website under each image in smaller text.',
          'Save the file as VisualDev_ReferenceBoard.psd and export a JPEG copy.'
        ],why:'Professional reference gathering is question-led. The image is useful because it teaches you something specific about the place you are designing.',check:'Count six images, including at least four real-world references. Each note should explain what you want to learn from that image.',fix:'If your labels all say “mood”, your board is too vague. Replace images until you have reference for physical construction, objects, materials and space as well.'},
        {n:'03',title:'Set up six thumbnail boxes in Photoshop',actions:[
          'Choose File → New in Photoshop.',
          'Set Width to 1920 px, Height to 1080 px, Resolution to 72 ppi and Colour Mode to RGB Color.',
          'Click Create.',
          'Open Window → Layers if the Layers panel is not visible.',
          'Click the New Group icon at the bottom of the Layers panel and rename the group THUMBNAILS.',
          'Inside the group, create a new layer and rename it THUMBS.',
          'Press D on the keyboard to reset the foreground/background colours to black and white.',
          'Select the Brush Tool by pressing B.',
          'Choose a simple Hard Round brush. Do not use textured brushes yet.',
          'Draw six landscape boxes on the page: three across the top and three across the bottom.',
          'Leave enough space under each box to label it A, B, C, D, E or F.',
          'Save the file as VisualDev_Thumbnails.psd before you start drawing.'
        ],why:'One sheet keeps the ideas side by side so you can compare them instead of becoming attached to the first drawing.',check:'You have one 1920×1080 Photoshop file with six empty landscape boxes labelled A–F.',fix:'If the boxes are huge, make them smaller. A thumbnail should stay small enough that you cannot waste time drawing tiny detail.'},
        {n:'04',title:'Sketch six layouts using big shapes',actions:[
          'Zoom out until the whole 1920×1080 page is comfortably visible. Aim for roughly 25–33% zoom.',
          'Start in box A.',
          'Fill the box with a mid-grey base using your brush.',
          'Use black or dark grey to place the biggest shapes first: walls, floor, ceiling, large furniture, machinery, trees or architecture.',
          'Use white or light grey for one main focal area.',
          'Keep to roughly three values: dark, mid and light.',
          'Do not draw textures, bricks, screws, writing, small props or character faces.',
          'Stop after about four minutes even if the thumbnail feels unfinished.',
          'Move to box B and change the camera angle, arrangement or dominant shapes. Do not redraw A.',
          'Repeat until all six boxes contain genuinely different compositions.',
          'Look at all six at the same size. Put a small star beside the two that read most clearly.',
          'Save the PSD and export a JPEG named VisualDev_6_Thumbnails.jpg.'
        ],why:'Thumbnailing is for testing composition cheaply. The point is to discover alternatives before spending hours polishing one weak idea.',check:'Zoom out until the sketches are postage-stamp size. Can you still tell all six apart? Mark the two you want to develop.',fix:'If all six look like the same place from almost the same angle, make the differences more extreme: high/low camera, near/far focal point, open/tight framing, central/asymmetrical composition, or change which landmark dominates.'},
        {n:'05',title:'Redraw your two strongest ideas at a larger size',actions:[
          'Create a new 1920×1080 Photoshop document and save it as VisualDev_TwoDirections.psd.',
          'Split the canvas into a left half and a right half.',
          'Use your first starred thumbnail as the guide for the left side.',
          'Redraw it larger rather than simply scaling the tiny drawing up.',
          'Correct obvious perspective and proportion problems while you redraw.',
          'Add only the SECONDARY shapes that help explain the location: shelving, counters, windows, large props, beams, signs or vegetation.',
          'Keep the drawing mostly in three to five grey values.',
          'Repeat the process with your second starred thumbnail on the right side.',
          'Flip the canvas using Image → Image Rotation → Flip Canvas Horizontal and look for obvious composition problems.',
          'Flip it back.',
          'Write one sentence under each design saying what is stronger about it.',
          'Circle the direction you will take forward.'
        ],why:'A fresh sketch gives you room to move the main shapes and try a different viewpoint.',check:'You have two larger readable versions, each with stronger construction than the thumbnail, and you have chosen one to continue.',fix:'If you cannot choose, show both images to someone for a two-second read and ask which one tells them where to look first. Choose the clearer option unless you can fix the weaker one quickly.'},
        {n:'06',title:'Check light and dark values in greyscale',actions:[
          'Create a new Photoshop file called VisualDev_ValueTests.psd.',
          'Copy or redraw your chosen composition three times on the page.',
          'Keep all three versions completely greyscale.',
          'For Version 1, make the environment mostly dark and keep the focal point light.',
          'For Version 2, make the environment mostly light and make the focal point a darker shape.',
          'For Version 3, try a more balanced light/mid/dark arrangement.',
          'Keep the shapes the same so you are testing value, not redesigning the whole image.',
          'Zoom out to around 25%.',
          'Look at each version for only two seconds. Ask yourself where your eye lands first.',
          'Put a star next to the version with the clearest focal point.',
          'If none work, simplify the background and increase the difference between the focal area and everything around it.',
          'Export the sheet as VisualDev_ValueTests.jpg.'
        ],why:'Value controls readability. Colour is much easier to solve once the light and dark structure already tells the viewer where to look.',check:'One value version clearly tells the viewer where to look first even with no colour at all.',fix:'If your eye goes everywhere, too many areas have the same contrast. Reduce contrast away from the focal point.'},
        {n:'07',title:'Try three colour schemes on the same sketch',actions:[
          'Create a new Photoshop document called VisualDev_ColourKeys.psd.',
          'Place three copies of your winning value study on the page.',
          'Above the first copy, create a new layer and rename it WARM.',
          'Change that layer Blend Mode from Normal to Color.',
          'Paint broad colour over the image using no more than five main colours. Try a warm-dominant version.',
          'Create another Color blend layer above the second copy and rename it COOL.',
          'Make a cool-dominant version using no more than five main colours.',
          'Create a third Color blend layer above the final copy and rename it MIXED.',
          'Make a mixed version with one clear accent colour near the focal point.',
          'Do not add extra detail while colour testing. Keep the drawing underneath the same.',
          'View all three at 25–33% zoom and choose the version that best supports your four visual keywords.',
          'Write the four keywords above the chosen key and check the colours actually support them.',
          'Export the sheet as VisualDev_3_ColourKeys.jpg.'
        ],why:'Colour keys let you test mood quickly without destroying the composition or spending hours repainting the same scene.',check:'You have three clearly different colour directions, and one has been selected because it supports the brief rather than simply because it is your favourite colour.',fix:'If the three versions barely differ, exaggerate temperature and accent colour. This is a test, so the alternatives need to be visibly different.'},
        {n:'08',title:'Finish your chosen image',actions:[
          'Before opening a new document, look back at the word you chose in Stage 01: INSIDE, OUTSIDE or IN-BETWEEN. Your final image must still clearly read as that type of place.',
          'Create a new Photoshop document at 2560 × 1440 px, RGB Color, 72 ppi.',
          'Save it immediately as VisualDev_Final_KeyImage.psd.',
          'Place your chosen colour key into the document as a guide and scale it to fill the canvas.',
          'Create five layer groups named BG, MIDGROUND, FOREGROUND, LIGHT and DETAIL.',
          'Redraw or paint the biggest background shapes first. Do not start with small objects.',
          'Build the midground shapes that explain how the location works.',
          'Add foreground framing only if it improves depth or directs attention.',
          'Keep your reference board open beside the artwork and use it whenever you draw materials, objects or construction.',
          'Spend most detail around the focal area. Leave quieter areas simpler.',
          'Add material differences through edges, roughness cues, shape and controlled texture — not random noise everywhere.',
          'Use the LIGHT group for the main light direction and important pools of light.',
          'Zoom out every 10 minutes and check that the focal point still reads.',
          'Flip the canvas horizontally once and correct anything obviously leaning or distorted.',
          'Give yourself a clear finishing limit. Aim for a convincing concept image, not an endlessly polished illustration.',
          'Save the PSD, then choose File → Export → Export As and export a full-quality JPEG or PNG.'
        ],why:'Put the final image beside your first sketch. The earlier pages should show how you chose the composition, colours and lighting.',check:'The final image clearly matches the chosen thumbnail, value plan, colour key and four visual keywords.',fix:'If the final has become busy and generic, hide your DETAIL group and compare. Restore only the detail that helps explain the location or focal point.'},
        {n:'09',title:'Present your process on two boards',actions:[
          'Create a new 1920×1080 Photoshop document called VisualDev_Process_01.psd.',
          'Put your one-sentence brief and four keywords at the top.',
          'Place the six-image reference board underneath.',
          'Place your six thumbnails and the two larger directions on the same board.',
          'Add three short arrows or labels showing decisions you made. Keep each note to one sentence.',
          'Export this as VisualDev_Process_01.jpg.',
          'Create a second 1920×1080 document called VisualDev_Process_02.psd.',
          'Place the three value tests and three colour keys on the left or top.',
          'Place the final key image large on the rest of the page.',
          'Add three short notes: one composition decision, one colour/lighting decision and one reference-led design decision.',
          'Export this as VisualDev_Process_02.jpg.',
          'Put the two process JPEGs, final image and the important PSD files into one clearly named submission folder.',
          'Open every exported JPEG once and check that nothing is missing, cropped or unreadable.'
        ],why:'A good process presentation makes your thinking visible. It also stops the final image from looking like a lucky first attempt.',check:'Someone who was not in the lesson can follow reference → six ideas → two directions → value → colour → final without you explaining it.',fix:'If the process boards feel crowded, make images larger and remove text. The boards should show the journey visually, not become an essay.'}
      ],
      deliver:['Inside / Outside / In-between choice + one-sentence location brief + time/weather + four visual keywords','Six-image annotated reference board (4 real-world + 2 media)','6 quick thumbnails','2 larger developed directions','3 value tests','3 colour keys','1 finished environment key image','2 simple process boards'],
      stretch:'Try a different lighting setup on the same image. How does the location feel at night compared with daylight?'
    },
    {
      id:'3d-hero-prop', icon:'⬡', title:'Hero Prop — Recreate One Real Object for a Game', role:'3D Art', time:'1–2 weeks · 4–6 studio sessions',
      stageMode:'studio-checkpoint',
      strap:'Choose a real object you can study from several angles. Model it, unwrap the UVs, texture it and test it in Unreal.',
      outcome:'Make a game-ready prop at its real size. Compare its proportions with your references, check the shading and UVs, then show how the PBR materials look under lighting in Unreal.',
      heroImage:'https://upload.wikimedia.org/wikipedia/commons/a/a3/Vintage_Radio.jpg',
      heroFallback:'assets/modeling/book/topology-rounded-prop-p31.webp',
      heroAlt:'A real vintage radio made from a wooden case, metal and electronic components.',
      imageCaption:'REAL-WORLD REFERENCE: do not think only “radio”. Look at how it is constructed: case, dials, speaker, fasteners, seams, brackets and different materials. That construction is what you are recreating.',
      imageCredit:'Sven — Vintage Radio (CC BY 4.0), Wikimedia Commons', imageLink:'https://commons.wikimedia.org/wiki/File:Vintage_Radio.jpg',
      secondaryImage:'assets/modeling/book/topology-rounded-prop-p31.webp',
      secondaryAlt:'A rounded hard-surface prop shown as a shaded model and wireframe.',
      secondaryCaption:'MODELLING REFERENCE: polygon count is not the target. Use enough geometry to hold the silhouette and shading cleanly, then keep broad simple areas efficient.',
      scopeTitle:'Choose a prop you can actually finish well',
      scopeLead:'Could you finish this object in the time you have? Look for visible joins, several parts and at least two materials you can compare.',
      scopeChoices:[
        {title:'GOOD FIT',text:'Roughly 20–80 cm across, several visible parts, 2–4 materials and enough detail to reward a close-up. Examples: old radio, camera, lantern, desk fan, toolbox, wall phone, drill or small machine.'},
        {title:'TOO SIMPLE',text:'A plain mug, bottle, basic crate or single-material object with almost no construction. You may finish the shape quickly but have little modelling or material problem-solving to show.'},
        {title:'TOO BIG',text:'A full room, vehicle, character, complete engine or large machine. These become several projects at once and usually end as unfinished work.'}
      ],
      briefRules:[
        'One prop only. Do not turn this into an environment project.',
        'Use real reference. Photograph and measure the object yourself if you can.',
        'Work at believable real-world scale. Unreal uses centimetres, so keep the source asset consistent.',
        'Primary forms first, secondary forms second, tiny detail last.',
        'Model construction and function before decoration. A screw only belongs there if the object needs one there.',
        'Before you add an edge, ask what it changes about the outline, movement or shading.',
        'Pass a checker-material UV test before texturing.',
        'Make materials read as wood / metal / plastic / rubber / glass before adding scratches and dirt.',
        'Wear must have a cause: touch, friction, impact, water, heat, age or neglect.',
        'The prop is not finished until it imports into Unreal at the correct scale with clean shading and sensible material behaviour.'
      ],
      promptTitle:'Props that usually work well',
      promptLead:'You can choose something else. These examples simply have a useful mix of shape, construction and materials without becoming enormous.',
      storyPrompts:[
        {title:'Vintage radio / cassette player',text:'Strong main form plus dials, vents, seams, speaker areas and mixed wood / plastic / metal materials.'},
        {title:'Old camera',text:'Body, lens cylinders, buttons, grips, strap points and several material zones. Good for proportion and circular forms.'},
        {title:'Desk fan',text:'Housing, stand, cage, blades, controls and cable. Good for repeated radial forms and manufactured assembly.'},
        {title:'Camping lantern',text:'Clear silhouette, frame, handle, chamber, controls and useful metal / plastic / glass material contrast.'},
        {title:'Toolbox / power tool',text:'Hard-surface forms, grips, fasteners, labels and wear that can be linked directly to handling and use.'},
        {title:'Wall phone / small machine',text:'Several connected components, buttons or dials, cables and mounting details without becoming vehicle-scale.'}
      ],
      theory:[
        {label:'Hub — Topology Clinic: diagnose before you repair',url:'#/modeling/lesson/max-topology-clinic'},
        {label:'Hub — UVs: unwrap, checker, scale & packing',url:'#/modeling/lesson/max-uvs'},
        {label:'Hub — Material prep & Substance Painter handoff',url:'#/modeling/lesson/max-materials-substance'},
        {label:'Hub — Game Ready: pivot, FBX export & UE5 verification',url:'#/modeling/lesson/max-ue5-export'},
        {label:'80 Level — Designing Appealing Textures for a 3D Prop',url:'https://80.lv/articles/designing-appealing-textures-for-a-3d-prop-in-substance-3d-painter/'},
        {label:'Adobe — Bake Mesh Maps in Substance 3D Painter',url:'https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/how-to-bake-mesh-maps'}
      ],
      gameReferences:[
        {title:'Half-Life: Alyx',look:'Study everyday objects at very close range. Proportions, construction, labels and material response all need to survive inspection.',url:'https://www.half-life.com/en/alyx/'},
        {title:'The Last of Us Part I',look:'Look at how ordinary manufactured props show age and handling. Wear tends to gather where use and environment would actually cause it.',url:'https://www.playstation.com/en-gb/games/the-last-of-us-part-i/'},
        {title:'Control',look:'Office and industrial props use strong primary shapes and clear material separation before tiny detail is added.',url:'https://www.remedygames.com/games/control'},
        {title:'Death Stranding',look:'Equipment looks designed and assembled: panels, fasteners, handles, seams, labels and material changes explain how the object was manufactured.',url:'https://www.kojimaproductions.jp/en/death-stranding-ps4'}
      ],
      learn:['Reference analysis','Real-world scale and proportion','Primary / secondary / tertiary forms','Hard-surface modelling judgement','Topology and shading quality','UV seams / texel density / packing','Substance Painter mesh maps','PBR material definition','Logical wear','FBX handoff','Unreal validation','Portfolio breakdown presentation'],
      stages:[
        {n:'01',title:'Choose a prop you can measure and finish',
          make:'Choose a real object. Photograph it or find images from several angles so you can see how the parts join. Note its approximate dimensions and main materials.',
          focus:'Look for an object with several parts and at least two materials. A torch with a rubber grip and a metal body gives you both without taking on a whole scene.',
          check:'Can you see the front or a three-quarter view, a second angle and a close-up? Check you can measure or estimate the dimensions.',
          evidence:'One page showing the chosen object, approximate dimensions, main materials and 3–6 useful reference images.',
          fix:'If you cannot explain how the object is assembled from the reference you have, gather better reference or choose a different prop.'},
        {n:'02',title:'Collect views that show how the parts fit',
          make:'Collect full-object views, detail close-ups and material close-ups. Add notes for important dimensions, repeated parts, moving parts, seams, fasteners, surface changes and areas you do not yet understand.',
          focus:'Reference should answer questions. Look for thickness, depth, how parts overlap, what is separate, what is repeated and which surfaces are actually metal / plastic / wood / rubber / glass.',
          technical:'Keep all measurements in centimetres so the modelling file and Unreal handoff use the same real-world scale.',
          check:'You can point to reference for the front, side/depth, important details and each major material.',
          evidence:'A labelled reference board with dimensions and short construction notes.',
          fix:'If the board is mostly mood images, replace them with clearer technical reference. A beautiful photograph that hides the shape is not very useful for modelling.'},
        {n:'03',title:'Break the prop into simple shapes',
          make:'Annotate the object as PRIMARY, SECONDARY and TERTIARY forms. Decide which parts should be separate meshes, which parts repeat, which areas are symmetrical and which details could be texture rather than geometry.',
          focus:'Primary forms create the silhouette. Secondary forms explain construction. Tertiary forms reward close inspection. Do not let tiny details dictate the whole modelling plan.',
          check:'You can describe the object as a short list of buildable parts instead of one complicated shape.',
          evidence:'A simple annotated breakdown image or sketch showing the main forms and likely separate pieces.',
          fix:'If your breakdown contains dozens of tiny items but no clear large forms, zoom out and simplify it.'},
        {n:'04',title:'Block out the whole prop',
          make:'Build the whole object using simple geometry at real-world scale. Include every major part, but keep small controls, screws, seams and surface detail out for now.',
          focus:'Silhouette, overall dimensions, width-to-height relationships, depth, spacing between parts and where the object sits on the ground or mounting surface.',
          check:'In plain grey with no textures, the object is already recognisable and its proportions match the reference from several angles.',
          evidence:'A grey blockout screenshot beside the main reference, preferably from a similar camera angle.',
          fix:'If it only looks right from one angle, stop adding detail. Correct the major proportions first.'},
        {n:'05',title:'Model the separate parts and joins',
          make:'Refine the blockout into the actual manufactured pieces: housings, handles, frames, panels, lens barrels, switches, vents, gaps, brackets and other forms that explain how the object is built.',
          focus:'Thickness, joins, bevels, contact points and believable assembly. Ask how each part would be manufactured and attached in the real object.',
          check:'The model still reads clearly in grey, but now the viewer can understand how the major pieces fit together.',
          evidence:'One shaded screenshot and one reference comparison showing the secondary-form pass.',
          fix:'If the model feels like one melted lump, separate the construction more clearly. If it feels noisy, remove details that do not change silhouette, function or close-up quality.'},
        {n:'06',title:'Choose which small details need geometry',
          make:'Add the small details that matter at the intended camera distance: important fasteners, switches, grooves, vents, cable connections, raised logos or distinctive damage. Leave microscopic noise for texturing.',
          focus:'Use geometry for silhouette, depth and functional detail. Use normal / height / texture detail for shallow surface information where appropriate.',
          check:'At normal game distance the object is not noisy; at close-up distance there is enough detail to reward inspection.',
          evidence:'A close-up screenshot showing the best tertiary-detail area and the reference that informed it.',
          fix:'If you are modelling every scratch, label or tiny groove, decide whether that information belongs in the texture instead.'},
        {n:'07',title:'Check topology and shading before unwrapping',
          make:'Inspect the final mesh as both shaded and wireframe. Clean up areas that pinch, wobble, create broken normals or waste large amounts of geometry without changing the result.',
          focus:'Curves need enough segments to stay smooth. Flat areas can stay simpler. Edge density should follow shape change rather than being evenly heavy everywhere.',
          technical:'A clean result matters more than following one “perfect topology” recipe. Keep the silhouette and shading stable, remove accidental doubles / broken normals, and avoid destructive cleanup that creates a worse surface.',
          check:'The model shades cleanly under a plain material and the wireframe density makes sense for the forms being represented.',
          evidence:'One F4 / edged-faces screenshot showing the whole prop and one close-up of the most complex topology area.',
          fix:'If a surface only looks correct under a forgiving material or angle, repair the shading problem now rather than hoping the texture will hide it.'},
        {n:'08',title:'Test your UVs with a checker material',
          make:'Unwrap the prop into sensible shells, place seams where they are least disruptive, keep texel density reasonably consistent, give shells enough padding and pack the 0–1 space efficiently.',
          focus:'Straightforward, paintable UVs are better than clever UVs that stretch. Larger or hero-facing areas can justify more texture space when there is a clear reason.',
          technical:'Do not leave accidental overlaps. Mirrored or deliberately stacked shells are fine only when you understand the consequence. Aim for one 2K texture set for the core task unless there is a genuine reason to split it.',
          check:'A checker texture stays approximately square and similarly sized across the asset, with no obvious stretching on important visible areas.',
          evidence:'UV layout screenshot plus at least two checker-material screenshots from different views.',
          fix:'If the checker bends or changes size dramatically, fix the UVs before Painter. Do not paint around a broken unwrap.'},
        {n:'09',title:'Texture the materials before adding wear',
          make:'Texture the object in Substance Painter. Establish each major material first, then add broad variation, labels and finally restrained wear based on how the object would actually be handled or exposed.',
          focus:'Material identity comes from colour, roughness, metallic response, normal detail and scale together. Painted metal should not read like coloured plastic; rubber should not share the same roughness as polished metal.',
          technical:'Use a 2048 working texture set for the core task, DirectX normal format for Unreal, and bake the mesh maps your masks need. Check AO / Curvature / World Space Normal before relying on generators.',
          check:'The main materials are easy to identify before scratches are visible, and every major wear area has a believable cause such as touch, friction, impact, heat, water or age.',
          evidence:'One clean material screenshot, one close-up of the best material area and a small note explaining three wear decisions.',
          fix:'If the asset only looks interesting because every edge is chipped, reduce the wear and strengthen the underlying material definition.'},
        {n:'10',title:'Check scale, shading and materials in Unreal',
          make:'Export the finished mesh and textures, import them into Unreal and present the prop in a simple neutral test setup before adding dramatic presentation lighting.',
          focus:'Correct real-world scale, useful pivot, clean shading, correct texture interpretation and material response at both gameplay distance and close-up distance.',
          technical:'Keep the FBX at 1:1 centimetre scale. For a standard packed Painter export: Base Color → Base Color, Normal → Normal, ORM R → Ambient Occlusion, G → Roughness, B → Metallic. Packed data textures should not be treated as normal sRGB colour data.',
          check:'The prop arrives at the expected size, places predictably, shades correctly and the material still reads under neutral lighting.',
          evidence:'One neutral in-engine screenshot beside a known-scale object and one close-up showing the strongest material/detail area.',
          fix:'Repair problems at their source: scale/pivot/mesh issues in Max, UV or bake issues before Painter, texture issues in Painter. Avoid stacking compensating fixes in Unreal.'},
        {n:'11',title:'Compare the model with your reference and present it',
          make:'Do one final comparison against the original reference, fix the most visible mismatch, then create a clean presentation showing the final prop and the production decisions behind it.',
          focus:'Compare your render with the reference at the same size. Which difference stands out first? Check proportions, outline, materials and lighting before you add detail.',
          check:'Someone can look at the final images and understand what the object is, how closely it follows the reference, how the mesh is built, how the UVs are organised and how the materials work in engine.',
          evidence:'Final beauty image, neutral engine image, blockout comparison, wireframe, UV layout, texture/material view and 2–3 short notes explaining important decisions or a problem you solved.',
          fix:'If the breakdown is crowded, remove decorative text and make the useful images larger. The work should be readable without you standing beside it.'}
      ],
      deliver:['Chosen real object + dimensions','Labelled reference / construction board','Primary-secondary-tertiary form breakdown','Grey blockout comparison','Finished game-ready model','Wireframe / shading evidence','UV layout + checker proof','Substance Painter project + material evidence','2K PBR texture set','Unreal scale / pivot / material proof','Final beauty image + concise portfolio breakdown'],
      stretch:'Optional after the core prop is genuinely finished: create a separate high-poly bake, a sensible manual LOD, or a second condition/material state such as new vs heavily used. Do not start stretch work while the core asset still has proportion, UV or material problems.'
    },
    {
      id:'technical-audio', icon:'◉', title:'Fight Scene Sound Library', role:'Technical Audio / Sound Design', time:'1–2 weeks',
      strap:'Record and mix the sound for a short fight scene. Could someone follow the action with their eyes closed?',
      outcome:'Build a library of original sounds for a 30–45 second fight scene. Record the location, individual background sounds, movement and several takes of each impact. Mix them to show the build-up, the fight and the aftermath.',
      heroImage:'https://upload.wikimedia.org/wikipedia/commons/3/3c/Zoom_H5.jpg',
      heroFallback:'assets/book/best-practices/sequencer-audio-tracks.webp',
      heroAlt:'A portable field recorder used to capture location sound and Foley source recordings.',
      imageCaption:'REAL-WORLD REFERENCE: good sound design starts before the DAW. Listen to the space, get close enough to the source, leave headroom and record several performances. Clean source gives you far more freedom later.',
      imageCredit:'SkywalkerPL — Zoom H5 (CC BY 4.0), Wikimedia Commons', imageLink:'https://commons.wikimedia.org/wiki/File:Zoom_H5.jpg',
      secondaryImage:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Foley_Room_at_the_Sound_Design_Campus_%28cropped%29.jpg/1280px-Foley_Room_at_the_Sound_Design_Campus_%28cropped%29.jpg',
      secondaryFallback:'assets/book/best-practices/sequencer-audio-markers.webp',
      secondaryAlt:'A Foley room containing everyday objects and surfaces used to create sounds for picture.',
      secondaryCaption:'FOLEY REFERENCE: the object you record does not have to be the object on screen. What matters is whether the performance, texture and weight sell the action. A safe ordinary prop can become a convincing hit, scrape, weapon movement or fall.',
      secondaryCredit:'Sound Design Campus Foley Room — Wikimedia Commons',
      secondaryLink:'https://commons.wikimedia.org/wiki/File:Foley_Room_at_the_Sound_Design_Campus_(cropped).jpg',
      stageMode:'studio-checkpoint',
      stageHeading:'Build the fight in sound',
      stageLead:'Use your usual audio software. Listen back to each recording before packing away. If a take clips, lower the input level and record it again. Save examples as you go.',
      scopeTitle:'Your scene has four sound phases',
      scopeLead:'What can you hear in the location before the fight? Decide which sounds will drop out during the action and which will return afterwards.',
      scopeChoices:[
        {title:'1 — WORLD',text:'Where are we? Build one environmental bed plus small spot sounds that identify the location: wind, rain, room tone, traffic, machinery, birds, pipes, crowd bleed, fire, fluorescent buzz or similar.'},
        {title:'2 — BUILD-UP',text:'Something is about to happen. Use close detail such as footsteps, clothing, breathing if wanted, hand movement, stance changes, floor creaks, object handling, weapon handling or a sudden drop in ambience.'},
        {title:'3 — FIGHT',text:'Create movement, contact and consequence: swings / whooshes, footwork, dodges, blocks, body or surface impacts, falls, debris and a few stronger hero moments. Repeated actions need genuine variations.'},
        {title:'4 — AFTERMATH',text:'Do not end on the final hit and cut to silence by accident. Let the room return: ringing tail, debris settling, breath, distant ambience, a dropped object or the original environment coming back into focus.'}
      ],
      briefRules:[
        'Keep the fight in one location. Listen to how the same background sound changes as the action builds and dies away.',
        'The core library should be built mainly from your own recordings. A small credited CC0 / royalty-free layer is acceptable when a sound is impossible to capture safely, but downloaded packs must not become the project.',
        'Use a 30–45 second silent fight clip. Record your own, use a simple animation, or choose footage you are allowed to work with. Your job is the sound — keep the visuals simple and functional.',
        'Music is optional. It cannot replace ambience, Foley, movement, impacts and sound design.',
        'Repeated actions need variation. A punch, step or block should not fire the exact same recording every time.',
        'Record safely. Do not strike people, glass, blades, brittle objects or anything that can fragment. Use pads, cushions, cloth, wood, safe metal objects and other Foley substitutes.',
        'Vocals / grunts are optional. Nobody has to perform them. Get permission before recording another person.',
        'Keep RAW recordings separate from EDITED assets and DESIGNED / layered sounds so your process can be traced.',
        'Aim for clean 48 kHz / 24-bit source recording where your equipment allows it. Leave headroom and never accept clipping just because the take was exciting.',
        'Do not make every sound huge. Contrast, silence, distance and small detail are part of the fight.'
      ],
      promptTitle:'Choose one fight-scene direction',
      promptLead:'These are starting points, not scripts. Pick one location and decide who or what is fighting, how intense the scene is and what the listener should feel before the first impact.',
      storyPrompts:[
        {title:'Rainy back alley',text:'Wet footsteps, drainage, distant traffic and rain establish place. The build-up can be quiet and close before impacts splash back into the environment.'},
        {title:'Empty warehouse',text:'Long reverb, metal movement, concrete footwork, distant machinery and loose objects give every action a hard industrial tail.'},
        {title:'Forest ambush',text:'Wind, leaves, birds and distant wildlife create a living bed. Movement through foliage can reveal the threat before the fight begins.'},
        {title:'Fantasy tavern brawl',text:'Room tone, crowd bleed, wood, benches, mugs, fabric and heavy furniture give you lots of safe Foley possibilities and environmental reactions.'},
        {title:'Sci-fi corridor encounter',text:'Ventilation, electrical hums and doors create the world. Layer recorded mechanical material into designed impacts and technology sounds.'},
        {title:'Rooftop confrontation',text:'Wind, city wash, gravel, metal railings and distant sirens make the environment active before the first movement or hit.'}
      ],
      theory:[
        {label:'GameSound.org — game audio learning resources',url:'https://www.gamesound.org/'},
        {label:'God of War Ragnarök — combat, Foley, ambience & mixing interview',url:'https://www.asoundeffect.com/god-of-war-ragnarok-game-audio/'},
        {label:'Game Audio Network Guild — The Mix in The Last of Us',url:'https://www.audiogang.org/the-mix-in-the-last-of-us/'},
        {label:'Designing Sound — God of War sound design interview',url:'https://designingsound.org/2010/04/13/chuck-russom-special-god-of-war-i-ii-exclusive-interview/'},
        {label:'Epic UE5.8 — Audio Engine Overview',url:'https://dev.epicgames.com/documentation/unreal-engine/audio-engine-overview-in-unreal-engine'},
        {label:'Epic UE5.8 — Sound Attenuation',url:'https://dev.epicgames.com/documentation/unreal-engine/sound-attenuation-in-unreal-engine'}
      ],
      gameReferences:[
        {title:'God of War Ragnarök',look:'Listen for the shape around an impact: anticipation / movement before contact, the body of the hit, then a tail that belongs to the weapon and space. Big moments still sit inside a detailed world.',url:'https://www.asoundeffect.com/god-of-war-ragnarok-game-audio/'},
        {title:'The Last of Us',look:'Study the smaller details around melee: cloth, feet, body movement and close contact. Not every hit needs a giant cinematic sweetener to feel physical.',url:'https://www.audiogang.org/the-mix-in-the-last-of-us/'},
        {title:'Sifu',look:'Listen to rhythm and readability. Fast combat needs movement, contacts and environmental reactions to remain distinct rather than turning into one wall of noise.',url:'https://www.sifugame.com/'},
        {title:'Hellblade II',look:'Use as a perspective reference: close detail, space, breath and environmental sound can create tension before action. The listener should feel where they are, not just hear effects.',url:'https://www.xbox.com/en-GB/games/senuas-saga-hellblade-II'}
      ],
      learn:['Spotting a scene','Field recording','Foley performance','Safe source creation','Gain staging and headroom','Variation recording','Layered impact design','Attack / body / tail thinking','Ambience and spot effects','Editing and cleanup','Perspective / distance / reverb','Mix hierarchy','File naming and catalogue discipline'],
      stages:[
        {n:'01',title:'Choose a scene and plan what we’ll hear',
          make:'Choose one 30–45 second fight scene and one location. Write a one-sentence description of what happens, then divide it into WORLD → BUILD-UP → FIGHT → AFTERMATH. For each phase, list what the listener needs to hear and what should change.',
          focus:'Think about emotion and perspective before individual sound effects. Is the scene tense, frantic, clumsy, brutal, heroic, playful or frightening? Are we close to the action or watching from further away?',
          check:'Close your eyes and describe what you’d hear in each of the four phases. Could a listener tell when the fight starts and ends?',
          evidence:'One-page scene brief showing the location, tone, four phases and the chosen / supplied silent clip.',
          fix:'If your plan is only a list of punches and kicks, go back and design the WORLD and BUILD-UP first.'},
        {n:'02',title:'Mark each sound on a cue sheet',
          make:'Watch the clip muted several times. Mark the important sound moments in order: environmental changes, footsteps, clothing movement, object handling, swings, contacts, blocks, falls, debris and the final tail. Group them as must HEAR, SUPPORT and BACKGROUND.',
          focus:'Sound hierarchy. The listener cannot focus on twenty equally loud events at once. Decide which actions carry the story and which sounds simply support them.',
          technical:'Use rough timecode or seconds from the start. A simple table with TIME / ACTION / SOUND NEEDED / PRIORITY is enough.',
          check:'Another person could use your cue sheet to understand what needs recording without watching you work.',
          evidence:'Completed cue sheet / spotting list for the full 30–45 seconds.',
          fix:'If every tiny movement is marked must HEAR, reduce the list. Give priority to the actions that change the fight or the listener’s attention.'},
        {n:'03',title:'Choose safe props for recording Foley',
          make:'Turn the cue sheet into a recording list. Decide which everyday objects and surfaces can safely create each sound. Gather different cloth, shoes, cushions / pads, cardboard, wood, safe metal objects, gravel or dry material, bags, furniture and other useful textures.',
          focus:'You are recording convincing PERFORMANCE and MATERIAL, not literal violence. A safe prop can sound heavier, sharper or stranger after layering and processing.',
          technical:'Where possible record 48 kHz / 24-bit WAV. Monitor with headphones. Set levels so loud peaks have headroom — roughly -12 to -6 dBFS is a useful target zone, never 0 dBFS clipping.',
          check:'Every planned recording can be performed repeatedly without risking a person, the microphone or the room.',
          evidence:'Recording list showing sound needed → proposed Foley source / surface → location → any safety consideration.',
          fix:'If the plan involves hitting a person, swinging a real blade, breaking glass or smashing brittle material, replace it with a safer Foley method.'},
        {n:'04',title:'Record the background sound of the location',
          make:'Capture one main environmental bed for the location plus 4–6 identifiable spot sounds. Examples: wind, rain, room tone, pipes, ventilation, distant traffic, crowd bleed, birds, fire, machinery, fluorescent buzz, signs, doors or loose objects.',
          focus:'Can a listener guess where the fight takes place? Record enough background sound to loop it without an obvious repeat, such as the same car horn every few seconds.',
          technical:'Aim for at least 60–90 seconds of useful ambience source. Stereo is useful for environmental beds; close spot effects can often remain mono if their position should be controllable later.',
          check:'Play the environment with no fight sounds. A listener should be able to suggest what kind of place it is.',
          evidence:'Raw ambience take, edited loop / bed, and 4–6 labelled environmental spot sounds.',
          fix:'If the ambience is dominated by handling noise or one accidental loud event, re-record rather than trying to rescue the entire take with extreme processing.'},
        {n:'05',title:'Build tension before the first hit',
          make:'Create 6–8 close-detail sounds for the seconds before the first hit: footsteps, foot repositioning, cloth tension, hand movement, object / weapon handling, a floor creak, chair scrape, breath if wanted, or another small cue that suggests readiness and threat.',
          focus:'Small sounds become powerful when the scene gets quieter. Use proximity and detail to narrow the listener’s attention before the action opens up.',
          technical:'Record at least three useful performances for repeated build-up actions such as steps or handling. Change timing, weight, contact point or performance — not just pitch after recording.',
          check:'With the visuals hidden, the build-up sounds like something is ABOUT to happen even before the first impact.',
          evidence:'6–8 edited build-up assets plus the raw takes for at least one repeated action.',
          fix:'If the build-up already sounds like the climax, reduce size and loudness. Save your biggest transients and layers for the fight.'},
        {n:'06',title:'Record footsteps, cloth, swings and dodges',
          make:'Build a movement set for the fight: fast / medium whooshes, body or clothing movement, footwork, dodges, turns and any object movement the scene needs. Aim for several speeds and weights rather than one generic swoosh.',
          focus:'Movement tells the listener how FAST and HEAVY an action is before contact happens. A slow heavy swing should not have the same sound shape as a quick jab or dodge.',
          technical:'Keep microphone safety in mind when recording fast air movement. Move safe lightweight materials through the air away from people and equipment rather than swinging hard objects near the microphone.',
          check:'You can choose a movement sound that matches light / medium / heavy or slow / fast actions without reusing one file for everything.',
          evidence:'At least 6–8 edited movement sounds with clearly named variations.',
          fix:'If every whoosh sounds identical, change the material, speed, distance and direction of the performance.'},
        {n:'07',title:'Record impacts, blocks, falls and debris',
          make:'Record several families of contact sound: soft / body-like impacts using safe padded sources, hard surface hits, blocks / clashes, falls or heavy drops, and environmental reactions such as rattles, debris or furniture movement. Record 3–5 variations for actions that repeat.',
          focus:'Weight comes from performance and layers, not simply making the waveform louder. Capture different attack shapes: sharp, dull, heavy, brittle, hollow and resonant.',
          technical:'Protect hearing and equipment. Do not create dangerously loud impulses close to the microphone. Change microphone distance or use safer quieter source material if the recording is clipping.',
          check:'Your repeated impacts sound like the same FAMILY but not the exact same take. You also have at least one light, medium and heavy contact option.',
          evidence:'At least 10–12 edited contact / consequence sounds, including variation groups.',
          fix:'If impacts sound thin, do not immediately add bass boost. Record a separate low-body layer or resonant object and combine it later.'},
        {n:'08',title:'Layer sounds for three key moments',
          make:'Choose three important moments in the fight — for example the first hit, a major block / clash and the final fall. Build each from several complementary recordings. Think ATTACK → BODY → TEXTURE → TAIL rather than stacking five similar thuds.',
          focus:'Every layer needs a job. The attack gives timing, body gives weight, texture gives character and tail places the event in the environment. Remove layers that only make the sound muddier.',
          technical:'Keep the unprocessed source available. Align transients carefully, EQ competing layers only when needed, and leave headroom so the combined sound is not automatically clipping.',
          check:'Mute each layer one at a time. You can explain what it contributes, and the designed sound still matches the physical size and tone of the scene.',
          evidence:'Three finished hero sounds plus one screenshot / track breakdown showing the layers of your strongest design.',
          fix:'If the sound only feels bigger because it is louder, level-match it against the simpler version and improve the source / layering instead.'},
        {n:'09',title:'Edit and name the files so someone else can use them',
          make:'Select the strongest takes, trim unwanted silence, add tiny fades where needed, remove clicks / handling noise, match sensible levels and export clean assets. Organise RAW / EDITED / DESIGNED / AMBIENCE / MIX folders and use consistent names.',
          focus:'A library is a production tool. Another person should know what a file is without auditioning twenty versions called Final_Final_2.',
          technical:'Export final assets as 48 kHz WAV where possible. Example names: AMB_Alley_Rain_Loop_01.wav, SFX_Fight_Whoosh_Heavy_03.wav, SFX_Fight_Impact_Body_04.wav, SFX_Fight_Block_Metal_02.wav.',
          check:'Give someone five requests from your cue sheet. They should be able to find suitable files quickly without asking you which folder or filename you meant.',
          evidence:'Screenshot of the organised library plus a catalogue listing filename, category, short description, source / recording method and important processing.',
          fix:'If filenames depend on you remembering what “take7good.wav” means, rename them before mixing.'},
        {n:'10',title:'Mix the full 30–45 second scene',
          make:'Lay in the WORLD first, then the BUILD-UP, then movement and contacts, then the AFTERMATH. Use the cue sheet to place important events. Balance perspective, panning, space / reverb and level so the fight has clear foreground actions without losing the location.',
          focus:'Rhythm and contrast. Let quiet moments make loud moments matter. Decide what the audience should hear FIRST at each beat instead of pushing every sound to the front.',
          technical:'Keep the master out of clipping. Check the mix on headphones and ordinary speakers. Music can be added only after the sound effects / Foley mix already works on its own.',
          check:'Watch once with picture, then listen once without looking. You can still follow WORLD → BUILD-UP → FIGHT → AFTERMATH and identify the major actions from sound.',
          evidence:'Draft mix export and one timeline screenshot showing the main sound groups / tracks.',
          fix:'If the fight becomes a wall of noise, mute half the supporting sounds, rebalance the priorities and restore them only when they add something.'},
        {n:'11',title:'Test the mix with a listener and prepare the files',
          make:'Play the final mix to somebody who has not watched you build it. Ask where they think the scene takes place, when they knew a fight was coming, which three actions felt strongest, and where the mix became unclear. Make one deliberate revision pass from that feedback.',
          focus:'Judge communication, not whether the tester uses the same technical vocabulary as you. Their answers tell you whether the location, tension and impacts are reading.',
          check:'The revised version is clearer than the first draft and you can name at least two changes you made because of testing.',
          evidence:'Final mix / video, feedback notes, before-vs-after change notes, complete sound library and final catalogue / credits.',
          fix:'If feedback is “make everything louder”, identify the sound that actually needs more priority. Fix the hierarchy rather than raising the entire mix.'}
      ],
      deliver:['One 30–45 second silent fight clip / scene to redesign','Four-phase sound plan: WORLD → BUILD-UP → FIGHT → AFTERMATH','Cue sheet / spotting list','Safe Foley recording plan','1 main environment bed / loop + 4–6 environmental spot sounds','6–8 build-up / tension sounds','6–8 movement sounds','10–12 contact / consequence sounds with variations','3 layered hero sounds (included within the library total)','Approx. 25–35 finished, named library assets','Organised RAW / EDITED / DESIGNED folders','Sound catalogue + credits','Draft test feedback + revision notes','Final 30–45 second sound redesign / mix'],
      stretch:'Optional after the library and final mix are finished: implement a small selection in Unreal using randomised variations, attenuation / spatialisation and an ambience zone or MetaSound. The stretch is about interactive behaviour — not adding another 30 files.'
    },
    {
      id:'sequencer-cinematic', icon:'▶', title:'Sequencer Cinematic', role:'Cinematics / Animation', time:'1–2 weeks',
      strap:'Direct a short scene in Unreal Sequencer. Use camera position, timing, light and sound to draw attention to one event.',
      outcome:'Render a 30–45 second cinematic at 1080p. Use one location and 6–8 shots. Animate at least one change in the environment, check lighting and focus, and sync the sound to the action.',
      heroImage:'assets/tutorials/sequencer-master/virtual-filmmaking-p435.webp',
      heroAlt:'Unreal cinematic frame showing composition and safe-frame guides.',
      imageCaption:'Think like a director, not a level designer. The audience only sees the frame: decide what they notice first, what you hide, and exactly when you reveal it.',
      imageCredit:'UE5 virtual filmmaking reference — existing Hub guide', imageLink:'#/tutorial/sequencer-master-guide',
      secondaryImage:'assets/book/best-practices/sequencer-camera-timing.webp',
      secondaryAlt:'Sequencer timeline showing camera timing and cuts.',
      secondaryCaption:'The timeline is the edit. Camera placement matters, but shot order, shot length and the exact frame of a cut are what control the audience experience.',
      scopeTitle:'Choose one kind of cinematic moment',
      scopeLead:'Choose one moment you can show in one location in 30–45 seconds.',
      scopeChoices:[
        {title:'REVEAL',text:'The audience slowly discovers something: an open window, hidden object, message, damaged room, moving shadow or unexpected detail.'},
        {title:'TENSION',text:'Nothing huge needs to happen. Use waiting, sound, framing and a small change — a door moves, power fails, an object starts, a light passes outside.'},
        {title:'CHANGE',text:'Show the location shift from one state to another: darkness to power, calm to alarm, normal to disturbed, empty to active, safe to uncertain.'}
      ],
      briefRules:[
        'One location only. Treat the Edith Finch assets as a film set, not a level you must fully build.',
        'Aim for 30–45 seconds. Short and controlled is better than 90 seconds of filler.',
        'Use 6–8 purposeful shots. Every shot must reveal information, change attention or change emotion.',
        'Include at least one environmental event animated in Sequencer: door, light, prop, curtain, machine, object, weather cue or similar.',
        'Characters are optional. You do not need character animation to complete this pathway well.',
        'Camera movement is optional. A strong locked-off shot is better than a camera that moves for no reason.',
        'Do not explain the story with a paragraph of on-screen text. The images, edit and sound should do the work.',
        'Build a rough cut before polishing lighting, depth of field, materials or tiny set details.'
      ],
      promptTitle:'Need a moment to direct?',
      promptLead:'Try one of these ideas or write your own. Choose one location and decide what will change while the audience watches.',
      storyPrompts:[
        {title:'The power comes back',text:'Begin in near-darkness. Small emergency or practical lights guide us, then power returns and reveals something we did not notice before.'},
        {title:'The door should be locked',text:'Establish a quiet room. Draw attention toward a closed door. The handle moves, the door opens slightly, and the final shot reveals what changed.'},
        {title:'Someone left in a hurry',text:'Start wide and calm, then use closer details to reveal a disturbed route through the room. Finish on the strongest piece of evidence.'},
        {title:'Something starts by itself',text:'A radio, television, fan, toy, machine or light activates in an otherwise still space. Build anticipation before the action happens.'},
        {title:'There is something outside',text:'Keep the camera inside. Use a window, moving light, shadow, weather and sound to make the audience realise something is beyond the room.'},
        {title:'Make your own',text:'Write it as ESTABLISH → BUILD → REVEAL → RESOLVE. If you need several rooms or several major events, the idea is too large.'}
      ],
      gameReferences:[
        {title:'What Remains of Edith Finch',look:'Study how framing, movement through domestic spaces and small reveals turn ordinary objects into story beats.',url:'https://www.annapurna.com/interactive/what-remains-of-edith-finch'},
        {title:'INSIDE',look:'Look at strong silhouettes, controlled composition, restrained camera movement and how the frame tells you exactly where to look.',url:'https://playdead.com/games/inside/'},
        {title:'Firewatch',look:'Study quiet pacing, environmental framing, colour and how a small visual change can create tension without constant action.',url:'https://www.firewatchgame.com/'},
        {title:'Control',look:'Look for motivated camera movement, architectural framing, lighting changes and environmental events that make spaces feel dramatic.',url:'https://www.remedygames.com/games/control'}
      ],
      theory:[
        {label:'Hub: Sequencer Master Guide',url:'#/tutorial/sequencer-master-guide'},
        {label:'Hub: Cinematics Designer Studio',url:'#/design/cinematics'},
        {label:'Epic UE5.8: Cinematics and Movie Making',url:'https://dev.epicgames.com/documentation/unreal-engine/cinematics-and-movie-making-in-unreal-engine'},
        {label:'Epic UE5.8: Cine Camera Actor',url:'https://dev.epicgames.com/documentation/unreal-engine/cine-camera-actor-in-unreal-engine'},
        {label:'Epic UE5.8: Camera Cuts',url:'https://dev.epicgames.com/documentation/unreal-engine/creating-camera-cuts-using-sequencer-in-unreal-engine'},
        {label:'Epic UE5.8: Movie Render Pipeline',url:'https://dev.epicgames.com/documentation/unreal-engine/movie-render-pipeline-in-unreal-engine'}
      ],
      learn:['Visual storytelling','Shot purpose and shot size','Storyboarding','Cine Camera Actors','Camera Cuts','Sequencer keyframing','Motivated camera movement','Pacing and edit rhythm','Lighting and focus','Sound-image timing','Draft testing','Final rendering'],
      stages:[
        {n:'01',title:'Plan the story in four beats',actions:[
          'Write the name of your location at the top of a page. Keep it to one contained place.',
          'Write ESTABLISH and one sentence describing what the audience understands in the opening few seconds.',
          'Write BUILD and one sentence describing what makes the audience curious or uneasy.',
          'Write REVEAL and one sentence describing the main event or discovery.',
          'Write RESOLVE and one sentence describing the final image or feeling you want to leave us with.',
          'Circle the one most important visual moment. This is the shot the rest of the cinematic is building toward.',
          'Read the four beats aloud. If you need to explain extra history for them to make sense, simplify the idea.',
          'Set yourself the target: 30–45 seconds, 6–8 shots, one location.'
        ],why:'A cinematic this short needs one clean idea. The edit becomes much easier when you know what the audience should understand at each beat.',check:'You can pitch the whole cinematic as ESTABLISH → BUILD → REVEAL → RESOLVE in under 30 seconds.',fix:'If your idea has several characters, several rooms and multiple twists, choose the strongest single moment and cut the rest.'},
        {n:'02',title:'Sketch 6–8 shots before opening Sequencer',actions:[
          'Draw 6–8 empty rectangles on paper, a slide or a digital canvas. Artistic drawing skill is not being judged here.',
          'Make Shot 1 an establishing image that tells us where we are.',
          'Use the next shots to guide attention toward important details rather than showing everything at once.',
          'Give the REVEAL its own shot or a clearly planned reveal within a shot.',
          'Plan a final shot that lets the audience process what changed instead of cutting away instantly.',
          'Under every rectangle, write the shot size: WIDE, MEDIUM, CLOSE-UP or INSERT / DETAIL.',
          'Write STATIC or MOVE under every shot. If it moves, write the reason for the movement in a few words.',
          'Write an approximate duration under each shot. Add the times together and keep the plan inside 30–45 seconds.',
          'Put a star beside the two most important shots. These deserve the most polish later.'
        ],why:'A storyboard is an edit plan, not an art task. It stops Sequencer becoming the place where you randomly hunt for nice camera angles.',check:'Cover one storyboard frame. What would the audience miss if you cut that shot? Why cut there?',fix:'If two neighbouring shots show the same information at almost the same size, remove one or change its purpose.'},
        {n:'03',title:'Build what the camera can see',actions:[
          'Open the Edith Finch project or the asset library you have been given.',
          'Create / save a dedicated map for the cinematic with a clear name such as L4_CIN_YourName.',
          'Block the location using large architectural pieces first. Do not detail it yet.',
          'Place temporary cameras roughly where Shots 1, your REVEAL shot and your FINAL shot will be.',
          'Look through those cameras and identify the parts of the set that are actually visible.',
          'Dress those visible areas with the props needed for story, depth and composition.',
          'Leave unseen walls / rooms simple unless they cast an important shadow, reflection or light contribution.',
          'Check scale from camera height. A beautiful set still looks wrong if furniture, doors or props are obviously oversized.',
          'Take one screenshot showing the rough set before cinematic polish.'
        ],why:'This is virtual production. You are building a film set for specific frames, not completing an explorable environment.',check:'The three key camera views already contain enough geometry and props to communicate the place.',fix:'If you are spending time dressing a corridor the camera never sees, stop and move that effort into the important frames.'},
        {n:'04',title:'Set up a Level Sequence and Camera Cuts',actions:[
          'Create a Level Sequence asset inside a Cinematics folder and give it a clear name such as LS_L4_Cinematic_YourName.',
          'Open the sequence and choose one frame rate for the whole project. Use 24 fps unless your source footage or chosen delivery format clearly needs something different.',
          'Set the playback range to roughly 30–45 seconds. Do not leave several minutes of empty timeline.',
          'Add a Camera Cuts track.',
          'Create or add your first Cine Camera Actor and assign it to the Camera Cuts track.',
          'Add the actors you already know must animate during the main event.',
          'Save the sequence and the level.',
          'Play the empty timeline once from beginning to end so you know the sequence length is correct.'
        ],why:'Frame rate, sequence length and Camera Cuts are the foundations of the edit. Fixing them later can create unnecessary timing problems.',check:'The sequence plays at the intended frame rate, has a sensible end point and already contains a working Camera Cuts track.',fix:'If the viewport is not showing the cinematic camera during playback, check that the Camera Cuts section is assigned to the correct Cine Camera Actor.'},
        {n:'05',title:'Make a rough cut with fixed cameras',actions:[
          'Create the Cine Camera Actors needed for your planned 6–8 shots.',
          'Match each camera roughly to its storyboard frame. Do not worry about perfect lighting or depth of field yet.',
          'Add each camera to the Camera Cuts track in storyboard order.',
          'Set the rough duration of every shot using the timings written under your storyboard.',
          'Play the whole cinematic from beginning to end without stopping to polish individual shots.',
          'Trim any shot that feels like it is waiting for something to happen.',
          'Lengthen a shot only when the audience genuinely needs more time to notice or understand something.',
          'Make sure the REVEAL is not visible too early in a previous angle.',
          'Export or screen-record a rough cut if useful. This becomes evidence of your first edit.'
        ],why:'Editing works at the sequence level. A perfect Shot 2 cannot rescue a boring or confusing 40-second cut.',check:'Even with static cameras and basic lighting, the shot order communicates ESTABLISH → BUILD → REVEAL → RESOLVE.',fix:'If the rough cut feels flat, change shot order, shot size or timing before adding camera animation.'},
        {n:'06',title:'Decide where the viewer should look in each shot',actions:[
          'Review Shot 1. Make sure the location and important spatial relationship are readable without explanation.',
          'Review each detail shot. Move the camera closer rather than relying on extreme zoom or depth of field to force attention.',
          'Use a normal-looking focal length such as roughly 35–50 mm as a starting point, then go wider or longer only when the effect helps the shot.',
          'Check headroom / breathing room around the important subject and remove distracting objects touching the frame edges.',
          'For every planned camera move, write a reason: FOLLOW, REVEAL, APPROACH, WITHDRAW or REFRAME.',
          'Delete movement that exists only because a static camera felt “too simple”.',
          'If a camera moves, keyframe a clear start and end position. Keep the move readable rather than constantly wandering.',
          'Watch the cut once with the Sequencer controls hidden as much as possible and judge only the frames.'
        ],why:'Camera movement is not automatically cinematic. Shot size, angle, lens and stillness are all directing tools.',check:'Pause on any important frame and you can immediately tell what the audience is meant to look at.',fix:'If the eye does not know where to go, simplify the composition, move closer, change the angle or remove competing background detail.'},
        {n:'07',title:'Animate one change in the environment',actions:[
          'Choose the event from your four-beat plan: door opens, light fails, object falls, machine starts, curtain moves, prop slides, power returns or similar.',
          'Add the relevant actor / light / property to Sequencer.',
          'Place the first key before the event begins so the audience sees the normal state.',
          'Place the change keys at the exact moment the event happens.',
          'Add a final key only if the object or property needs a clear settled state.',
          'Play the event from several seconds before it starts. Judge anticipation, not only the motion itself.',
          'Check the event from the actual Camera Cut that sees it — not only from the free editor viewport.',
          'Adjust the camera timing if the important action begins before the audience is looking at it.',
          'Keep the animation physically believable unless the story deliberately calls for something unnatural.'
        ],why:'The environmental event is the cinematic’s action beat. The audience needs time to see the before-state, notice the change and understand the consequence.',check:'A new viewer can point to the exact moment something changed and describe what happened.',fix:'If the event is easy to miss, do not automatically make it bigger. First give it a clearer shot, stronger timing, light cue or sound cue.'},
        {n:'08',title:'Adjust the camera movement and timing of cuts',actions:[
          'Open the cut from the start and watch it without touching the mouse.',
          'Mark any camera or prop movement that starts or stops abruptly by accident.',
          'Use easing / curve shaping where movement should accelerate or settle naturally.',
          'Keep hard, mechanical movement only where it suits the object or moment.',
          'Check every cut around the REVEAL frame by frame. Move the cut earlier or later until the information lands cleanly.',
          'Look for shots with dead time at the beginning or end and trim them.',
          'Give the final shot enough time to register the consequence, but do not let it drift long after the idea is understood.',
          'Watch the whole sequence again at normal speed after every major timing change.'
        ],why:'Small timing changes completely alter tension and clarity. The audience feels the rhythm even when they cannot describe why.',check:'Watch the sequence at normal speed. Look for a camera that stops too early or a shot that lingers after the action.',fix:'If the sequence feels slow, do not speed up every animation. Remove dead frames and shorten redundant shots first.'},
        {n:'09',title:'Check lighting, lenses and focus',actions:[
          'Take Shot 1 and decide the main subject / focal area. Light for that subject first.',
          'Use brightness, colour temperature, shadow and practical light sources to separate the important area from the background.',
          'Repeat the check on the REVEAL shot. The audience should not need to search the frame for the important information.',
          'Set focus distance deliberately on close and medium shots. Do not leave important objects accidentally soft.',
          'Use depth of field only when it helps attention or mood. Avoid turning the whole background into blur by default.',
          'Check exposure across cuts so shots do not jump brighter / darker unintentionally.',
          'Check that the animated event still reads after the lighting pass.',
          'Capture a still from your best two shots for your final evidence.'
        ],why:'Lighting, focal length and focus direct attention. They should strengthen the edit you already built, not hide weak staging.',check:'Pause on your two starred shots and check the framing. Play them at normal speed. Can you still spot the subject straight away?',fix:'If you need extreme depth of field to make the subject visible, fix composition and lighting first.'},
        {n:'10',title:'Sync the sound to the action',actions:[
          'Add one environmental ambience that establishes the location: room tone, wind, rain, distant traffic, machinery or similar.',
          'Add 3–6 synchronised sounds for important visible actions such as footsteps, handle movement, door, switch, object impact or machine start.',
          'Give the main REVEAL / EVENT one deliberate hero sound or layered moment if it needs emphasis.',
          'Add music only if it genuinely improves the scene. Make sure the cinematic still works when the music is muted.',
          'Use silence or reduced ambience deliberately before an important event if it helps create contrast.',
          'Watch once focusing only on whether sounds happen at the exact visual moment they should.',
          'Balance the mix so ambience supports the scene without masking the important synchronised sounds.',
          'Play the whole piece from a normal listening level — do not judge it only with headphones turned up.'
        ],why:'Sound sells movement, space and anticipation. A small well-timed sound can make a simple animation feel much more convincing.',check:'Look away while the sequence plays. Can you hear when the action starts and when the reveal happens?',fix:'If everything feels equally loud, reduce background layers and protect the few sounds that need audience attention.'},
        {n:'11',title:'Show a draft to someone who hasn’t seen the plan',actions:[
          'Render a draft at 1920×1080 using the same frame rate as the Level Sequence.',
          'Make sure the draft has no editor UI, selection outlines, debug text or accidental viewport overlays.',
          'Watch the rendered file outside Unreal. Do not judge the final pacing only inside Sequencer.',
          'Show it to one person who has not watched you build it. Do not explain the story first.',
          'Ask: “Where are we?”, “What changed?”, “When did you realise something was happening?” and “Which shot was unclear?”',
          'Write down their answers before defending any decision.',
          'Choose at least two changes from the test: shot length, shot order, framing, event timing, lighting, focus or sound.',
          'Make those changes and render a second draft / final candidate.'
        ],why:'A cinematic either communicates to the audience or it does not. Blind testing exposes assumptions you stop noticing after hours in the editor.',check:'The tester can describe the main event and their answer is close to your intended ESTABLISH → BUILD → REVEAL → RESOLVE structure.',fix:'If they misunderstand the reveal, change the camera / edit / timing first. Do not solve it by adding explanatory text.'},
        {n:'12',title:'Render the final cut and save your evidence',actions:[
          'Watch the full sequence one final time for camera cuts, accidental clipping, focus errors, animation pops and missing sound.',
          'Render the final cinematic at 1920×1080 and the project frame rate using Movie Render Queue / the approved Unreal render workflow.',
          'Name the final file clearly: YourName_L4_SequencerCinematic_Final.',
          'Keep the final storyboard / shot plan beside the finished render.',
          'Capture one screenshot of the Sequencer timeline showing the Camera Cuts and main animated tracks.',
          'Choose 3 strong final frames that show composition, lighting and the reveal.',
          'Write three short production notes: one camera decision, one timing / edit decision and one lighting / sound decision.',
          'Package the render and evidence so somebody can understand the project without opening your Unreal file.'
        ],why:'The final evidence should show both the finished film and the decisions / process that produced it.',check:'Play the exported video. Check you’ve saved your shot plan, Sequencer and animation evidence, changes after testing and reasons for your editing choices.',fix:'If the evidence is only the final MP4, add the storyboard, timeline screenshot, three final frames and decision notes before you call the project finished.'}
      ],
      deliver:['One 30–45 second final in-engine cinematic','One contained location / film set','Four-beat plan: ESTABLISH → BUILD → REVEAL → RESOLVE','6–8 panel storyboard / shot list with shot size and approximate timing','Level Sequence with a working Camera Cuts track','6–8 purposeful Cine Camera shots','At least one animated environmental event','Lighting / lens / focus pass','Ambience plus synchronised sound pass','1080p draft render + blind-test notes','At least two revisions made from testing','Final 1080p render','Sequencer timeline screenshot + 3 strong final frames','Three short production notes explaining camera, edit and lighting / sound decisions'],
      stretch:'Edit a second version of the same event. Try changing the shot order, lenses or timing. Show both cuts to someone and ask what they understood differently.'
    },
    {
      id:'programming', icon:'⌘', title:'Blueprint Programmer Skill Missions', role:'Gameplay Programming — Blueprint', time:'Four linked guided builds',
      href:'#/skill-mission/arrays-maps-escape-room/start',
      strap:'Build a playable Escape Room in Blueprints. Keep the same game and improve it over four missions.',
      outcome:'Take a player from the start screen to the exit. Use Arrays and Maps for items, move the item data into Structs and Data Tables, turn repeated logic into Functions and use Blueprint Interfaces to handle interactions.',
      heroImage:'assets/tutorials/blueprint-foundations/maps-02-container-menu.webp',
      heroAlt:'Unreal Blueprint variable container menu showing collection types used for Arrays and Maps.',
      imageCaption:'Start small and finish the whole game. Mission 1 takes you from an empty Third Person project to battery → generator → key → locked exit → win screen before the later missions improve the architecture.',
      imageCredit:'UE5 Arrays & Maps reference — existing Hub guide', imageLink:'#/block/arrays-sets-maps',
      secondaryImage:'assets/tutorials/blueprint-foundations/structs-03-fields.webp',
      secondaryFallback:'assets/power-jam-programmer/03-powerstates-map-type.png',
      secondaryAlt:'Unreal Structure fields used to group related data.',
      secondaryCaption:'The same game grows with you: Mission 2 moves item data into Structs/Data Tables; Mission 3 extracts repeated logic into Functions; Mission 4 replaces repeated direct casts with Blueprint Interfaces and a reusable press-E interaction contract.',
      theory:[
        {label:'Start Mission 1 — Escape Room: Arrays & Maps',url:'#/skill-mission/arrays-maps-escape-room/start'},
        {label:'Building Block — Arrays, Sets & Maps',url:'#/block/arrays-sets-maps'},
        {label:'Building Block — Structs',url:'#/block/structs'},
        {label:'Building Block — Data Tables',url:'#/block/data-tables'},
        {label:'Building Block — Functions, Custom Events & Macros',url:'#/block/functions-events-macros'},
        {label:'Start Mission 4 — Blueprint Interfaces',url:'#/skill-mission/blueprint-interfaces-interaction/start'}
      ],
      learn:['Arrays and inventory state','Maps and key → value data','Branches and game flow','Widgets and start/win screens','Structs and Data Tables','Functions and reusable logic','Blueprint Interfaces and loose coupling','Testing one stage before unlocking the next'],
      stages:[
        {n:'01',title:'Mission 1 — Build the Escape Room with Arrays and Maps',do:'Start with the Third Person template and follow the guided mission from the room blockout through Start Menu, Battery pickup, Inventory Array, Generator, Key, item-description Map, locked Exit and Win Screen.',why:'You learn the containers inside a complete playable loop instead of isolated node exercises.',check:'You can start, collect the Battery, power the Generator, collect the Key, unlock the Exit, win and restart.',fix:'Do not jump ahead. Each mission page has its own DO THIS / why / CHECK steps; fix the current test before unlocking the next stage.'},
        {n:'02',title:'Mission 2 — Store item details in Structs and Data Tables',do:'Continue the same project. Group item fields in a Struct and move repeated item content into a Data Table so Blueprints ask for data instead of storing every value separately.',why:'This turns a one-off prototype into a system that can grow without duplicating variables and branches everywhere.',check:'Adding or changing an item is mainly a data edit rather than rewriting several Blueprints.',fix:'If item names, descriptions or properties are still scattered through graphs, move the content back to the shared data source.'},
        {n:'03',title:'Mission 3 — Reuse your inventory checks with Functions',do:'Continue the Escape Room again. Identify repeated logic, convert appropriate pieces into clearly named Functions and test that behaviour has not changed.',why:'Reusable functions make the project easier to read, debug and expand.',check:'Repeated implementation has reduced and another programmer can understand the important function names without tracing every wire.',fix:'Do not make one giant function. Give each function one clear job and keep game state where it belongs.'},
        {n:'04',title:'Mission 4 — Use Blueprint Interfaces for interactions',do:'Continue the same project. Build one press-E interaction caller, implement BPI_Interactable on pickups/Generator/doors, and use a player-facing Interface for inventory and power services.',why:'Interfaces let unrelated Actors communicate through capabilities rather than requiring the caller to know every concrete class.',check:'The same Character interaction call works with multiple unrelated Actors and converted world objects no longer require direct Cast To BP_ThirdPersonCharacter communication.',fix:'Keep the contract small, implement behaviour in the receiving Blueprint, and test Visibility trace collision before assuming the Interface is broken.'}
      ],
      deliver:['One working Escape Room built from start screen to win screen','Mission 1 completed: Arrays & Maps','Mission 2 completed: Structs & Data Tables','Mission 3 completed: Functions & reusable logic','Mission 4 completed: Blueprint Interfaces','Stage-by-stage testing evidence','Readable final Blueprint structure'],
      stretch:'After all four missions, add one new interactable puzzle object using the data-driven, reusable and Interface-based systems without editing the universal Character interaction caller.'
    },
    {
      id:'unreal-cpp-programming', icon:'C++', title:'Unreal C++ Programmer Path', role:'Gameplay Programming — C++', time:'Standalone cumulative pathway',
      href:'#/cpp-path',
      strap:'Start a new C++ project called L4CppTraining. You can start here even if you haven’t done the Blueprint missions.',
      outcome:'Set up L4CppTraining with the Third Person C++ template. Test the build with ASetupProbe, create ATrainingPickup and ATrainingDoor, then move your TArray<FName> inventory into a reusable UInventoryComponent that sends events.'
    }
  ]
};
