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
      job: "",
      police: "",
      ems: "",
      mc: "Loyal Bloodline MC, Prospect",
      gang: "",
      hangout: "",
      alsoPlays: [],

      handle: "thedadtrainer",
      creatorImage: "images/thedadtrainer-creator.jpg",
      bio: "Chicago roots. Puerto Rican blood. Cowboy soul. Nico came to Cloud City to make a name for himself and reconnect with family. He loves motorcycles, street racing and meeting new people, and loyalty goes a long way with him.",
      schedule: "",
      platform: "Twitch",
      gold: false,
      links: [ ["Twitch", "https://www.twitch.tv/thedadtrainer"] ]
    },

    {
      character: "Bobby Johnson",
      characterImage: "images/40yrgamers-character.jpg",
      job: "",
      police: "",
      ems: "",
      mc: "Loyal Bloodline MC, War Dog",
      gang: "",
      hangout: "",
      alsoPlays: [],

      handle: "40yrgamers",
      creatorImage: "images/40yrgamers-creator.jpg",
      bio: "Bobby believes loyalty isn't something you talk about, it's something you prove. He lives by his own code, he's good with his hands, and he wants to open his own mechanic shop in the city.",
      schedule: "",
      platform: "Twitch",
      gold: false,
      links: [ ["Twitch", "https://www.twitch.tv/40yrgamers"] ]
    },

];
