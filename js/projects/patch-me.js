window.projectsData = window.projectsData || [];

window.projectsData.push({
  id: 9,
  order: 7,
  slug: "patch-me-if-you-can",
  title: "Patch Me If You Can",
  category: "game", // env, creature, character, game, B2B, jam
  categoryLabel: "Game · 3D Characters & UI",
  software: "Maya, Photoshop", // TODO: verificare (Substance Painter? motore di gioco?)
  coverImage: "media/games/patch-me/card.webp", // copertina della card (16:10, 960x600)
  description: "Patch Me If You Can is a first-person game. The player is Voo Dude, a tailor who must hunt down his escaped voodoo dolls.",

  contentBlocks: [
    {
      type: "video",
      url: "media/games/patch-me/trailer.mp4",
      poster: "media/games/patch-me/cover.webp",
      caption: "Official trailer."
    },
    {
      type: "links",
      items: [ { label: "Download the game (Windows)", url: "https://drive.google.com/drive/folders/1PJK-tjhMudRW1H-Mi3xWDz-_20rWWweq?usp=sharing", icon: "fa-solid fa-download" } ],
      note: "Windows build"
    },
    { type: "image", url: "media/games/patch-me/cover.webp", caption: "Cover art." },
    { type: "text", tag: "h3", content: "Art Direction" },
    {
      type: "text",
      content: "The game features a <b>colorful, cartoon-inspired art style</b> with vibrant, saturated colors. The models have been textured to create the <b>illusion of a two-dimensional, hand-drawn look</b>."
    },
    { type: "text", tag: "h3", content: "The Puppets: Jujo, Koko and Gruntz" },
    { type: "image", url: "media/games/patch-me/01-puppets.webp", caption: "Early concept sketches, turnarounds (concept by Andrei Cadrì), 3D models and final render of the puppets." },
    { type: "text", tag: "h3", content: "UI" },
    { type: "image", url: "media/games/patch-me/02-ui-cover.webp", caption: "UI elements, in-game screens and cover art." }

    // DA AGGIUNGERE (suggerito): render singoli dei 3 pupazzi. Se è stato fatto in una game jam, cambia category in "jam".
  ]
});
