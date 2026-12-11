/**
 * Portfolio projects catalog for v5 (used by both index.html and works.html).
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
    when: 'Mar 2023 - Dec 2026',
    tech: 'Unity (DOTS/ECS), Noesis GUI (XAML), C#, Go, EOS SDK, Discord Social SDK',
    platforms: 'PC (Steam), PS5, Xbox Series X|S',
    tagsLabel: 'PC (Steam), PS5, Xbox Series X|S',
    filters: ['game', 'unity', 'multi'],
    coverImage: 'assets/arkheron_keyart_logo.jpg',
    coverPosition: 'center 42%',
    thumbImage: 'assets/arkheron_keyart_logo.jpg',
    fallbackImage: 'v4/assets/custom/bonfire.jpg',
    shortBlurb:
      'Built core player-facing systems on the Features team from early development through launch, spanning meta-progression, UI framework, social features, and console platform integration.',
    description:
      'Arkheron is a fast-paced, isometric team-based PvP action game from Bonfire Studios where squads climb a dark-fantasy tower, scavenge relic items for new abilities, and fight rival teams across PC and consoles. I joined the Features team early in development and spent nearly four years helping bring the game from early prototypes all the way through launch on PC, PS5, and Xbox.',
    contributionSections: [
      {
        role: 'Senior Software Engineer (Features)',
        paragraphs: [
          'I owned Arkheron’s meta-progression, the systems that give players long-term goals and rewards between matches. I built the player-facing side of seasonal progression (Books and their Chapters), the Collection and its challenges, Customization, Prestige Rewards, unlockable lore (Memories), and reward pop-ups.',
          'For online and social features, I integrated Epic Online Services directly for voice and text chat and built the chat experience on top of it: chat channels, direct messages, and voice settings. Using the Discord Social SDK, I built Guilds, cross-play friends, blocking, and online status, and I implemented the PlayStation and Xbox versions of friends and presence to meet console certification requirements. When a feature needed server support, I made the changes in our Go backend myself, including Discord guild matchmaking, push messages, and parallelizing stats processing.',
          'I also laid much of the UI foundation the game is built on. I set up our Noesis XAML themes and UI scaling, and designed the screen framework that runs every menu in Arkheron, handling focus, controller navigation, and deep linking.',
          'Beyond those systems, I built Death Recap, the loading screens, live in-game announcements, and debug tools that let the team test flows without playing full matches. I was also a go-to code reviewer for UI, social, and progression work across our team and an external co-development studio, with 850+ pull requests reviewed.',
          'Two larger systems I worked on didn’t make it into the launch. The first was ranked mode, where I built the client side from its first prototype to a full system with leagues, placement matches, promotions, and live rating updates on the HUD and end-of-match screens. The second was Collection Orbs, which players would earn by playing and open to unlock Collection items faster. I built the opening flow and the screens that showed what you unlocked.'
        ]
      }
    ],
    details: [
      { label: 'Company', value: 'Bonfire Studios' },
      { label: 'When', value: 'Mar 2023 - Dec 2026' },
      { label: 'Made With', value: 'Unity (DOTS/ECS), Noesis GUI (XAML), C#, Go, EOS SDK, Discord Social SDK' },
      { label: 'Platforms', value: 'PC (Steam), PS5, Xbox Series X|S' }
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
      { type: 'image', src: 'assets/ark_0.jpg', label: 'Lobby & Squad' },
      { type: 'image', src: 'assets/ark_1.jpg', label: 'Spires Faceoff' },
      { type: 'image', src: 'assets/ark_2.jpg', label: 'Books/Seasons' },
      { type: 'image', src: 'assets/ark_3.jpg', label: 'Collection' },
      { type: 'image', src: 'assets/ark_4.jpg', label: 'Customization' },
      { type: 'image', src: 'assets/ark_5.jpg', label: 'Friend Interactions' },
      { type: 'image', src: 'assets/ark_6.jpg', label: 'Social Menus' },
      { type: 'image', src: 'assets/ark_7.jpg', label: 'Loading Screens' },
      { type: 'image', src: 'assets/ark_8.jpg', label: 'Discord Guilds' },
      { type: 'image', src: 'assets/ark_9.jpg', label: 'Memories' }
    ],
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
    subtitle: 'Free-to-play, live-service hero battle royale developed by Respawn Entertainment',
    company: 'Respawn Entertainment',
    role: 'Lead Software Engineer (MTX / Live Content)',
    when: 'Oct 2018 – Feb 2023',
    tech: 'ReSource Engine, C/C++, Squirrel, Lua',
    platforms: 'PC (Steam & EA), PS4, PS5, Xbox One, Xbox Series X|S, Nintendo Switch',
    tagsLabel: 'PC (Steam & EA), PS4, PS5, Xbox One, Xbox Series X|S, Nintendo Switch',
    filters: ['game', 'multi'],
    coverImage: 'v4/assets/custom/apex.jpg',
    coverPosition: 'center 62%',
    thumbImage: 'v4/assets/custom/apex.jpg',
    shortBlurb:
      'Over 4 years growing from SWE Generalist to Lead SWE on Live Content (MTX), owning the in-game store and bundles, seasonal events, EA integrations, and hiring.',
    description:
      'Apex Legends is an online multiplayer battle royale game featuring squads of three players using pre-made Legends with distinctive abilities, similar to those of hero shooters. Apex takes place in an immersive universe where the story continues to evolve, maps change each season, and new Legends keep joining the fight.',
    contributionSections: [
      {
        role: 'Lead Software Engineer',
        paragraphs: [
          'Led technical direction of the Live Content team on Apex and managed the engineering efforts of our engineering group. Influenced feature scoping, resourcing, alignment, and scheduling with our Product team and stakeholders.'
        ]
      },
      {
        role: 'Senior Software Engineer',
        paragraphs: [
          'Improved our player messaging by adding the capability for deeplinking and integrating Unified Messaging into Apex Legends to allow for the personalization of messaging based on segments based on player telemetry. Integrated a code redemption service with the game so players can redeem codes from Monster Energy Drinks and other promotions to receive in-game items. Increased Marketing flexibility to give items and generate codes which can be used in many partnerships going forward.'
        ]
      },
      {
        role: 'Software Engineer',
        paragraphs: [
          "Joined the Apex team a couple months before launch. Implemented dpad navigation for all of the game's menus (previously Destiny cursor-like menu interactions only) before launch. Added a controller rebinding menu shortly after shipping due to high demand from our console playerbase. Built in several accessibility options and quality of life improvements to our in-game settings.",
          'Transitioned to working on the in-game store and built an image downloading system to fetch our store images on the fly without needing to client patch the game. Improved and built upon our initial store MTX systems. Added support for selling bundles instead of only single-item store offers. Built an in-game store page to highlight our legend editions sold via 1st party storefronts. Triaged and fixed numerous live issues over the years, ranging from first party entitlements, Belgium legal compliance for lootboxes, Japanese Currency Expiration legal compliance work, MTX support for crossplay, and telemetry additions for targeted messaging.'
        ]
      }
    ],
    details: [
      { label: 'Company', value: 'Respawn Entertainment' },
      { label: 'When', value: 'Oct 2018 - Feb 2023' },
      { label: 'Languages', value: 'C/C++, Squirrel, Lua' },
      { label: 'Platforms', value: 'PC (Steam & EA), PS4, PS5, Xbox One, Xbox Series X|S, Nintendo Switch' }
    ],
    awards: [
      'GLAAD Media Awards - Outstanding Video Game (2023)',
      'D.I.C.E. Awards - Online Game of the Year (2020)',
      'BAFTA - Best Multiplayer (2020)',
      'The Game Awards - Best Multiplayer Game (2019)',
      'Golden Joystick Awards - Best Multiplayer Game (2019)'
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
      { label: 'Visit the Site', url: 'https://www.ea.com/games/apex-legends' }
    ],
    related: ['arkheron', 'sunset-overdrive', 'cod-infinite-warfare']
  },
  {
    id: 'sunset-overdrive',
    section: 'shipped',
    title: 'Sunset Overdrive (PC Port)',
    subtitle: 'Action-adventure shooter originally developed by Insomniac Games for Xbox One and ported to PC by Blind Squirrel Games',
    company: 'Blind Squirrel Games',
    role: 'Junior UI Engineer',
    when: 'Nov 2017 - Oct 2018',
    tech: 'C++, Actionscript 3, Flash',
    platforms: 'PC (Steam & Windows Store)',
    tagsLabel: 'PC (Steam & Windows Store)',
    filters: ['game'],
    coverImage: 'v4/assets/custom/sunsetoverdrive.jpg',
    coverPosition: 'center 32%',
    thumbImage: 'v4/assets/custom/sunsetoverdrive.jpg',
    shortBlurb:
      'One of five engineers porting Sunset Overdrive from Xbox One to PC, covering the mouse-interactable map and menus, clickable button hints, display options, and multi-save UI.',
    description:
      'Sunset Overdrive is an action-adventure game set in a third-person perspective. Players navigate a metropolis called Sunset City in the year 2027. This dystopian world has been overrun by mutants called the OD, short for Overcharge Drinkers. The player character is a former FizzCo employee, tasked with cleaning up the mess left behind from a party FizzCo had thrown to celebrate the launch of its new energy drink, Overcharge Delirium XT.',
    contributionSections: [
      {
        role: 'Junior UI Engineer',
        bullets: [
          'Reworked the map to be mouse-interactable for setting waypoints, panning, and toggling key points.',
          'Implemented letterboxing and screen resolution options for UWP and Steam versions.',
          'Refactored the button hint system for PC so legends on every menu would be mouse-clickable and so that key and mouse bindings could be displayed everywhere (tutorial hints, menus, etc.).',
          'Reworked several menus such as weapon, amp, and trap selection to support mouse selection and scrolling while still being able to switch to and from controller and updating binding legends appropriately.',
          'Extended the save/load system to support multiple save files and developed new UI for choosing between saves.'
        ]
      }
    ],
    details: [
      { label: 'Company', value: 'Blind Squirrel Games' },
      { label: 'When', value: 'Nov 2017 - Oct 2018' },
      { label: 'Languages', value: 'C++, Actionscript 3, Flash' },
      { label: 'Platforms', value: 'PC (Steam & Windows Store)' }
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
    subtitle: 'Sci-fi military first-person shooter set in space and developed by Infinity Ward',
    company: 'Infinity Ward',
    role: 'UI Engineering Intern',
    when: 'Summer 2015 & Summer 2016',
    tech: 'C++, C#, Lua',
    platforms: 'PC (Steam & Windows Store), PS4, Xbox One',
    tagsLabel: 'PC (Steam & Windows Store), PS4, Xbox One',
    filters: ['game', 'multi'],
    coverImage: 'v4/assets/custom/iw.jpg',
    coverPosition: 'center 4%',
    thumbImage: 'v4/assets/custom/iw.jpg',
    shortBlurb:
      'Two-time UI engineering intern shipping menus, multiplayer rewards summary, mission teams UI, and internal UI pipeline tools across all modes.',
    description:
      'The thirteenth installment of the Call of Duty series. Includes three main modes: Campaign, Multiplayer, and Zombies. Infinite Warfare delivers space combat on the ground, in the air, and in zero gravity environments.',
    contributionSections: [
      {
        role: 'UI Engineering Intern',
        paragraphs: [
          'Developed menus and widgets in Call of Duty: Infinite Warfare for all game modes and provided support for UI elements across the game to meet ship-quality standards. Maintained and implemented new features to an internal UI tool. Developed the new rewards summary screen in multiplayer and worked on many mission teams related UI elements. Developed new menus in campaign loadouts, multiplayer, and zombies.'
        ]
      }
    ],
    details: [
      { label: 'Company', value: 'Infinity Ward' },
      { label: 'When', value: 'Summer 2015 & Summer 2016' },
      { label: 'Languages', value: 'C++, C#, Lua' },
      { label: 'Platforms', value: 'PC (Steam & Windows Store), PS4, Xbox One' }
    ],
    awards: [
      '#1 Best-Selling Video Game of 2016 in the U.S. (NPD Group)'
    ],
    media: [
      {
        type: 'youtube',
        id: '0-Eoc9tAq9A',
        poster: 'https://i.ytimg.com/vi/0-Eoc9tAq9A/hqdefault.jpg',
        thumb: 'https://i.ytimg.com/vi/0-Eoc9tAq9A/hqdefault.jpg',
        label: 'Launch Trailer'
      },
      { type: 'image', src: 'v4/assets/projects/proj2_1.jpg', label: 'Jackal Cockpit HUD' },
      { type: 'image', src: 'v4/assets/projects/proj2_2.jpg', label: 'Mission Select' },
      { type: 'image', src: 'v4/assets/projects/proj2_3.jpg', label: 'Create a Class' },
      { type: 'image', src: 'v4/assets/projects/proj2_4.jpg', label: 'Custom Game' },
      { type: 'image', src: 'v4/assets/projects/proj2_5.jpg', label: 'Zombies Lobby' }
    ],
    links: [
      { label: 'Steam Store Page', url: 'https://store.steampowered.com/app/292730/Call_of_Duty_Infinite_Warfare/' },
      { label: 'Visit the Site', url: 'https://www.callofduty.com/infinitewarfare' }
    ],
    related: ['apex-legends', 'sunset-overdrive', 'elementerra']
  },

  /* ========================================================================
     EARLIER PROJECTS
     ======================================================================== */
  {
    id: 'elementerra',
    section: 'earlier',
    title: 'ElemenTerra',
    subtitle: 'VR Worldbuilding game',
    company: 'USC AGP, Class of 2015',
    badgeLabel: 'USC Games',
    role: 'Gameplay Engineer',
    when: 'August 2014 - May 2015',
    tech: 'Unity, C#, VR, Oculus',
    platforms: 'VR (Oculus Rift)',
    tagsLabel: 'game / unity / vr',
    filters: ['game', 'unity', 'vr'],
    coverImage: 'v4/assets/custom/elementerra.jpg',
    thumbImage: 'v4/assets/custom/elementerra.jpg',
    description:
      "ElemenTerra was one of five Advanced Game Projects developed at USC during the 2014-2015 school year. It is a virtual reality world-building game using the Oculus Rift and Sixense STEM. The team leads, Max and Camille, went on to create a company called Freeform Labs. In March 2016, ElemenTerra became a part of Starbreeze Studios and they're doing some exciting work together.",
    contributionSections: [
      {
        role: 'Gameplay Engineer',
        paragraphs: [
          'While the game was an AGP, I developed an intuitive movement system using the Oculus Rift and Razer Hydra. I also programmed radial gravity on the planet and planting/growing on any surface. My favorite task was figuring out the best way to control flight and movement using both the Oculus and the Hydra so that the player did not experience any motion sickness. It was a great user experience challenge and valuable learning experience for me.'
        ]
      }
    ],
    details: [
      { label: 'What', value: 'USC AGP, Class of 2015' },
      { label: 'When', value: 'August 2014 - May 2015' },
      { label: 'Categories', value: 'Unity, C#, VR, Oculus' }
    ],
    awards: [
      'The Proto Awards - Most Innovative Honoree (2015)',
      'IndieCade - Official Selection (2015)',
      'Autodesk CG Student Awards - Game of the Year Finalist (2015)',
      'USC Symposium - Best Digital Media (2015)',
      'USC Symposium - Best Art (2015)'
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
    links: [
      {
        label: 'Starbreeze Press Release',
        url: 'http://www.starbreeze.com/2016/03/starbreeze-expands-publishing-initiative-invests-750000-usd-freeform-labs-vr-game-elementerra/'
      }
    ],
    related: ['skyshot', 'psychic', 'arkheron']
  },
  {
    id: 'skyshot',
    section: 'earlier',
    title: 'Skyshot',
    subtitle: 'Parkour-driven sports game made in Unreal Engine 4',
    company: 'USC AGP, Class of 2017',
    badgeLabel: 'USC Games',
    role: 'Lead Producer, UI Developer, Web Developer',
    when: 'January 2016 - May 2017',
    tech: 'Unreal Engine 4, Blueprints, C++',
    platforms: 'Windows w/ Steam Integration',
    tagsLabel: 'game / unreal engine / web',
    filters: ['game', 'unreal', 'web'],
    coverImage: 'v4/assets/custom/skyshot.jpg',
    thumbImage: 'v4/assets/custom/skyshot.jpg',
    description:
      'Skyshot is a multiplayer sport that combines parkour movement with grappling hooks. Players swing around the arena to pursue the ball, outmaneuver opponents, and score. Soar over your opponents in a futuristic urban landscape as you climb, pull, and shoot for ultimate victory in the Skyshot arena. The aesthetic of Skyshot is industrial, with touches of glass and stone in a big-city environment.',
    contributionSections: [
      {
        role: 'Lead Producer, UI Developer, Web Developer',
        paragraphs: [
          "As Lead Producer on Skyshot, I worked on setting long-term milestones for the team and each discipline, which includes Engineering, Design, Art, Audio, and Usability. Each week I made sure every team member was on a task that contributed to the sprint and milestone goals. Additionally, I developed the team's website from scratch, working with an artist and one other engineer to build out the whole site. Halfway through the game, I took the reins on our UI direction to ensure that we would get all the menus and HUD elements to the level of quality that we wanted by the end of the project. In particular, I implemented the newest iteration of our lobby and main menus. I also served as the point of reference for P4V (Perforce), our version control software, when the team needed support."
        ],
        note: 'AKA: "Hey Izzy, the latest on Perforce is broken and we need you to rollback to a stable point." :\')'
      }
    ],
    details: [
      { label: 'What', value: 'USC AGP, Class of 2017' },
      { label: 'When', value: 'January 2016 - May 2017' },
      { label: 'Made with', value: 'Unreal Engine 4, Blueprints, C++' },
      { label: 'Platforms', value: 'Windows w/ Steam Integration' }
    ],
    awards: ['USC Viterbi Senior Design Expo - Fan Favorite (2017)'],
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
    subtitle: 'Narrative detective game created for FireTV, AppleTV, and mobile devices',
    company: 'USC Games MFA, Class of 2016',
    badgeLabel: 'USC Games',
    role: 'Lead Engineer',
    when: 'July 2015 - May 2016',
    tech: 'Unity, C#, Fungus',
    platforms: 'FireTV, AppleTV, Android, Windows',
    tagsLabel: 'game / unity / multi-platform',
    filters: ['game', 'unity'],
    coverImage: 'v4/assets/custom/psychic.jpg',
    thumbImage: 'v4/assets/custom/psychic.jpg',
    description:
      'Psychic was the MFA Thesis project of Ascot Smith, the lead of Team Psychic. At its peak, the team had approximately 15 members, mostly artists, animators, and designers. It was also one of six Advanced Game Projects developed at USC for the 2015-2016 school year. It features a psychic detective in a Telltale-style narrative and was initially developed for the Amazon FireTV.',
    contributionSections: [
      {
        role: 'Lead Engineer',
        paragraphs: [
          'Ensured the stability of weekly builds and drove engineering decisions for the game. Oversaw and maintained version control for the project using git, Bitbucket, and SourceTree, utilizing different branches for Audio/Art, Design, and Engineering. Extended the Fungus plugin for Unity to work with the FireTV remote and AppleTV remote for choice selection. Programmed all new features for the game, including a versatile input manager for the game to easily switch between PC, Android, iOS, FireTV, or AppleTV. I also provided engineering support for the game as Ascot prepared it for release on various app stores.'
        ]
      }
    ],
    details: [
      { label: 'What', value: 'USC Games MFA, Class of 2016' },
      { label: 'When', value: 'July 2015 - May 2016' },
      { label: 'Made with', value: 'Unity, C#, Fungus' },
      { label: 'Platforms', value: 'FireTV, AppleTV, Android, Windows' }
    ],
    awards: [
      'Google Play Indie Game Festival - Official Selection (2016)',
      'Taco Bell Feed the Beta Program - Official Selection (2016)'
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
    subtitle: 'An exploration, survival game for PC and Mac',
    company: 'Intermediate Game Design Project',
    badgeLabel: 'USC Games',
    role: 'Designer & Engineer',
    when: 'Fall 2015',
    tech: 'Unity, C#',
    platforms: 'Windows, Mac',
    tagsLabel: 'game / unity',
    filters: ['game', 'unity'],
    coverImage: 'v4/assets/custom/arch.jpg',
    thumbImage: 'v4/assets/custom/arch.jpg',
    description:
      'An adventure-survival game where you explore islands and scavenge in the hopes of surviving long enough to find a way out of the archipelago. There will be day and night differences, with night time being a particularly dangerous time to be moving around as the island is full of treacherous beasts. Surviving isn’t easy and you’ll have to collect resources to sustain yourself through each day.',
    contributionSections: [
      {
        role: 'Designer & Engineer',
        paragraphs: [
          'I created this game with my friend Jasmine Ying in the Intermediate Game Design class at USC taught by Peter Brinson and Richard Lemarchand. Jasmine and I designed all the systems, locations, and objectives of the game together, then split up the engineering work. I tackled the implementation of the UI, audio, day/night cycle, journal, campfire interactions, and more throughout the four months we spent making the game. I also developed metrics to track player behavior and output data that we could easily graph and track in Excel.'
        ]
      }
    ],
    details: [
      { label: 'What', value: 'Intermediate Game Design Project' },
      { label: 'Date', value: 'Fall 2015' },
      { label: 'Made with', value: 'Unity, C#' },
      { label: 'Platforms', value: 'Windows, Mac' }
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
      { label: 'GitHub', url: 'https://github.com/Mitsukizzy/Archipelago' },
      {
        label: 'Soundtrack',
        url: 'https://soundcloud.com/alex-berner-606848481/sets/archipelago-soundtrack'
      }
    ],
    related: ['elementerra', 'psychic', 'ultimate-space-combat']
  },
  {
    id: 'artemis',
    section: 'earlier',
    title: 'Artemis',
    subtitle: 'Nutrition Tracker built for the Amazon Alexa',
    company: 'TreeHacks 2017 @ Stanford',
    badgeLabel: 'TreeHacks 2017',
    role: 'Front End Engineer',
    when: 'February 17-19, 2017',
    tech: 'HTML, CSS, PHP, SQL',
    platforms: 'Web, Alexa',
    tagsLabel: 'web / hackathon',
    filters: ['web', 'hack'],
    coverImage: 'v4/assets/custom/artemis.jpg',
    thumbImage: 'v4/assets/custom/artemis.jpg',
    description:
      'Artemis is an Amazon Alexa experience that changes the way you engage in fitness and meal tracking. Log your food, caloric intake, and know what the breakdown of your daily diet is with a simple command. All you have to do is tell Artemis that you ate something, and she\'ll automatically record it for you, retrieve all pertinent nutrition information, and see how it stacks up with your daily goals. Check how you\'re doing at anytime by asking Artemis, "How am I doing?" or looking up your stats presented in a clear and digestible way on the web dashboard.',
    contributionSections: [
      {
        role: 'Front End Engineer',
        paragraphs: [
          'Created a dashboard to display nutritional information in a more meaningful way through data visualization. Created charts and graphs using ChartJS for recent meals, caloric variance, food item percentage, water intake, and more. I used PHP and SQL to grab the data for our graphs from our node.js backend.'
        ]
      }
    ],
    details: [
      { label: 'Hackathon', value: 'TreeHacks 2017' },
      { label: 'Location', value: 'Stanford University' },
      { label: 'When', value: 'February 17-19, 2017' },
      { label: 'Languages', value: 'HTML, CSS, PHP, SQL' },
      { label: 'Platforms', value: 'Web, Alexa' }
    ],
    awardsTitle: 'Awards from TreeHacks 2017',
    awards: [
      'Amazon - Best Voice User Experience Using Amazon Alexa',
      'Qualtrics - Best Use of Data Visualization',
      'Facebook - Top Choice'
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
    subtitle: 'Personal Kitchen Assistant using the Amazon Echo',
    company: 'TreeHacks 2016 @ Stanford',
    badgeLabel: 'TreeHacks 2016',
    role: 'Front End Developer',
    when: 'February 12-14, 2016',
    tech: 'HTML, CSS, PHP',
    platforms: 'Web, Alexa',
    tagsLabel: 'web / hackathon',
    filters: ['web', 'hack'],
    coverImage: 'v4/assets/custom/echochef.jpg',
    thumbImage: 'v4/assets/custom/echochef.jpg',
    description:
      'Echo Chef provides a hands-free way to follow recipes while you cook, able to guide you through recipes interactively. Think of it as your personal assistant in the kitchen. Just add your favorite recipes to our web interface and then you can ask Echo Chef anything about them, such as step by step instructions, preheat temperatures, and more. In addition to its functionality in the kitchen, we track the data from the recipes you use and deliver it in an easily digestible way, from the completion time of each recipe, to your most used ingredients.',
    contributionSections: [
      {
        role: 'Front End Developer',
        paragraphs: [
          'I created the responsive front end for the website using Bootstrap. Developed the splash page and recipe database page, which I populated from our database using PHP with HTML and CSS. Acquired our domain and set up hosting, then made the website live. I also created the form for adding recipes and helped hook up the data to our various charts and graphs.'
        ]
      }
    ],
    details: [
      { label: 'Hackathon', value: 'TreeHacks 2016' },
      { label: 'Location', value: 'Stanford University' },
      { label: 'When', value: 'February 12-14, 2016' },
      { label: 'Languages', value: 'HTML, CSS, PHP' },
      { label: 'Platforms', value: 'Web, Alexa' }
    ],
    awardsTitle: 'Awards from TreeHacks 2016',
    awards: ['Illumio - Best Use of Data Visualization'],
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
      { label: 'Devpost', url: 'https://devpost.com/software/treehacks2016' }
    ],
    related: ['artemis', 'whiteboard-learning', 'slickdeals']
  },
  {
    id: 'slickdeals',
    section: 'earlier',
    title: 'Slickdeals',
    subtitle: 'The best deals on the internet',
    company: 'Slickdeals',
    badgeLabel: 'Internship',
    role: 'Web Development Intern',
    when: 'Summer 2014',
    tech: 'HTML, CSS, Javascript, PHP, SQL',
    platforms: 'Web, Android, iOS',
    tagsLabel: 'web',
    filters: ['web'],
    coverImage: 'v4/assets/custom/slickdeals.jpg',
    thumbImage: 'v4/assets/custom/slickdeals.jpg',
    description:
      'Often described as the "Reddit for deals," Slickdeals is the top deal sharing community on the internet. The Slickdeals Price Tracker is a tool on the site that allows users to track items and receive notifications when the price drops. Just paste the URL of any items from the supported retailers, and that item\'s price will be tracked and checked against all other retailers who sell that same item to show you the current lowest price, all time lowest price, and a graph of the item\'s price history.',
    contributionSections: [
      {
        role: 'Web Development Intern',
        paragraphs: [
          "I developed for Slickdeals' Price Tracker tool to alert users when a price drops on a tracked item across a variety of stores. I regularly performed maintenance on price scrapers for supported retailers to keep item information and prices updated. Aside from working on Price Tracker, I bugfixed issues from different areas of the website and integrated new features using PHP, SQL, Javascript, and jQuery while using HTML5 and CSS3 to convert designs into functional web pages."
        ]
      }
    ],
    details: [
      { label: 'Company', value: 'Slickdeals' },
      { label: 'When', value: 'Summer 2014' },
      { label: 'Languages', value: 'HTML, CSS, Javascript, PHP, SQL' },
      { label: 'Platforms', value: 'Web, Android, iOS' }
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
    subtitle: 'A stealth start-up focusing on an unexpected AR experience',
    company: 'Pinscreen',
    badgeLabel: 'Part-Time',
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
    contributionSections: [
      {
        role: 'UX Developer',
        paragraphs: [
          "Using AngularJS, I contributed to the design and development of Pinscreen's 2016 Elections page, which showcased GIFs made using Pinscreen's tech, featuring Trump and Clinton, the two presidential candidates at the time. Focusing on responsive design and implementation, I worked on much of the Elections page to ensure compatibility on all devices and screen sizes. I also prototyped a new page using ReactJS for the creation of user-made mashups GIFs with webcam integration."
        ]
      }
    ],
    details: [
      { label: 'Company', value: 'Pinscreen' },
      { label: 'When', value: 'Fall 2016' },
      { label: 'Languages', value: 'AngularJS, ReactJS, HTML, CSS' },
      { label: 'Platforms', value: 'Web' }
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
      {
        label: 'TechCrunch',
        url: 'https://techcrunch.com/2016/11/09/pinscreen-launches-with-high-tech-distractions-for-a-nerve-wracking-election/'
      }
    ],
    related: ['slickdeals', 'artemis', 'echo-chef']
  },
  {
    id: 'whiteboard-learning',
    section: 'earlier',
    title: 'Whiteboard Learning',
    subtitle: 'A platform for classroom communities',
    company: 'AT&T IOT Hackathon',
    badgeLabel: 'AT&T IoT Hackathon',
    role: 'Engineer & Designer',
    when: 'November 2013',
    tech: 'HTML, CSS, JS, JQuery, Node',
    platforms: 'Web',
    tagsLabel: 'web / hackathon',
    filters: ['web', 'hack'],
    coverImage: 'v4/assets/custom/whiteboard.jpg',
    thumbImage: 'v4/assets/custom/whiteboard.jpg',
    description: [
      'Whiteboard Learning is a platform for classroom communities that utilizes both mobile devices and All in One PCs. We developed our application for the AT&T IOT Hackathon where we won 1st place in the Education category and 3rd place in the overall competition.',
      'I created the initial concept of the app and programmed the front end for web with mobile and All in One PCs in mind.'
    ],
    contributionSections: [],
    details: [
      { label: 'What', value: 'AT&T IOT Hackathon' },
      { label: 'When', value: 'November 2013' },
      { label: 'Languages', value: 'HTML, CSS, JS, JQuery, Node' },
      { label: 'Platforms', value: 'Web' }
    ],
    awardsTitle: 'Awards from AT&T Internet of Things Hackathon',
    awards: [
      'Education Category - 1st Place',
      'Overall Competition - 3rd Place'
    ],
    media: [],
    links: [
      {
        label: 'Event Recap',
        url: 'https://developer.att.com/blog/at-amp-t-intel-quot-internet-of-things-quot-hackathon-event'
      },
      { label: 'GitHub', url: 'https://github.com/choiRyan/whiteboardlearn' }
    ],
    related: ['artemis', 'echo-chef', 'slickdeals']
  },
  {
    id: 'ultimate-space-combat',
    section: 'earlier',
    title: 'Ultimate Space Combat',
    subtitle: '',
    company: 'Microsoft Mashup Hackathon',
    badgeLabel: 'Microsoft Hackathon',
    role: 'Engineer & Designer',
    when: 'February 2014',
    tech: 'Unity, C#',
    platforms: 'Windows RT, Windows',
    tagsLabel: 'game / unity / hackathon',
    filters: ['game', 'unity', 'hack'],
    coverImage: 'v4/assets/custom/ultimate.jpg',
    thumbImage: 'v4/assets/custom/ultimate.jpg',
    description:
      'A space-themed, touch-controlled game for the Windows Tablet (sorry that the gif was recorded on PC). Along with three friends, I programmed for 24 hours straight to create a playable game with smooth, intuitive touch/gesture controls. I was also heavily involved in the design phase before the hackathon where we decided what the game would be.',
    contributionSections: [],
    details: [
      { label: 'What', value: 'Microsoft Mashup Hackathon' },
      { label: 'Date', value: 'February 2014' },
      { label: 'Made with', value: 'Unity, C#' },
      { label: 'Platforms', value: 'Windows RT, Windows' }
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
