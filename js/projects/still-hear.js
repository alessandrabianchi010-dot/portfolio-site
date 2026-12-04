window.projectsData = window.projectsData || [];

window.projectsData.push({
  id: 5,
  order: 2,
  slug: "still-hear",
  title: "Still Hear",
  category: "game", // env, creature, character, game, B2B, jam
  categoryLabel: "Game · Character & Environment Art",
  software: "Photoshop, ZBrush, Maya, Substance 3D Painter, Marmoset Toolbag, Unreal Engine",
  coverImage: "media/games/stillhear/card.webp", // copertina della card (16:10, 960x600)
  description: "Still Hear is a third-person puzzle-stealth adventure following Keepo, one of the last Sound Keepers, and Kee, his living precious heart, through a world where silence has swallowed everything.",

  contentBlocks: [
    {
      type: "video",
      url: "media/games/stillhear/trailer.mp4",
      poster: "media/games/stillhear/cover-art.webp",
      caption: "Official trailer, Digital Bros Game Academy vertical slice made in Unreal Engine 5."
    },
    {
      type: "links",
      items: [ { label: "Download the game (Windows)", url: "https://drive.google.com/drive/folders/1xmi4Ih9OvyaN_XF0l00clxVk14CIXEbM?usp=sharing", icon: "fa-solid fa-download" } ],
      note: "Windows build"
    },
    { type: "text", tag: "h3", content: "In Game Screenshot" },
    {
      type: "carousel",
      images: [
        { url: "media/games/stillhear/game-screenshot/Screen01.webp", caption: "Cave Enviroment" },
        { url: "media/games/stillhear/game-screenshot/Screen02.webp", caption: "Ruins Enviroment" },
        { url: "media/games/stillhear/game-screenshot/Screen03.webp", caption: "Puzzle Traps" },
        { url: "media/games/stillhear/game-screenshot/Screen04.webp", caption: "Opening Door Cinematic" },
        { url: "media/games/stillhear/game-screenshot/Screen05.webp", caption: "Flower Field Enviroment" }  
      ]
    },
    { type: "text", tag: "h3", content: "Character Design: Keepo" },
    {
      type: "text",
      content: "The goal was to create a character that embodied three key traits central to the game's lore: <b>delicacy, empathy and an ethereal presence</b>. I began the design process with a foundation of simple, clean shapes, gradually enriching the <b>silhouette with glass-inspired ornamental details</b> to reinforce the character's identity."
    },
    {
      type: "text",
      content: "Once the overall form and androgynous physique were established, I focused on the <b>body color palette</b>, aiming for a <b>minimal yet distinctive appearance</b> that would stand out clearly against the game's environments while remaining visually cohesive."
    },
    { type: "image", url: "media/games/stillhear/keepo-01-shape-study.webp", caption: "Shape and decoration study, final silhouette and color variants." },
    { type: "image", url: "media/games/stillhear/keepo-02-face-concept.webp", caption: "Face and hair study, final concept of Keepo." },
    { type: "image", url: "media/games/stillhear/keepo-03-model-rig-textures.webp", caption: "Turnaround, 3D model in Maya, topology, rig and textures." },

    { type: "text", tag: "h3", content: "Keepo Final Render" },
    {
      type: "text",
      content: "The final character model was <b>hand-painted</b> to achieve the look of a hybrid material inspired by ceramic and crystal. The abdomen was designed with a transparent surface to accommodate an in-game VFX that simulated glowing fragments, an important narrative element used to support the game's progression. The coat was also hand-painted, drawing its color palette from the withered flowers found throughout the game environment, reinforcing the <b>visual connection between the character and its world</b>."
    },
    { type: "image", url: "media/games/stillhear/keepo-04-final-render.webp", caption: "Keepo final render." },

    { type: "text", tag: "h3", content: "Environment Design" },
    {
      type: "text",
      content: "The environment is inspired by a world where the ruins of an ancient civilization emerge from a fantastical natural landscape. The character is born from a flower within a <b>crystal-filled cave</b>, introducing two recurring visual motifs that accompany the narrative throughout the game."
    },
    {
      type: "text",
      content: "For the game's biomes, I developed concept art and designed a variety of <b>modular assets</b> that could be reused across different environments. Each asset was hand-painted using a carefully defined color palette to ensure visual consistency and reinforce the game's artistic direction."
    },
    { type: "image", url: "media/games/stillhear/boards/environment-design.webp", caption: "Cave concept art, color variants and modular 3D assets." },
    {
      type: "image-grid",
      images: [
        { url: "media/games/stillhear/screen-02.webp", caption: "The Ruins" },
        { url: "media/games/stillhear/screen-03.webp", caption: "The Cave" },
        { url: "media/games/stillhear/screen-04.webp", caption: "The Ruins" },
        { url: "media/games/stillhear/screen-05.webp", caption: "The Flower Field" }
      ]
    },

    { type: "text", tag: "h3", content: "Cover Art" },
    {
      type: "text",
      content: "For the cover artwork, I emphasized the contrast between sound and silence, embodied by the Mother of Sound and the final boss. The composition follows a pyramidal structure, starting from the main character and naturally guiding the viewer's eye toward the two opposing figures in the background."
    },
    { type: "image", url: "media/games/stillhear/cover-art.webp", caption: "Cover art: grayscale studies and final illustration." },
    { type: "text", size: "small", content: 'More on <a href="https://www.artstation.com/artwork/XanA8l">ArtStation</a>.' }

    // DA AGGIUNGERE: trailer/gameplay del gioco (blocco "video" o "embed" YouTube)
    // e il link alla pagina del gioco (itch.io / Steam) se esiste.
  ]
});
