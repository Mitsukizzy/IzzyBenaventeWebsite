/**
 * Portfolio projects catalog for v5 (used by both index.html and works.html).
 *
 * TODO (Izzy): When you have screenshots/clips of your specific Arkheron work
 * (meta-progression, ranked UI, HUD, guilds/social, or clean key art):
 *   1. Drop them into `v5/assets/`
 *   2. Update `coverImage` and the `media` array inside the `arkheron` entry below
 *   3. Remove `placeholderNote` once you've added your own captures!
 */
window.PORTFOLIO_PROJECTS = [
  /* ========================================================================
     SHIPPED GAMES
     ======================================================================== */
  {
    id: 'arkheron',
    section: 'shipped',
    title: 'Arkheron',
    subtitle: 'Team-based dark-fantasy PvP action game developed by Bonfire Studios',
    company: 'Bonfire Studios',
    role: 'Senior Software Engineer (Features)',
    when: 'Mar 2023 – Present',
    tech: 'Unity (DOTS/ECS), Noesis GUI, C#, XAML',
    platforms: 'PC (Steam), PS5, Xbox Series X|S',
    tagsLabel: 'Unity · PC (Steam), PS5, Xbox Series X|S',
    filters: ['game', 'unity', 'multi'],
    coverImage: 'assets/arkheron_keyart_logo.jpg',
    coverPosition: 'center 42%',
    thumbImage: 'assets/arkheron_keyart_logo.jpg',
    fallbackImage: 'v4/assets/custom/bonfire.jpg',
    shortBlurb:
      'Built core player-facing systems on the Features team from early development through launch, spanning meta-progression, UI framework, ranked play, social features, and console platform integration.',
    description:
      'Arkheron is a fast-paced, isometric team-based PvP action game from Bonfire Studios where squads climb a shifting dark-fantasy tower, scavenge relic items that grant powerful abilities, and outplay rival teams across PC and consoles. I worked on the Features engineering team from early development through launch.',
    contributions: [
      'Architected core meta-progression systems, including cosmetics, customization, collection, prestige rewards, and chapters that run on a live content schedule.',
      'Drove Noesis XAML UI development, building the screen stack framework that drives every screen in the game along with the shared styles, resolution scaling, and HUD data models the UI is built on.',
      'Developed the client-side implementation and UI for ranked mode (leagues, divisions, placement matches, promotions), death recap, live announcements, loading screen, and end-of-match summaries.',
      'Built the game’s social and communication features: voice and text chat with Epic Online Services, plus Guilds, cross-play friends, and player blocking with the Discord Social SDK.',
      'Implemented PlayStation and Xbox platform presence and a friends list showing who’s online on your platform, meeting console certification requirements for both.'
    ],
    media: [
      {
        type: 'youtube',
        id: 'TqpUr2idfK0',
        thumb: 'https://i.ytimg.com/vi/TqpUr2idfK0/hqdefault.jpg',
        label: 'Official Trailer'
      },
      {
        type: 'youtube',
        id: 'YbXxq5C4SO0',
        thumb: 'https://i.ytimg.com/vi/YbXxq5C4SO0/hqdefault.jpg',
        label: 'Noesis UI Showcase'
      },
      {
        type: 'image',
        src: 'assets/arkheron_concept_4.jpg',
        label: 'Environment Art'
      },
      {
        type: 'image',
        src: 'assets/arkheron_concept_1.jpg',
        label: 'Concept Art'
      }
    ],
    placeholderNote:
      'Additional in-game screenshots showcasing UI, meta-progression, ranked, and social features coming soon!',
    links: [
      { label: 'Steam Store Page', url: 'https://store.steampowered.com/app/3333850/Arkheron/' },
      { label: 'Arkheron Site', url: 'https://www.arkheron.com/' }
    ],
    related: ['apex-legends', 'sunset-overdrive', 'cod-infinite-warfare']
  },
  {
    id: 'apex-legends',
    section: 'shipped',
    title: 'Apex Legends',
    subtitle: 'Live Service, Free to Play Hero Shooter Battle Royale',
    company: 'Respawn Entertainment',
    role: 'Lead Software Engineer (MTX / Live Content)',
    when: 'Oct 2018 – Feb 2023',
    tech: 'ReSource Engine, C/C++, Squirrel, Lua',
    platforms: 'PS4, PS5, Xbox One, Xbox Series X|S, Nintendo Switch, PC (Steam & EA)',
    tagsLabel: 'PC, PlayStation, Xbox, Nintendo Switch',
    filters: ['game', 'multi'],
    coverImage: 'v4/assets/custom/apex.jpg',
    coverPosition: 'center 62%',
    thumbImage: 'v4/assets/custom/apex.jpg',
    shortBlurb:
      'Over 4 years growing from SWE Generalist to Lead SWE on Live Content (MTX), owning the in-game store and bundles, seasonal events, EA integrations, and hiring.',
    description:
      'Apex Legends is an online multiplayer battle royale game featuring squads of three players using pre-made Legends with distinctive abilities, similar to those of hero shooters. Apex takes place in an immersive universe where the story continues to evolve, maps change each season, and new Legends keep joining the fight.',
    contributions: [
      'Lead Software Engineer (Feb 2022 – Feb 2023): Led technical direction for the Live Content team on Apex, managing engineering efforts across MTX, inventory, seasonal events, retention, and messaging. Influenced feature scoping, resourcing, alignment, and roadmapping with Product and stakeholders, and ran team hiring (roles, phone screens, coding assessments, interview panels).',
      'Senior Software Engineer (Jun 2021 – Feb 2022): Improved player messaging by adding deeplinking and integrating EA’s Unified Messaging API to personalize messages by player telemetry segments. Integrated an in-game code redemption service used for partnerships like Monster Energy Drinks, increasing marketing flexibility for future promotions.',
      'Software Engineer (Oct 2018 – Jun 2021): Joined a couple months before launch and implemented D-pad navigation across all menus (previously cursor-only), followed by a controller rebinding menu and accessibility/QoL settings. Transitioned to the in-game store, building an on-the-fly image downloading system, bundle support, and a 1st-party Legend Editions store page, plus crossplay MTX support and legal compliance for Belgium lootboxes and Japanese currency expiration.'
    ],
    awards: [
      'BAFTA – Best Multiplayer (2020)',
      'The Game Awards – Best Multiplayer Game (2019)',
      'Golden Joystick Awards – Best Multiplayer Game (2019)'
    ],
    media: [
      {
        type: 'youtube',
        id: 'luDmv85AFCg',
        thumb: 'https://i.ytimg.com/vi/luDmv85AFCg/hqdefault.jpg',
        label: 'Official Trailer'
      },
      { type: 'image', src: 'v4/assets/projects/apex_0.jpg', label: 'Lobby & Events' },
      { type: 'image', src: 'v4/assets/projects/apex_1.jpg', label: 'Player Messaging' },
      { type: 'image', src: 'v4/assets/projects/apex_2.jpg', label: 'Featured Store' },
      { type: 'image', src: 'v4/assets/projects/apex_2_1.jpg', label: 'Bonus Bundle' },
      { type: 'image', src: 'v4/assets/projects/apex_2_2.jpg', label: 'Bundle View' },
      { type: 'image', src: 'v4/assets/projects/apex_3.jpg', label: 'Event Store' },
      { type: 'image', src: 'v4/assets/projects/apex_4.jpg', label: 'Event Bundle' }
    ],
    links: [
      { label: 'Steam Store Page', url: 'https://store.steampowered.com/app/1172470/Apex_Legends/' },
      { label: 'Official Site', url: 'https://www.ea.com/games/apex-legends' }
    ],
    related: ['arkheron', 'sunset-overdrive', 'cod-infinite-warfare']
  },
  {
    id: 'sunset-overdrive',
    section: 'shipped',
    title: 'Sunset Overdrive (PC Port)',
    subtitle: 'Action-Adventure shooter originally developed by Insomniac Games for Xbox One and ported to PC by Blind Squirrel Games',
    company: 'Blind Squirrel Games',
    role: 'Junior UI Engineer',
    when: 'Nov 2017 – Oct 2018',
    tech: 'C++, ActionScript 3, Flash (plus UE4 / UMG)',
    platforms: 'Windows Store (UWP), Steam',
    tagsLabel: 'PC (Steam & Windows Store)',
    filters: ['game'],
    coverImage: 'v4/assets/custom/sunsetoverdrive.jpg',
    coverPosition: 'center 32%',
    thumbImage: 'v4/assets/custom/sunsetoverdrive.jpg',
    shortBlurb:
      'One of five engineers porting Sunset Overdrive from Xbox One to PC, covering the mouse-interactable map and menus, clickable button hints, display options, and multi-save UI.',
    description:
      'Sunset Overdrive is a third-person action-adventure set in Sunset City in 2027, overrun by mutants called the OD (Overcharge Drinkers). Playing as a former FizzCo employee tasked with cleaning up the mess from FizzCo’s energy drink launch party, players grind, vault, and blast across the city. I was one of five engineers at Blind Squirrel Games who ported the game from Xbox One to PC for Windows Store and Steam.',
    contributions: [
      'Reworked the map to be mouse-interactable for setting waypoints, panning, and toggling key points.',
      'Implemented letterboxing and screen resolution options for Windows Store (UWP) and Steam versions.',
      'Refactored the button hint system for PC so legends on every menu are mouse-clickable and key/mouse bindings display everywhere (tutorial hints, menus, etc.).',
      'Reworked menus including weapon, amp, and trap selection to support mouse selection and scrolling while seamlessly switching to and from controller with dynamic binding legends.',
      'Extended the save/load system to support multiple save files and developed new UI for choosing between saves.'
    ],
    media: [
      {
        type: 'youtube',
        id: 'xDNW-u5-kCo',
        thumb: 'https://i.ytimg.com/vi/xDNW-u5-kCo/hqdefault.jpg',
        label: 'PC Launch Trailer'
      },
      { type: 'image', src: 'v4/assets/projects/sunset_1.jpg', label: 'Key Prompts' },
      { type: 'image', src: 'v4/assets/projects/sunset_1_1.jpg', label: 'Tutorial Hints' },
      { type: 'image', src: 'v4/assets/projects/sunset_2.jpg', label: 'Interactive Map' },
      { type: 'image', src: 'v4/assets/projects/sunset_3.jpg', label: 'Display Options' },
      { type: 'image', src: 'v4/assets/projects/sunset_3_2.jpg', label: 'Save / Load UI' },
      { type: 'image', src: 'v4/assets/projects/sunset_4.jpg', label: 'Weapon Menu' }
    ],
    links: [
      { label: 'Steam Store Page', url: 'https://store.steampowered.com/app/847370/Sunset_Overdrive/' }
    ],
    related: ['arkheron', 'apex-legends', 'cod-infinite-warfare']
  },
  {
    id: 'cod-infinite-warfare',
    section: 'shipped',
    title: 'Call of Duty: Infinite Warfare',
    subtitle: 'Futuristic military FPS set in outer space, developed by Infinity Ward',
    company: 'Infinity Ward',
    role: 'UI Software Engineering Intern',
    when: 'Summer 2015 & Summer 2016',
    tech: 'C++, C#, Lua',
    platforms: 'PS4, Xbox One, Windows',
    tagsLabel: 'PS4, Xbox One, PC',
    filters: ['game', 'multi'],
    coverImage: 'v4/assets/custom/iw.jpg',
    coverPosition: 'center 4%',
    thumbImage: 'v4/assets/custom/iw.jpg',
    shortBlurb:
      'Two-time UI engineering intern shipping menus, multiplayer rewards summary, mission teams UI, and internal UI pipeline tools across all modes.',
    description:
      'The thirteenth installment of the Call of Duty series featuring Campaign, Multiplayer, and Zombies. Infinite Warfare delivers space combat on the ground, in the air, and in zero-gravity environments.',
    contributions: [
      'Developed menus and widgets across Campaign loadouts, Multiplayer, and Zombies to meet ship-quality standards.',
      'Built the Multiplayer rewards summary screen and worked on numerous Mission Teams UI elements.',
      'Maintained and implemented new features and workflow improvements for an internal UI pipeline tool in C# based on iterative feedback from the UI team.'
    ],
    media: [
      { type: 'image', src: 'v4/assets/projects/proj2_1.jpg', label: 'Jackal Cockpit HUD' },
      { type: 'image', src: 'v4/assets/projects/proj2_2.jpg', label: 'Mission Select' },
      { type: 'image', src: 'v4/assets/projects/proj2_3.jpg', label: 'Create a Class' },
      { type: 'image', src: 'v4/assets/projects/proj2_4.jpg', label: 'Custom Game' },
      { type: 'image', src: 'v4/assets/projects/proj2_5.jpg', label: 'Zombies Lobby' }
    ],
    links: [
      { label: 'Steam Store Page', url: 'https://store.steampowered.com/app/292730/Call_of_Duty_Infinite_Warfare/' },
      { label: 'Official Site', url: 'https://www.callofduty.com/infinitewarfare' }
    ],
    related: ['apex-legends', 'sunset-overdrive', 'elementerra']
  },

  /* ========================================================================
     EARLIER & COLLEGE PROJECTS
     ======================================================================== */
  {
    id: 'elementerra',
    section: 'earlier',
    title: 'ElemenTerra VR',
    subtitle: 'VR world-building sandbox funded by Starbreeze Studios',
    company: 'USC AGP / Freeform Labs',
    role: 'Gameplay Engineer',
    when: 'Aug 2014 – May 2015',
    tech: 'Unity, C#, Oculus Rift, Razer Hydra',
    platforms: 'VR (Oculus Rift)',
    tagsLabel: 'game / unity / vr',
    filters: ['game', 'unity', 'vr'],
    coverImage: 'v4/assets/custom/elementerra.jpg',
    thumbImage: 'v4/assets/custom/elementerra.jpg',
    description:
      'ElemenTerra was one of five Advanced Game Projects developed at USC during the 2014–2015 school year. It is a virtual reality world-building game using the Oculus Rift and motion controllers. The team leads went on to found Freeform Labs and received publishing funding from Starbreeze Studios.',
    contributions: [
      'Developed an intuitive VR movement and flight system using the Oculus Rift and Razer Hydra engineered to prevent motion sickness.',
      'Programmed radial planetary gravity and dynamic planting/growing mechanics across arbitrary 3D surfaces in Unity (C#).'
    ],
    awards: [
      'The Proto Awards – Most Innovative Honoree (2015)',
      'IndieCade – Official Selection (2015)',
      'Autodesk CG Student Awards – Game of the Year Finalist (2015)',
      'USC Symposium – Best Digital Media & Best Art (2015)'
    ],
    media: [
      {
        type: 'youtube',
        id: 'IxFzxlf_L9Y',
        thumb: 'https://i.ytimg.com/vi/IxFzxlf_L9Y/hqdefault.jpg',
        label: 'Trailer'
      },
      { type: 'image', src: 'v4/assets/projects/proj5_1.jpg', label: 'Planet View' },
      { type: 'image', src: 'v4/assets/projects/proj5_2.jpg', label: 'World View' },
      { type: 'image', src: 'v4/assets/projects/proj5_3.jpg', label: 'Gameplay' },
      { type: 'image', src: 'v4/assets/projects/proj5_4.jpg', label: 'VR Demo' }
    ],
    links: [],
    related: ['skyshot', 'psychic', 'arkheron']
  },
  {
    id: 'skyshot',
    section: 'earlier',
    title: 'Skyshot',
    subtitle: 'Parkour-driven multiplayer sports game made in Unreal Engine 4',
    company: 'USC AGP, Class of 2017',
    role: 'Lead Producer, UI Programmer & Web Dev',
    when: 'Jan 2016 – May 2017',
    tech: 'Unreal Engine 4, Blueprints, C++, UMG',
    platforms: 'Windows w/ Steam Integration',
    tagsLabel: 'game / unreal engine / web',
    filters: ['game', 'unreal', 'web'],
    coverImage: 'v4/assets/custom/skyshot.jpg',
    thumbImage: 'v4/assets/custom/skyshot.jpg',
    description:
      'Skyshot is a competitive online multiplayer sport that combines parkour movement with grappling hooks. Players swing around a futuristic urban arena to pursue the ball, outmaneuver opponents, and score.',
    contributions: [
      'Managed milestones, weekly sprints, and Perforce workflows for a 20-person team spanning Engineering, Design, Art, Audio, and Usability.',
      'Directed UI polish and implemented the game lobby, main menu flow, and HUD elements in Unreal Engine 4 (C++ & UMG).',
      'Built the team’s promotional website from scratch alongside an artist and fellow engineer.'
    ],
    awards: ['USC Viterbi Senior Design Expo – Fan Favorite (2017)'],
    media: [
      {
        type: 'youtube',
        id: 'd0PN-ocTaMA',
        thumb: 'https://i.ytimg.com/vi/d0PN-ocTaMA/hqdefault.jpg',
        label: 'Gameplay Video'
      },
      { type: 'image', src: 'v4/assets/projects/proj3_1.jpg', label: 'Arena 1' },
      { type: 'image', src: 'v4/assets/projects/proj3_2.jpg', label: 'Arena 2' },
      { type: 'image', src: 'v4/assets/projects/proj3_3.jpg', label: 'UI / Menu' },
      { type: 'image', src: 'v4/assets/projects/proj3_4.jpg', label: 'Gameplay' },
      { type: 'image', src: 'v4/assets/projects/proj3_5.jpg', label: 'Title Art' }
    ],
    links: [],
    related: ['elementerra', 'psychic', 'sunset-overdrive']
  },
  {
    id: 'psychic',
    section: 'earlier',
    title: 'Psychic',
    subtitle: 'Narrative psychic-detective game for FireTV, AppleTV, and mobile',
    company: 'USC Games MFA / AGP',
    role: 'Lead Engineer',
    when: 'Jul 2015 – May 2016',
    tech: 'Unity, C#, Fungus',
    platforms: 'FireTV, AppleTV, Android, Windows',
    tagsLabel: 'game / unity / multi-platform',
    filters: ['game', 'unity'],
    coverImage: 'v4/assets/custom/psychic.jpg',
    thumbImage: 'v4/assets/custom/psychic.jpg',
    description:
      'One of six Advanced Game Projects at USC for 2015–2016 with a 15-person team. Psychic features a psychic detective in a Telltale-style narrative adventure built across living-room TVs, mobile, and PC.',
    contributions: [
      'Drove engineering architecture, weekly build stability, and Git branching workflows across Art, Audio, Design, and Engineering.',
      'Extended Unity’s Fungus plugin for FireTV and AppleTV remotes and built a versatile input manager supporting PC, Android, iOS, FireTV, and AppleTV.'
    ],
    awards: [
      'Google Play Indie Game Festival – Official Selection (2016)',
      'Taco Bell Feed the Beta Program – Official Selection (2016)'
    ],
    media: [
      {
        type: 'youtube',
        id: 'HvR5ZO8KPgg',
        thumb: 'https://i.ytimg.com/vi/HvR5ZO8KPgg/hqdefault.jpg',
        label: 'Trailer'
      },
      { type: 'image', src: 'v4/assets/projects/proj4_1.jpg', label: 'Scene 1' },
      { type: 'image', src: 'v4/assets/projects/proj4_2.jpg', label: 'Scene 2' },
      { type: 'image', src: 'v4/assets/projects/proj4_3.jpg', label: 'Scene 3' }
    ],
    links: [],
    related: ['archipelago', 'elementerra', 'skyshot']
  },
  {
    id: 'archipelago',
    section: 'earlier',
    title: 'Archipelago',
    subtitle: 'An exploration and survival game for PC and Mac',
    company: 'USC Intermediate Game Design',
    role: 'Engineer & Designer',
    when: 'Fall 2015',
    tech: 'Unity, C#',
    platforms: 'Windows, Mac',
    tagsLabel: 'game / unity',
    filters: ['game', 'unity'],
    coverImage: 'v4/assets/custom/arch.jpg',
    thumbImage: 'v4/assets/custom/arch.jpg',
    description:
      'An adventure-survival game where you explore islands and scavenge resources across a dynamic day/night cycle in order to survive and find your way off the archipelago. Selected for the USC Fall Demo Day Underground Showcase.',
    contributions: [
      'Co-created the entire game with a partner from start to finish over four months.',
      'Implemented UI, audio, day/night cycle, journal, campfire interactions, and player telemetry exports for playtest balancing.'
    ],
    media: [
      {
        type: 'youtube',
        id: '9NxR4-VQDYY',
        thumb: 'https://i.ytimg.com/vi/9NxR4-VQDYY/hqdefault.jpg',
        label: 'Demo Video'
      },
      { type: 'image', src: 'v4/assets/projects/proj7_1.jpg', label: 'Island 1' },
      { type: 'image', src: 'v4/assets/projects/proj7_2.jpg', label: 'Island 2' },
      { type: 'image', src: 'v4/assets/projects/proj7_3.jpg', label: 'Night' },
      { type: 'image', src: 'v4/assets/projects/proj7_4.jpg', label: 'Journal' },
      { type: 'image', src: 'v4/assets/projects/proj7_5.jpg', label: 'Campfire' }
    ],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Mitsukizzy/Archipelago' }
    ],
    related: ['elementerra', 'psychic', 'ultimate-space-combat']
  },
  {
    id: 'artemis',
    section: 'earlier',
    title: 'Artemis',
    subtitle: 'Nutrition tracker and dashboard built for Amazon Alexa',
    company: 'TreeHacks 2017 @ Stanford',
    role: 'Front End Developer',
    when: 'Feb 2017',
    tech: 'HTML, CSS, JavaScript, Chart.js, PHP, SQL',
    platforms: 'Web, Amazon Alexa',
    tagsLabel: 'web / hackathon',
    filters: ['web', 'hack'],
    coverImage: 'v4/assets/custom/artemis.jpg',
    thumbImage: 'v4/assets/custom/artemis.jpg',
    description:
      'An Amazon Alexa experience that streamlines fitness and meal tracking. Tell Artemis what you ate and she logs nutrition info automatically against your daily goals, paired with a visual analytics web dashboard.',
    contributions: [
      'Built the interactive nutrition dashboard using Chart.js (recent meals, caloric variance, macros, water intake) backed by PHP/SQL queries into our Node.js backend.'
    ],
    awards: [
      'Amazon – Best Voice User Experience Using Amazon Alexa',
      'Qualtrics – Best Use of Data Visualization',
      'Facebook – Top Choice'
    ],
    media: [
      { type: 'image', src: 'v4/assets/projects/proj1_1.jpg', label: 'Dashboard' }
    ],
    links: [
      { label: 'Devpost Entry', url: 'https://devpost.com/software/artemis' }
    ],
    related: ['echo-chef', 'whiteboard-learning', 'slickdeals']
  },
  {
    id: 'echo-chef',
    section: 'earlier',
    title: 'Echo Chef',
    subtitle: 'Personal kitchen assistant using the Amazon Echo',
    company: 'TreeHacks 2016 @ Stanford',
    role: 'Front End Developer',
    when: 'Feb 2016',
    tech: 'HTML, CSS, PHP, Bootstrap',
    platforms: 'Web, Amazon Alexa',
    tagsLabel: 'web / hackathon',
    filters: ['web', 'hack'],
    coverImage: 'v4/assets/custom/echochef.jpg',
    thumbImage: 'v4/assets/custom/echochef.jpg',
    description:
      'Hands-free interactive recipe guide for Amazon Echo paired with a web recipe library and kitchen analytics dashboard tracking cook times and frequent ingredients.',
    contributions: [
      'Built the responsive front-end splash page, recipe database pages, recipe submission form, and chart integrations using Bootstrap, PHP, HTML, and CSS.'
    ],
    awards: ['Illumio – Best Use of Data Visualization (TreeHacks 2016)'],
    media: [
      { type: 'image', src: 'v4/assets/projects/proj6_1.jpg', label: 'Web UI' },
      {
        type: 'youtube',
        id: 'Fua0iAD6cEY',
        thumb: 'https://i.ytimg.com/vi/Fua0iAD6cEY/hqdefault.jpg',
        label: 'Demo Video'
      },
      { type: 'image', src: 'v4/assets/projects/proj6_2.jpg', label: 'Recipes' },
      { type: 'image', src: 'v4/assets/projects/proj6_3.jpg', label: 'Analytics' }
    ],
    links: [
      { label: 'Devpost Entry', url: 'https://devpost.com/software/treehacks2016' }
    ],
    related: ['artemis', 'whiteboard-learning', 'slickdeals']
  },
  {
    id: 'slickdeals',
    section: 'earlier',
    title: 'Slickdeals',
    subtitle: 'Price Tracker feature & responsive web pages',
    company: 'Slickdeals.net',
    role: 'Web Development Intern',
    when: 'Summer 2014',
    tech: 'HTML, CSS, JavaScript, jQuery, PHP, SQL',
    platforms: 'Web',
    tagsLabel: 'web',
    filters: ['web'],
    coverImage: 'v4/assets/custom/slickdeals.jpg',
    thumbImage: 'v4/assets/custom/slickdeals.jpg',
    description:
      'Built responsive front-end pages from design comps and developed features for Slickdeals’ Price Tracker tool to alert users when prices drop on tracked items across online retailers.',
    contributions: [
      'Integrated front-end and backend price tracking features using PHP, SQL, JavaScript, and jQuery while ensuring cross-browser responsiveness.'
    ],
    media: [
      { type: 'image', src: 'v4/assets/projects/proj8_1.jpg', label: 'Slickdeals UI' },
      { type: 'image', src: 'v4/assets/projects/proj8_2.jpg', label: 'Price Tracker' }
    ],
    links: [
      { label: 'Visit the Site', url: 'https://slickdeals.net/' }
    ],
    related: ['pinscreen', 'artemis', 'echo-chef']
  },
  {
    id: 'pinscreen',
    section: 'earlier',
    title: 'Pinscreen',
    subtitle: 'AR & real-time facial avatar web experience',
    company: 'Pinscreen',
    role: 'UX Developer',
    when: 'Fall 2016',
    tech: 'AngularJS, ReactJS, HTML, CSS',
    platforms: 'Web',
    tagsLabel: 'web',
    filters: ['web'],
    coverImage: 'v4/assets/custom/pinscreen.jpg',
    thumbImage: 'v4/assets/custom/pinscreen.jpg',
    description:
      'Web showcase and interactive prototype built for Pinscreen’s real-time 3D facial avatar technology (featured in TechCrunch and SIGGRAPH Asia).',
    contributions: [
      'Contributed responsive design and development on Pinscreen’s 2016 Elections showcase page in AngularJS across desktop and mobile.',
      'Prototyped a new interactive ReactJS page with webcam integration for user-created mashup GIFs.'
    ],
    media: [
      {
        type: 'youtube',
        id: 'oHEW4WjmI5o',
        thumb: 'https://i.ytimg.com/vi/oHEW4WjmI5o/hqdefault.jpg',
        label: 'Demo Video'
      }
    ],
    links: [
      { label: 'TechCrunch Feature', url: 'https://techcrunch.com/2016/11/09/pinscreen-launches-with-high-tech-distractions-for-a-nerve-wracking-election/' }
    ],
    related: ['slickdeals', 'artemis', 'echo-chef']
  },
  {
    id: 'whiteboard-learning',
    section: 'earlier',
    title: 'Whiteboard Learning',
    subtitle: 'Collaborative web platform for classroom communities',
    company: 'AT&T Internet of Things Hackathon',
    role: 'Engineer & Designer',
    when: 'Nov 2013',
    tech: 'HTML, CSS, JavaScript, Foundation',
    platforms: 'Web, Mobile, All-in-One PC',
    tagsLabel: 'web / hackathon',
    filters: ['web', 'hack'],
    coverImage: 'v4/assets/custom/whiteboard.jpg',
    thumbImage: 'v4/assets/custom/whiteboard.jpg',
    description:
      'A web platform connecting classroom communities across mobile devices and All-in-One PCs. Won 1st place in Education and 3rd place overall at the 2013 AT&T IoT Hackathon.',
    contributions: [
      'Created the product concept and built the responsive front-end interface alongside teammates using the Foundation framework.'
    ],
    awards: [
      '1st Place – Education Category (AT&T IoT Hackathon 2013)',
      '3rd Place – Overall Competition (AT&T IoT Hackathon 2013)'
    ],
    media: [],
    links: [
      { label: 'Event Recap', url: 'https://developer.att.com/blog/at-amp-t-intel-quot-internet-of-things-quot-hackathon-event' },
      { label: 'GitHub', url: 'https://github.com/choiRyan/whiteboardlearn' }
    ],
    related: ['artemis', 'echo-chef', 'slickdeals']
  },
  {
    id: 'ultimate-space-combat',
    section: 'earlier',
    title: 'Ultimate Space Combat',
    subtitle: 'Touch-controlled space shooter for Windows Tablet',
    company: 'Microsoft Mash Up Hackathon',
    role: 'Engineer & Designer',
    when: 'Feb 2014',
    tech: 'Unity, C#, Touch / Gesture Controls',
    platforms: 'Windows Tablet',
    tagsLabel: 'game / unity / hackathon',
    filters: ['game', 'unity', 'hack'],
    coverImage: 'v4/assets/custom/ultimate.jpg',
    thumbImage: 'v4/assets/custom/ultimate.jpg',
    description:
      'A space-themed, touch-controlled arcade game created for Windows Tablets during the Microsoft Mash Up Hackathon in Los Angeles.',
    contributions: [
      'Helped lead the pre-hackathon game design phase and programmed the touch and gesture control mechanics in Unity.'
    ],
    media: [
      {
        type: 'video',
        src: 'v4/assets/projects/proj11.mp4',
        thumb: 'v4/assets/projects/proj11_1.jpg',
        label: 'Gameplay Video'
      },
      { type: 'image', src: 'v4/assets/projects/proj11_1.jpg', label: 'Gameplay 1' },
      { type: 'image', src: 'v4/assets/projects/proj11_2.jpg', label: 'Gameplay 2' }
    ],
    links: [],
    related: ['archipelago', 'elementerra', 'psychic']
  }
];
