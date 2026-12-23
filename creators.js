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
   Each creator can share their own card: add # and their handle to the
   page link, like  cloudcityv2rp.github.io/#mjheart
   ===================================================================== */

// Where the Apply button goes: #creator-applications (Citizens in the Discord can see it)
window.DISCORD = "https://discord.com/channels/1540323062736486442/1566882363789807788";

// How many cards to show in total. Empty spots show as "Slot open".
window.TOTAL_SLOTS = 8;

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
      title: "Community Manager",
      character: "Allie Darling",
      characterImage: "images/mjheart-character.jpg",
      job: "Owner of Wednesdays",
      police: "",
      ems: "",
      mc: "Loyal Bloodline MC",
      gang: "",
      hangout: "Wednesdays",
      alsoPlays: [ ["Margo Blake", "real estate"], ["Scarlet Rae Delacroix", "police"] ],

      handle: "mjheart",
      creatorImage: "images/mjheart-creator.jpg",
      bio: "Warm, neurodivergent-friendly variety stream with a whole lot of roleplay.",
      schedule: "Wednesdays, around 7:30 PM ET",
      gold: false,
      links: [
        ["Twitch", "https://twitch.tv/mjheart"],
        ["YouTube", "https://www.youtube.com/@heymjheart"],
        ["Characters", "https://heymjheart-hub.github.io/cloudcity/"]
      ]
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
      handle: "ElleDotMo",
      links: []
    },

];
