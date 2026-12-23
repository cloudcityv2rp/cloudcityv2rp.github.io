/* =====================================================================
   CREATORS.JS  ·  EVERY CREATOR CARD LIVES HERE
   ---------------------------------------------------------------------
   TO ADD A CREATOR:
   1. Put two pictures in the images folder: one of their
      character and one of them.
   2. Copy the blank card below and paste it above the "];" line.
   3. Fill in the words between the quote marks. Keep the commas.
   Leave anything you don't have as "" and the card will skip it.

    {
      character: "",
      characterImage: "images/theirname-character.jpg",
      job: "",
      police: "",
      ems: "",
      mc: "",
      gang: "",
      hangout: "",
      alsoPlays: [ ["Name", "job"] ],

      handle: "",
      creatorImage: "images/theirname-creator.jpg",
      bio: "",
      story: "",
      schedule: "",
      gold: false,
      links: [ ["Twitch", "https://twitch.tv/theirname"] ]
    },

   character side = the front.  creator side = the back.
   police, ems, mc, gang = the name and their rank, like "LSPD, Officer"
              or "Loyal Bloodline MC, Prospect". Whatever you fill in
              shows on the card. Leave the rest as "".
              Only list what's already public in the city. Leave out
              undercover cops, secret members and anything unrevealed.
   bio      = about the creator.  story = about the character.
              Fill in both and the back gets a button for each one.
   characterImage can be one picture, or several for a gallery:
              [ "images/one.jpg", "images/two.jpg" ]
   title    = the word in the top corner, like "Owner". Skip it and it says Creator.
   alsoPlays = their other characters. Use [] if there aren't any.
   gold     = true gives the card a gold border and a star
   outline   = a color for the card's outline, like "#ff5fb0"
   nameColor = a color for the box around their username
   Each creator can share their own card: add # and their handle to the
   page link, like  cloudcityv2rp.github.io/#mjheart
   ===================================================================== */

// Where the Apply button goes: #creator-applications (Citizens in the Discord can see it)
window.DISCORD = "https://discord.com/channels/1540323062736486442/1566882363789807788";

// How many cards to show in total. Empty spots show as "Slot open".
window.TOTAL_SLOTS = 9;

window.CREATORS = [

    {
      title: "Owner",
      character: "Bishop D Ace",
      characterImage: [
        "images/nellyb_gaming-character-1.jpg",
        "images/nellyb_gaming-character-2.jpg",
        "images/nellyb_gaming-character-3.jpg"
      ],
      job: "",
      police: "",
      ems: "",
      mc: "Loyal Bloodline MC, President",
      gang: "",
      hangout: "",
      alsoPlays: [],
      story: "MEET BISHOP D ACE, MY MAIN CHARACTER IN FIVEM, THE BOOGEYMAN, THE BIG BAD PREZ... THE MAN WHO POLICE FEAR AND BANKS HATE TO SEE COMING. HE RUNS THE LOYAL BLOODLINE MC AND HE IS A MAN OF THE PEOPLE. HE ROBS THE RICH AND THE RICH INSTALLATIONS. HE IS THE PROBLEM AND BAD GUY THE WORLD NEEDS, BUT THIS IS ALL RP, SO ROLEPLAY TO FIND OUT. COME HANG OUT IN THE CITY AND START A STORY, AND WHO KNOWS, FATE MAY PUT US TOGETHER!!",

      handle: "nellyb_gaming",
      creatorName: "Nelly B",
      creatorImage: "images/nellyb_gaming-creator.jpg",
      bio: [
        "YURRR MY NAME IS NELLY B!!! YOUR FAVORITE TALL CHOCOLATE STREAMER",
        "VARIETY STREAMER",
        "MILITARY VET",
        "NAVY AND ARMY, SO YEAH, MY MIND ALL OVER THE PLACE",
        "FROM FB GAMING AFTER COVID TO STREAMING FULL TIME ON TWITCH, THIS IS WHAT I DO NOWADAYS",
        "WE PLAY HORROR GAMES, STORY GAMES AND A LOT OF ROLEPLAY LIKE REDM OR FIVEM CONTENT"
      ],
      schedule: "",
      platform: "Twitch",
      gold: true,
      links: [ ["Twitch", "https://www.twitch.tv/nellyb_gaming"] ]
    },

    {
      title: "Owner & Developer",
      character: "Lee Nover",
      characterImage: "images/itstysonb-character.jpg",
      job: "Owner of Pho King Pho, works at LS Customs",
      police: "",
      ems: "",
      mc: "Loyal Bloodline MC, Vice President",
      gang: "",
      hangout: "",
      alsoPlays: [],
      story: "",

      handle: "itstysonb",
      creatorName: "Ty",
      creatorImage: "images/itstysonb-creator.jpg",
      bio: "I'm Tyson, I'm 33 and I love video games! I'm from Melbourne, Australia, and I wanna build an amazing community where we can all chill and talk a lot of kaka.",
      schedule: "",
      gold: true,
      links: [ ["Twitch", "https://www.twitch.tv/itstysonb"] ]
    },

    {
      title: "Community Manager",
      character: "Allie Darling",
      characterImage: "images/mjheart-character.jpg",
      job: "Owner of Wednesdays",
      police: "",
      ems: "",
      mc: "Loyal Bloodline MC, Member and soon-to-be First Lady",
      gang: "",
      hangout: "",
      alsoPlays: [ ["Margo Blake", "real estate"], ["Scarlet Rae Delacroix", "police"] ],

      handle: "mjheart",
      creatorImage: "images/mjheart-creator.jpg",
      bio: "Warm, neurodivergent-friendly variety stream with a whole lot of roleplay.",
      schedule: "Wednesdays, around 7:30 PM ET",
      gold: false,
      outline: "#ff5fb0",
      links: [
        ["Twitch", "https://twitch.tv/mjheart"],
        ["YouTube", "https://www.youtube.com/@heymjheart"],
        ["Characters", "https://heymjheart-hub.github.io/cloudcity/"]
      ]
    },

    // Still needs pictures: add characterImage and creatorImage when they come in
    {
      title: "Developer",
      character: 'Vincent "Vinnie" DeMarco',
      initials: "V",
      creatorInitials: "?",
      characterImage: "",
      job: "",
      police: "",
      ems: "",
      mc: "Loyal Bloodline MC, Prospect",
      gang: "",
      hangout: "",
      alsoPlays: [],
      story: "“Family takes care of family.” Vinnie grew up behind the bar at Salieri's and could drive anything with an engine by sixteen. Then his father packed his bags and sent him to Bishop and the Loyal Bloodline, where he found something he never knew he was missing: brotherhood. Now he's a 19-year-old prospect and a laid-back smartass who's loyal to a fault. He doesn't need a fancy title. He just wants to earn his patch.",

      handle: "iamuser_unknown",
      creatorName: "User_Unknown",
      creatorImage: "",
      bio: "Aye YO! I'm User_Unknown, a guy in his 20s who always wanted to make YouTube content and stream on Twitch. I'm an avid storyteller. I've been playing D&D and DMing for over 10 years, and I write short stories, screenplays and songs too. These days it's mostly GTA RP, simulation games and horror, with some NBA 2K, Marvel Rivals and League of Legends now and again!",
      schedule: "",
      gold: false,
      outline: "#ff2a2a",
      links: [ ["Twitch", "https://www.twitch.tv/iamuser_unknown"] ]
    },

    {
      character: "Bobby Johnson",
      characterImage: "images/40yrgamers-character.jpg",
      job: "Owner of LS Customs",
      police: "",
      ems: "",
      mc: "Loyal Bloodline MC, War Dog",
      gang: "",
      hangout: "",
      alsoPlays: [],

      handle: "40yrgamers",
      creatorImage: "images/40yrgamers-creator.jpg",
      story: "Bobby believes loyalty isn't something you talk about, it's something you prove. He lives by his own code, he's good with his hands, and he runs his own mechanic shop in the city, LS Customs.",
      schedule: "",
      platform: "Twitch",
      gold: false,
      links: [ ["Twitch", "https://www.twitch.tv/40yrgamers"] ]
    },

    {
      character: 'Nico "Cowboy" Morales',
      characterImage: "images/thedadtrainer-character.jpg",
      job: "Works at LS Customs",
      police: "",
      ems: "",
      mc: "Loyal Bloodline MC, Prospect",
      gang: "",
      hangout: "",
      alsoPlays: [],

      handle: "thedadtrainer",
      creatorImage: "images/thedadtrainer-creator.jpg",
      story: "Chicago roots. Puerto Rican blood. Cowboy soul. Nico came to Cloud City to make a name for himself and reconnect with family. He loves motorcycles, street racing and meeting new people, and loyalty goes a long way with him.",
      schedule: "",
      platform: "Twitch",
      gold: false,
      links: [ ["Twitch", "https://www.twitch.tv/thedadtrainer"] ]
    },

    // Placeholder: swap in the full card when their info comes in
    {
      title: "Coming soon",
      character: "Ria Knox",
      handle: "RoyalTay",
      links: []
    },

    // Placeholder: swap in the full card when their info comes in
    {
      title: "Coming soon",
      character: "Odette Owens",
      characterImage: "images/elledotmo-character.jpg",
      handle: "ElleDotMo",
      links: []
    },

];

/* =====================================================================
   THE SLIDESHOW  (shows up under the cards once there are pictures here)
   Put the pictures in images/slides and add a line for each one:
      { image: "images/slides/one.jpg", caption: "What's happening here" },
   ===================================================================== */
window.SLIDESHOW = {
  heading: "You should've been there",
  text: "Cloud City creators, out in the real world.",
  slides: [
    { image: "images/slides/twitchcon-table.jpg", caption: "TwitchCon 2026. The whole table showed up." },
    { image: "images/slides/twitchcon-crew.jpg", caption: "Finally in the same city" },
    { image: "images/slides/twitchcon-hallway.jpg", caption: "Nobody was ready for this picture" },
    { image: "images/slides/twitchcon-selfie.jpg", caption: "Photobombed, and better for it" },
    { image: "images/slides/twitchcon-sunshine.jpg", caption: "This is what the city is really about" },
  ]
};

/* =====================================================================
   MCS, GANGS AND GROUPS
   Copy a block to add one. members fills in by itself: anyone whose card
   has this name in mc, gang, police or ems shows up with their rank.
   ===================================================================== */
window.GROUPS = [
    {
      name: "Loyal Bloodline MC",
      type: "Motorcycle club",
      image: "images/groups/loyal-bloodline.jpg",
      text: "Loyalty over everything. The Loyal Bloodline rides in black and gold, and blood makes you related, but loyalty makes you family."
    },

    // small: true makes the smaller cards. badge = the little label on the picture.
    {
      name: "Cloud City Police Department",
      type: "Police",
      image: "images/groups/police.jpg",
      text: "Chases, investigations and hard choices. Good crime stories need good cops.",
      badge: "Hiring",
      small: true
    },
    {
      name: "Cloud City EMS",
      type: "EMS",
      image: "images/groups/ems.svg",
      text: "First on the scene when it all goes wrong. The city can't run without them.",
      badge: "Hiring",
      small: true
    },
    {
      name: "Order of the Crow MC",
      type: "Motorcycle club",
      image: "images/groups/order-of-the-crow.webp",
      fit: true,
      text: "The Crows just landed in Grapeseed, and they're new to the city.",
      badge: "New",
      small: true
    },
];

// The "we're hiring" banner under the groups. Delete this whole block to take it down.
window.HIRING = {
  image: "images/groups/police-hiring.jpg",
  heading: "We need more cops and EMS",
  text: "Tired of running from the sirens? Get behind them. The city is looking for police and EMS right now.",
  links: [
    ["Apply for police", "https://discord.com/channels/1540323062736486442/1540423494909567136"],
    ["Open a ticket for EMS", "https://discord.com/channels/1540323062736486442/1540423871927287909"]
  ]
};
