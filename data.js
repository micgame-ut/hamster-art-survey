// Art direction survey: question tree.
// Section -> questions -> options; an option's `sub` questions open when it is picked.
// refs are "<gameKey>_<screenshotIndex>" and map to img/<ref>.jpg (Steam store thumbnails).
window.SURVEY = [
{ id: "dir", title: "Direction", intro: "The big picture first: how the game should feel and how 2D and 3D mix.", qs: [
  { id: "dir_mood", multi: true, q: "What should the game feel like at first glance?", hint: "Pick up to two or three.", opts: [
    { id: "cozy", label: "Cozy and cute", note: "Soft shapes, warm light, friendly creatures. Apollo as a mascot.", refs: ["shorthike_0", "lilgator_2", "spiritfarer_0"] },
    { id: "arcade", label: "Loud retro arcade", note: "High contrast, score-chasing energy, screens full of light and numbers.", refs: ["geowars3_0", "nuclearthrone_2", "vampsurv_0"] },
    { id: "cosmic", label: "Cosmic and dreamlike", note: "Surreal colour, music-video pacing, space as a mood rather than a place.", refs: ["gris_2", "sayonara_0", "oriwotw_2"] },
    { id: "scifi", label: "Sleek sci-fi", note: "Clean hard-surface tech, glowing UI, believable space.", refs: ["everspace2_0", "destiny2_2", "ghostrunner_2"] },
    { id: "comic", label: "Comic-book energy", note: "Ink lines, bold type, impact frames, attitude.", refs: ["hifirush_0", "borderlands3_0", "persona5_2"] }
  ]},
  { id: "dir_dim", q: "How should 2D and 3D mix?", hint: "Today: 3D asteroids, ship and planets with a 2D pixel UI. The game stays 3D either way.", opts: [
    { id: "full3d", label: "Full 3D", note: "Everything is a lit 3D model, including pickups and effects.", refs: ["ratchet_2", "ror2_0"] },
    { id: "looks2d", label: "3D made to look 2D", note: "3D models with toon shading and line work so frames read like drawings.", refs: ["ggstrive_0", "sable_0", "bombrush_2"] },
    { id: "hybrid", label: "3D models with 2D effects and accents", note: "Everything is modeled in 3D, but hits, explosions, speed lines and comic lettering are drawn flat on top.", refs: ["hifirush_0", "voidbastards_2", "sparkingzero_2", "okami_0"] },
    { id: "billboard", label: "3D world, 2D billboard characters", note: "Paper-cutout style: flat drawn characters, enemies and pickups that always face the camera inside the 3D tunnel (HD-2D games like Octopath Traveler do this with pixel art).", refs: ["bornofbread_0", "bugfables_0", "dst_0", "octopath2_0"] }
  ]}
]},
{ id: "model", title: "3D models", intro: "How asteroids, the ship, Apollo, enemies and planets are built and shaded.", qs: [
  { id: "m_poly", q: "Geometry detail", hint: "How many polygons, and how visible the faceting is.", opts: [
    { id: "low", label: "Low-poly", note: "Few polygons and readable silhouettes. Cheap, fast to make, ages well.", refs: ["gunfire_0", "superhot_0", "shorthike_0"], sub: [
      { id: "m_low", q: "Which low-poly flavour?", opts: [
        { id: "facet", label: "Faceted, flat-shaded", note: "Every face reads as a flat plane of colour.", refs: ["gunfire_2", "polytopia_2", "tunic_0"] },
        { id: "psx", label: "PSX retro", note: "Wobbly vertices, low-res textures, fog. 1997 on purpose.", refs: ["dusk_2", "pseudoregalia_0", "devildaggers_0"] },
        { id: "toy", label: "Smooth and toy-like", note: "Low-poly but with soft normals and rounded bevels, like painted wooden toys.", refs: ["townscaper_0", "lilgator_2", "dorfromantik_0"] },
        { id: "voxel", label: "Voxel / blocky", note: "Built from cubes; destruction can chip pieces off.", refs: ["teardown_0", "teardown_2"] }
      ]}
    ]},
    { id: "mid", label: "Mid-poly stylized", note: "Enough detail for clean curves, but shapes stay simple and graphic.", refs: ["deathsdoor_0", "ror2_0", "cotl_2"], sub: [
      { id: "m_mid", q: "Shape language", opts: [
        { id: "chunky", label: "Chunky and rounded (vinyl toy)", note: "Big soft forms, few small details.", refs: ["ror2_0", "astroneer_0", "goose_0"] },
        { id: "angular", label: "Angular and graphic", note: "Sharp wedges and strong diagonals.", refs: ["sable_0", "tunic_2", "furi_0"] },
        { id: "sculpt", label: "Sculpted cartoon", note: "Exaggerated, squashy, hand-sculpted forms.", refs: ["crash_0", "spyro_0", "psychonauts2_0"] }
      ]}
    ]},
    { id: "high", label: "High-poly", note: "Dense detail: closest to film or AAA. Costs the most art time.", refs: ["ratchet_0", "ittakestwo_2", "doometernal_0"], sub: [
      { id: "m_high", q: "High-poly towards what?", opts: [
        { id: "film", label: "Animated-film look", note: "High detail with cartoon proportions and saturated colour.", refs: ["ratchet_0", "ittakestwo_0", "psychonauts2_0"] },
        { id: "real", label: "Realistic", note: "Real-world materials and proportions.", refs: ["eldenring_2", "cyberpunk_2", "control_0"] }
      ]}
    ]}
  ]},
  { id: "m_shade", q: "Shading model", hint: "PBR imitates real light; NPR (non-photoreal) is any stylized lighting.", opts: [
    { id: "pbr", label: "PBR (physically based)", note: "Metal, roughness and real light falloff. Today's gold ship is PBR.", refs: ["ratchet_2", "doometernal_2", "everspace2_0"], sub: [
      { id: "m_pbr", q: "Which kind of PBR?", opts: [
        { id: "realpbr", label: "Realistic PBR", note: "Grounded materials, grime, subtle colour.", refs: ["cyberpunk_0", "eldenring_0", "control_0"] },
        { id: "stylpbr", label: "Stylized PBR", note: "Real lighting on simplified, saturated, toy-like materials.", refs: ["ratchet_0", "ittakestwo_2", "crash_0"] }
      ]}
    ]},
    { id: "npr", label: "NPR (stylized)", note: "Lighting is designed, not simulated: bands, lines, brush strokes or flat colour.", refs: ["ggstrive_0", "sable_0", "hades_2"], sub: [
      { id: "m_npr", q: "Which NPR family?", opts: [
        { id: "cel", label: "Toon / cel shading", note: "Light drawn as a few hard or soft bands.", refs: ["hifirush_0", "ggstrive_2", "ninokuni_0"], sub: [
          { id: "m_cel", q: "Cel style", opts: [
            { id: "hard", label: "Hard two-tone (anime)", note: "One crisp shadow edge, often hand-tuned per model.", refs: ["ggstrive_0", "dbfz_2", "hifirush_0"] },
            { id: "soft", label: "Soft ramp (storybook)", note: "Gentle gradient bands, warm and painterly.", refs: ["ninokuni_2", "ninokuni_0", "tchia_0"] },
            { id: "comic", label: "Ink-hatched comic", note: "Cel bands plus hand-drawn hatching and heavy ink.", refs: ["borderlands3_0", "borderlands3_2"] }
          ]}
        ]},
        { id: "paint", label: "Painterly", note: "Surfaces look painted with visible strokes.", refs: ["okami_2", "hades_0", "disco_0"], sub: [
          { id: "m_paint", q: "Painterly style", opts: [
            { id: "brush", label: "Ink-brush (sumi-e)", note: "Calligraphic outlines and paper texture.", refs: ["okami_2", "okami_0"] },
            { id: "hades", label: "Painted textures + strong light", note: "Hand-painted surfaces lit by bold coloured lights.", refs: ["hades_0", "hades2_2", "cotl_0"] },
            { id: "oil", label: "Oil / impressionist", note: "Loose, textured, gallery-painting surfaces.", refs: ["disco_0", "gris_0"] }
          ]}
        ]},
        { id: "flat", label: "Flat colour", note: "Little or no shading; shapes and colour do the work.", refs: ["sable_0", "superhot_0", "goose_2"], sub: [
          { id: "m_flat", q: "Flat style", opts: [
            { id: "moebius", label: "Moebius line art", note: "Flat fills with fine ink lines, like a French comic.", refs: ["sable_0", "sable_2"] },
            { id: "blocks", label: "Pure colour blocks", note: "No lines; each object is one or two colours.", refs: ["superhot_0", "goose_2", "firewatch_0"] }
          ]}
        ]},
        { id: "softlit", label: "Soft stylized lighting", note: "Simple shapes with smooth, soft-bounce lighting; no hard bands.", refs: ["tunic_0", "deathsdoor_0", "lilgator_2"] }
      ]}
    ]},
    { id: "mix", label: "Hybrid", note: "PBR environment, toon characters and FX (or the other way round).", refs: ["psychonauts2_2", "ror2_2"] }
  ]},
  { id: "m_tex", q: "Texturing", opts: [
    { id: "handpaint", label: "Hand-painted textures", note: "Light, shadow and wear painted into the colour map. Today's asteroids lean this way.", refs: ["hades_2", "deathsdoor_2", "cotl_2"] },
    { id: "vcol", label: "Colour only, no textures", note: "Vertex colour or flat materials. Very clean, very cheap.", refs: ["townscaper_2", "goose_0", "polytopia_2"] },
    { id: "atlas", label: "Gradient palette atlas", note: "Models sample a small shared palette image for soft gradients.", refs: ["lilgator_0", "tunic_2", "ror2_0"] },
    { id: "pbrtex", label: "Full PBR texture sets", note: "Albedo, normal, roughness and metal maps per asset.", refs: ["eldenring_2", "doometernal_2", "cyberpunk_2"] },
    { id: "lowres", label: "Low-res / pixelated textures", note: "Tiny textures with point filtering, often with modern lighting.", refs: ["dusk_0", "pseudoregalia_2", "valheim_2"] }
  ]},
  { id: "m_line", q: "Outlines on 3D objects", hint: "Today: thick black outlines on some asteroids, none elsewhere.", opts: [
    { id: "none", label: "None", note: "Shapes separate by colour and light alone.", refs: ["ratchet_2", "townscaper_0"] },
    { id: "thin", label: "Thin ink lines", note: "Inner and outer lines like a drawing.", refs: ["borderlands3_0", "hifirush_0", "sable_0"] },
    { id: "thick", label: "Thick graphic outline", note: "A bold silhouette stroke so objects pop off the background.", refs: ["deathsdoor_0", "cotl_2"] },
    { id: "rim", label: "Rim light instead of lines", note: "A glowing edge separates objects from dark space.", refs: ["oriwotw_2", "hades2_0", "destiny2_2"] }
  ]}
]},
{ id: "char", title: "Characters", intro: "Apollo, the hamster-ball ship and the enemies.", qs: [
  { id: "c_apollo", q: "How should Apollo look?", opts: [
    { id: "mascot", label: "Cartoon mascot", note: "Expressive, squash-and-stretch, big eyes.", refs: ["ratchet_0", "crash_0", "spyro_0"] },
    { id: "chibi", label: "Chibi / plush", note: "Two or three heads tall, round and soft.", refs: ["cotl_0", "lilgator_2", "deathsdoor_0"] },
    { id: "anime", label: "Anime", note: "Clean anime proportions and cel shading.", refs: ["ggstrive_0", "persona5_2"] },
    { id: "pixel", label: "Pixel sprite", note: "A small, readable pixel character.", refs: ["celeste_0", "eastward_2"] }
  ]},
  { id: "c_ship", q: "The hamster-ball ship", hint: "Today: a glossy gold-chrome wheel.", opts: [
    { id: "glossy", label: "Glossy collectible", note: "Shiny toy-like metal and glass, like today but cleaner.", refs: ["ratchet_0", "ittakestwo_0"] },
    { id: "chunky", label: "Chunky toon", note: "Matte, rounded, few colours, readable at a glance.", refs: ["ror2_0", "astroneer_0"] },
    { id: "sleek", label: "Sleek sci-fi", note: "Panel lines, lights and thrusters like a real fighter craft.", refs: ["everspace2_0", "destiny2_2"] },
    { id: "graphic", label: "Graphic / iconic", note: "A simple glowing shape, more symbol than machine.", refs: ["thumper_0", "geowars3_2"] }
  ]},
  { id: "c_proportion", q: "Character proportions overall", opts: [
    { id: "chibi", label: "Chibi (super-deformed)", note: "Big heads, tiny bodies.", refs: ["cotl_0", "deathsdoor_2", "lilgator_2"] },
    { id: "cartoon", label: "Cartoon", note: "Stretchy limbs and exaggerated poses.", refs: ["crash_0", "ratchet_0", "psychonauts2_0"] },
    { id: "anime", label: "Anime", note: "Stylized but human-like.", refs: ["ggstrive_0", "persona5_2", "hifirush_2"] },
    { id: "semireal", label: "Semi-realistic", note: "Grounded anatomy and design.", refs: ["returnal_2", "destiny2_0"] }
  ]},
  { id: "c_enemy", multi: true, q: "Enemy design language", hint: "Today: plain coloured spheres and cubes (placeholders).", opts: [
    { id: "critter", label: "Cute alien critters", note: "Creatures with faces and personality.", refs: ["gunfire_0", "cotl_2", "ror2_0"] },
    { id: "robot", label: "Robots and drones", note: "Mechanical enemies with readable weak points.", refs: ["ratchet_0", "itb_0", "ratchet_2"] },
    { id: "shapes", label: "Abstract geometry", note: "Glowing shapes; each role is a shape and colour.", refs: ["geowars3_2", "rez_0", "superhot_2"] },
    { id: "eldritch", label: "Eldritch space horror", note: "Tentacles, eyes and bioluminescence.", refs: ["returnal_0", "returnal_2", "outerwilds_2"] },
    { id: "rocks", label: "Living asteroids / space junk", note: "Enemies grown from the same rocks and debris as the field.", refs: ["nms_0", "everspace2_0", "elite_2"] }
  ]}
]},
{ id: "two", title: "2D art", intro: "Sprites, icons, card art and anything drawn.", qs: [
  { id: "t_tech", q: "Main 2D technique", opts: [
    { id: "pixel", label: "Pixel art", note: "Matches today's PublicPixel UI.", refs: ["celeste_0", "eastward_0", "nuclearthrone_2"], sub: [
      { id: "t_pixel", q: "Pixel density and treatment", opts: [
        { id: "lo", label: "Low-res 8/16-bit", note: "Big pixels, limited palette.", refs: ["downwell_0", "minit_0", "celeste_2"] },
        { id: "hd", label: "HD pixel art", note: "Dense, detailed pixel scenes.", refs: ["owlboy_0", "eastward_2", "seaofstars_2"] },
        { id: "lit", label: "Pixel art + modern lighting", note: "Pixel sprites with bloom, glow and dynamic light.", refs: ["animalwell_2", "deadcells_2", "octopath2_2"] }
      ]}
    ]},
    { id: "hand", label: "Hand-drawn / painted", note: "Illustrated sprites and backgrounds.", refs: ["hollowknight_0", "cuphead_2", "spiritfarer_0"], sub: [
      { id: "t_hand", q: "Drawing style", opts: [
        { id: "painterly", label: "Painterly", note: "Soft painted shapes and atmosphere.", refs: ["hollowknight_2", "oriwotw_0", "gris_0"] },
        { id: "rubber", label: "1930s rubber-hose cartoon", note: "Hand-inked, bouncy, vintage animation.", refs: ["cuphead_2"] },
        { id: "ink", label: "Heavy ink / gothic", note: "Thick black ink, dramatic shadow.", refs: ["darkestdungeon_0", "silksong_2", "blasphemous_0"] },
        { id: "clean", label: "Clean line, flat fill", note: "Modern TV-cartoon look.", refs: ["spiritfarer_2", "roguelegacy2_0", "pikuniku_0"] }
      ]}
    ]},
    { id: "vector", label: "Flat vector / geometric", note: "Crisp shapes, gradients, scalable.", refs: ["pikuniku_2", "geowars3_0", "gris_2"] },
    { id: "prerender", label: "3D rendered to sprites", note: "Models rendered to pixel sprites (Dead Cells' method).", refs: ["deadcells_0", "hallsoftorment_0"] }
  ]},
  { id: "t_card", q: "Card and item art", hint: "Today: text-only boxes and cards with placeholder art.", opts: [
    { id: "illus", label: "Painted illustrations", note: "Each card or item has a small painting.", refs: ["sts_0", "darkestdungeon_2", "inscryption_0"] },
    { id: "pixcard", label: "Pixel cards with juice", note: "Pixel art cards that tilt, shine and wobble.", refs: ["balatro_0", "balatro_2"] },
    { id: "icons", label: "Simple pixel icons", note: "Small icons with readable silhouettes.", refs: ["vampsurv_2", "brotato_2", "loophero_0"] },
    { id: "portrait", label: "Portrait / splash art", note: "Big character or ability art with bold framing.", refs: ["hifirush_2", "persona5_0", "neonwhite_2"] }
  ]}
]},
{ id: "ui", title: "UI", intro: "HUD, menus, level-up cards, shop and the route map.", qs: [
  { id: "u_style", q: "Overall UI style", opts: [
    { id: "retro", label: "Pixel / retro arcade", note: "Where we are today, but polished.", refs: ["balatro_0", "nuclearthrone_0", "vampsurv_0"], sub: [
      { id: "u_retro", q: "Retro flavour", opts: [
        { id: "polish", label: "Keep PublicPixel, polish the boxes", note: "Same font; better frames, icons and motion.", refs: ["balatro_2", "loophero_0"] },
        { id: "frames", label: "Custom pixel font + 9-slice frames", note: "A bespoke pixel font and decorated panel borders.", refs: ["seaofstars_0", "moonlighter_2", "eastward_2"] },
        { id: "arcade", label: "Arcade cabinet", note: "Big score text, high contrast, attract-mode attitude.", refs: ["hotlinemiami_0", "downwell_0", "geowars3_0"] }
      ]}
    ]},
    { id: "holo", label: "Sci-fi holographic", note: "Glowing thin lines, translucent panels.", refs: ["everspace2_2", "elite_2", "returnal_0"], sub: [
      { id: "u_holo", q: "Holo flavour", opts: [
        { id: "diegetic", label: "Diegetic (on the ship)", note: "UI sits on cockpit screens or the ball itself.", refs: ["elite_2", "lethal_0"] },
        { id: "angled", label: "Angled panels and thin lines", note: "Screen-space HUD with sci-fi framing.", refs: ["everspace2_2", "ftl_0", "signalis_2"] }
      ]}
    ]},
    { id: "graphic", label: "Bold graphic / comic", note: "Slanted panels, huge type, strong colour.", refs: ["persona5_0", "persona5_2", "hifirush_2"] },
    { id: "ornate", label: "Ornate themed frames", note: "Decorated borders that tell the setting's story.", refs: ["darkestdungeon_2", "sts_0", "hades_2"] },
    { id: "clean", label: "Clean flat minimal", note: "Simple shapes, generous spacing, strong hierarchy.", refs: ["itb_0", "itb_2", "dorfromantik_0"] },
    { id: "neon", label: "Neon synthwave", note: "Glowing type and gradients on black.", refs: ["sayonara_0", "thumper_0", "katanazero_2"] }
  ]},
  { id: "u_font", q: "Typography", hint: "Font samples instead of screenshots, re-sorted by your other picks. Tap a font name to swap the sample; every font is listed below to skim. All are reference only.", opts: [
    { id: "pixel", label: "Pixel font", note: "Today's PublicPixel, or a custom one.", refs: ["balatro_0", "nuclearthrone_2"] },
    { id: "sans", label: "Clean geometric sans", note: "Sci-fi or modern-minimal type.", refs: ["itb_2", "everspace2_2"] },
    { id: "display", label: "Hand-lettered / display", note: "Custom, loud headline lettering.", refs: ["persona5_2", "hifirush_0", "ultrakill_0"] },
    { id: "rounded", label: "Chunky rounded", note: "Friendly, bubbly type for a cute tone.", refs: ["dorfromantik_0", "polytopia_2"] }
  ]},
  { id: "u_density", q: "HUD density", opts: [
    { id: "min", label: "Minimal", note: "Only what matters; fades when idle.", refs: ["hollowknight_0", "gris_2", "sable_2"] },
    { id: "med", label: "Moderate, in the corners", note: "Roughly today's layout.", refs: ["hades_0", "deadcells_2", "ror2_2"] },
    { id: "dense", label: "Dense / numbers everywhere", note: "Survivors-style counters and damage numbers.", refs: ["vampsurv_0", "hallsoftorment_0", "loophero_2"] }
  ]},
  { id: "u_cards", q: "Level-up cards should feel like…", opts: [
    { id: "physical", label: "Physical cards", note: "Tilt, shine and flip animations.", refs: ["balatro_2", "sts_0", "inscryption_0"] },
    { id: "splash", label: "Character splash panels", note: "Big portrait art and bold layouts.", refs: ["hifirush_2", "persona5_0"] },
    { id: "list", label: "Simple list or buttons", note: "Fast to read, little ceremony.", refs: ["vampsurv_2", "brotato_0"] }
  ]},
  { id: "u_map", q: "Pause route map", hint: "Today: grey constellation lines on black.", opts: [
    { id: "glow", label: "Glowing star chart", note: "Today's constellation, lit and animated.", refs: ["ftl_2", "nms_0"] },
    { id: "parchment", label: "Hand-drawn chart", note: "Paper, ink and stamps.", refs: ["pentiment_0", "moonlighter_2"] },
    { id: "holomap", label: "Hologram star map", note: "3D map floating in front of the ship.", refs: ["elite_2", "dyson_2"] }
  ]}
]},
{ id: "vfx", title: "VFX and shaders", intro: "Particles, trails, explosions and shader effects.", qs: [
  { id: "v_style", q: "Overall VFX style", opts: [
    { id: "anime", label: "Drawn / anime FX", note: "Effects look hand-animated.", refs: ["hifirush_0", "dbfz_0", "ggstrive_2"], sub: [
      { id: "v_anime", q: "Which drawn style?", opts: [
        { id: "smear", label: "Smears, speed lines, impact frames", note: "Big frame-by-frame punctuation.", refs: ["dbfz_2", "hifirush_0"] },
        { id: "shapes", label: "Solid-colour shape FX", note: "Clean shapes in one or two colours.", refs: ["hades_2", "hades2_2", "deathsdoor_2"] }
      ]}
    ]},
    { id: "neon", label: "Neon glow, bloom-heavy", note: "Light is the material.", refs: ["geowars3_0", "tetriseffect_0", "furi_2"], sub: [
      { id: "v_neon", q: "Neon flavour", opts: [
        { id: "vector", label: "Vector lines + particle bursts", note: "Geometry Wars-style sparks and grids.", refs: ["geowars3_2", "rez_0"] },
        { id: "bullet", label: "Bullet-hell orbs", note: "Dense patterns of glowing projectiles.", refs: ["furi_2", "furi_0", "jamestown_0"] }
      ]}
    ]},
    { id: "real", label: "Realistic volumetric", note: "Smoke, sparks and fire that look physical.", refs: ["returnal_0", "control_0", "doometernal_2"] },
    { id: "pixel", label: "Pixel FX", note: "Sprite-based effects that match pixel art.", refs: ["gungeon_0", "nuclearthrone_2", "noita_0"] },
    { id: "swarm", label: "Particle swarms", note: "Thousands of tiny particles forming shapes.", refs: ["returnal_0", "tetriseffect_2", "dyson_0"] }
  ]},
  { id: "v_boom", q: "Explosions and hits", opts: [
    { id: "puff", label: "Toon smoke puffs", note: "Flipbook clouds and stars.", refs: ["cuphead_2", "ror2_2", "hifirush_0"] },
    { id: "rings", label: "Shapes: rings, flashes, shockwaves", note: "Clean geometric punctuation.", refs: ["hades_2", "deathsdoor_2"] },
    { id: "fire", label: "Realistic fireballs and debris", note: "Physical fire, smoke and chunks.", refs: ["doometernal_2", "teardown_0", "ittakestwo_2"] },
    { id: "shatter", label: "Shatter into shards", note: "Objects break into flat-shaded pieces.", refs: ["superhot_0", "superhot_2", "devildaggers_2"] }
  ]},
  { id: "v_trail", q: "Projectiles and trails", hint: "Today: glowing yellow tracers.", opts: [
    { id: "tracer", label: "Glowing tracers", note: "Short bright streaks.", refs: ["destiny2_0", "ratchet_2"] },
    { id: "ribbon", label: "Ribbon light trails", note: "Long flowing trails behind ship and shots.", refs: ["sayonara_2", "thumper_2", "oriwotw_2"] },
    { id: "sprite", label: "Outlined sprite bullets", note: "Readable shapes with dark outlines.", refs: ["gungeon_0", "jamestown_2", "ikaruga_2"] },
    { id: "beam", label: "Lasers and beams", note: "Continuous beams with glow cores.", refs: ["deathsdoor_2", "returnal_0", "everspace2_2"] }
  ]},
  { id: "v_shader", multi: true, q: "Shader looks to use", hint: "Pick any.", opts: [
    { id: "dissolve", label: "Dissolve / burn-away", note: "Objects dissolve in an edge glow when destroyed.", refs: ["psychonauts2_2", "hades2_2"] },
    { id: "holo", label: "Hologram / fresnel glow", note: "See-through glowing surfaces and shields.", refs: ["destiny2_2", "oriwotw_2"] },
    { id: "distort", label: "Heat and space distortion", note: "Warps behind thrusters, portals and explosions.", refs: ["ratchet_2", "everspace2_0"] },
    { id: "energy", label: "Scrolling energy textures", note: "Animated patterns flowing across surfaces.", refs: ["rez_2", "thumper_0", "tetriseffect_2"] },
    { id: "toonfluid", label: "Toon water / gas", note: "Stylized flowing gas, liquid and clouds.", refs: ["tchia_2", "shorthike_2", "lilgator_0"] }
  ]}
]},
{ id: "post", title: "Post-processing", intro: "Full-screen effects applied after rendering. Today: bloom and chromatic aberration.", qs: [
  { id: "p_bloom", q: "Bloom", opts: [
    { id: "none", label: "None", note: "Crisp, graphic, no glow.", refs: ["superhot_0", "polytopia_2"] },
    { id: "subtle", label: "Subtle", note: "Bright things glow a little.", refs: ["ratchet_2", "tunic_2"] },
    { id: "heavy", label: "Heavy", note: "Glow is part of the look.", refs: ["tetriseffect_0", "geowars3_0", "oriwotw_2"] }
  ]},
  { id: "p_ca", q: "Chromatic aberration", hint: "The colour fringing on stars today.", opts: [
    { id: "off", label: "Off", note: "Clean edges.", refs: ["itb_0", "townscaper_2"] },
    { id: "subtle", label: "Subtle, at the edges", note: "A lens feel without smearing the centre.", refs: ["returnal_2", "lethal_2"] },
    { id: "glitch", label: "Heavy / glitch", note: "Used as a style or a hit effect.", refs: ["psychonauts2_2", "katanazero_2"] }
  ]},
  { id: "p_grain", q: "Grain and dithering", opts: [
    { id: "none", label: "None", note: "Clean digital image.", refs: ["tunic_0", "goose_0"] },
    { id: "grain", label: "Subtle film grain", note: "Texture that softens gradients.", refs: ["control_2", "inscryption_0"] },
    { id: "dither", label: "Heavy grain / dither", note: "Grit and retro texture as a style.", refs: ["signalis_0", "lethal_0"] }
  ]},
  { id: "p_crt", q: "CRT / scanlines", opts: [
    { id: "none", label: "None", note: "", refs: ["ratchet_2"] },
    { id: "subtle", label: "Subtle scanlines", note: "A hint of arcade monitor.", refs: ["hotlinemiami_0", "katanazero_0"] },
    { id: "full", label: "Full CRT", note: "Curvature, scanlines, bleed. Strong retro.", refs: ["signalis_2"] }
  ]},
  { id: "p_grade", q: "Colour grade", opts: [
    { id: "neon", label: "Magenta-cyan neon", note: "Closest to today's nebula.", refs: ["sayonara_0", "ghostrunner_2", "furi_0"] },
    { id: "warm", label: "Warm sunset", note: "Oranges and golds.", refs: ["firewatch_0", "ghostrunner_0", "sifu_0"] },
    { id: "cool", label: "Cool teal", note: "Blues and greens, calm and deep.", refs: ["valheim_0", "elite_0", "oriwotw_2"] },
    { id: "candy", label: "Candy / saturated", note: "Bright and cheerful.", refs: ["spyro_2", "tunic_2", "ratchet_0"] },
    { id: "accent", label: "Desaturated + one accent", note: "Muted world, one colour for what matters.", refs: ["superhot_0", "sable_2", "gris_0"] },
    { id: "limited", label: "Strict limited palette", note: "Two to five colours across the whole game.", refs: ["downwell_0", "minit_0", "itb_0"] }
  ]},
  { id: "p_res", q: "Pixelation / render resolution", opts: [
    { id: "native", label: "Native resolution", note: "Sharp modern render.", refs: ["ratchet_2", "tunic_0"] },
    { id: "lowres", label: "Low-res 3D render", note: "3D rendered small and scaled up, for a pixel look.", refs: ["shorthike_0", "dusk_0", "pseudoregalia_0"] },
    { id: "dither", label: "Dithered shading", note: "Ordered dither instead of smooth gradients.", refs: ["signalis_0", "lethal_2"] }
  ]},
  { id: "p_extra", multi: true, q: "Other camera effects", hint: "Pick any.", opts: [
    { id: "speed", label: "Speed lines", note: "Drawn lines during boosts and hits.", refs: ["dbfz_0", "hifirush_0"] },
    { id: "radial", label: "Radial blur on boost", note: "Tunnel vision at speed.", refs: ["thumper_0", "sayonara_2"] },
    { id: "vignette", label: "Strong vignette", note: "Dark corners focus the centre.", refs: ["inscryption_2", "control_2"] },
    { id: "dof", label: "Depth of field", note: "Blur far or near layers.", refs: ["ittakestwo_0", "octopath2_0"] }
  ]}
]},
{ id: "light", title: "Lighting and colour", intro: "How light behaves and the colour plan.", qs: [
  { id: "l_model", q: "Lighting approach", opts: [
    { id: "flat", label: "Flat / unlit", note: "Colour comes from materials, not lights.", refs: ["sable_0", "goose_0", "superhot_0"] },
    { id: "keyrim", label: "Key light + rim (toon)", note: "One designed light direction and a rim.", refs: ["ggstrive_0", "hifirush_0", "ninokuni_0"] },
    { id: "dramatic", label: "Dramatic coloured lights", note: "Strong pools of colour and deep shadow.", refs: ["hades_0", "cotl_0", "sifu_0"] },
    { id: "gi", label: "Realistic GI + volumetrics", note: "Bounced light, fog shafts, real shadows.", refs: ["returnal_2", "control_2", "eldenring_0"] },
    { id: "emissive", label: "Darkness lit by FX", note: "The scene is dark; shots, enemies and pickups are the light.", refs: ["rez_2", "thumper_2", "animalwell_2"] }
  ]},
  { id: "l_palette", q: "Colour palette", opts: [
    { id: "candy", label: "Saturated candy", note: "", refs: ["spyro_2", "ratchet_0", "tunic_2"] },
    { id: "limited", label: "Limited palette", note: "", refs: ["itb_0", "downwell_2", "minit_2"] },
    { id: "neon", label: "Complementary neon", note: "", refs: ["sayonara_0", "furi_0", "ghostrunner_2"] },
    { id: "pastel", label: "Pastel", note: "", refs: ["dorfromantik_0", "gris_2", "townscaper_0"] },
    { id: "dark", label: "Dark with bright accents", note: "", refs: ["hollowknight_2", "signalis_0", "inscryption_2"] }
  ]}
]},
{ id: "env", title: "Environment", intro: "Space, the play tunnel, planets.", qs: [
  { id: "e_sky", q: "Space backdrop", hint: "Today: painted magenta-violet nebula with sparkle stars.", opts: [
    { id: "nebula", label: "Painted nebula", note: "Today's direction, refined.", refs: ["nms_0", "oriwotw_2"] },
    { id: "real", label: "Realistic space", note: "Photographic stars, gas and light.", refs: ["elite_0", "everspace2_0", "dyson_2"] },
    { id: "flat", label: "Flat graphic layers", note: "Simple shapes and gradients in layers.", refs: ["sable_2", "gris_0", "ftl_2"] },
    { id: "abstract", label: "Abstract / psychedelic", note: "Space as music-video geometry.", refs: ["rez_2", "tetriseffect_2", "thumper_0"] },
    { id: "pixel", label: "Pixel starfield", note: "Pixel stars and planets.", refs: ["ftl_0", "jamestown_0"] }
  ]},
  { id: "e_tunnel", q: "What surrounds the play tunnel?", opts: [
    { id: "empty", label: "Open space + far backdrop", note: "Like today: the field is empty except for the action.", refs: ["ftl_2", "elite_0"] },
    { id: "setpieces", label: "Debris and set pieces flying past", note: "Wrecks, stations and rocks stream by for speed.", refs: ["everspace2_2", "ratchet_2", "thumper_2"] },
    { id: "geometry", label: "Abstract tunnel geometry", note: "Rings, grids or ribbons define the tunnel.", refs: ["thumper_0", "rez_0", "tetriseffect_0"] }
  ]},
  { id: "e_planet", q: "Planets", hint: "Today: cel-banded planets with a bright rim.", opts: [
    { id: "toon", label: "Toon banded", note: "Today's look, refined.", refs: ["outerwilds_0", "ninokuni_2"] },
    { id: "real", label: "Realistic", note: "Atmospheres, clouds, terminator lines.", refs: ["dyson_2", "elite_0", "nms_2"] },
    { id: "lowpoly", label: "Low-poly faceted", note: "Planets as faceted gems.", refs: ["polytopia_2", "tunic_0"] },
    { id: "painted", label: "Painted / illustrated", note: "Planets as paintings.", refs: ["spiritfarer_0", "gris_2", "okami_2"] }
  ]}
]}
];
