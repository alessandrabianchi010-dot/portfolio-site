window.projectsData = window.projectsData || [];

window.projectsData.push({
  id: 7,
  order: 8,
  slug: "destinazione-vacanze",
  title: "Destinazione Vacanze",
  category: "B2B", // env, creature, character, game, B2B, jam
  categoryLabel: "Mobile Game · Client Work",
  software: "", // TODO: es. Unity, Photoshop, Illustrator
  coverImage: "media/bluvacanze/destinazione-vacanze/card.webp", // copertina della card (16:10, 960x600)
  description: "A mobile game developed for the travel agency Bluvacanze, designed to entertain visitors on the agency's website while encouraging them to explore new travel destinations.",

  contentBlocks: [
    { type: "image", url: "media/bluvacanze/destinazione-vacanze/website-banner-01.webp", caption: "The game featured on the Bluvacanze website." },
    { type: "text", tag: "h3", content: "The Game" },
    {
      type: "text",
      content: "The goal was to create a <b>simple, engaging experience</b> that could entertain visitors on the agency's website. The gameplay revolves around rotating the planet to guide a hot air balloon toward a specific destination, combining intuitive mechanics with a lighthearted challenge."
    },
    {
      type: "image-grid",
      images: [
        { url: "media/bluvacanze/destinazione-vacanze/title-screen.webp", caption: "Title screen" },
        { url: "media/bluvacanze/destinazione-vacanze/gameplay.webp", caption: "Gameplay" },
        { url: "media/bluvacanze/destinazione-vacanze/destination-reached.webp", caption: "Destination reached" },
        { url: "media/bluvacanze/destinazione-vacanze/pause-menu.webp", caption: "Pause menu" }
      ]
    },
    { type: "text", tag: "h3", content: "Art Direction" },
    {
      type: "text",
      content: "From an <b>artistic perspective</b>, we blended 2D elements with 3D assets, embracing a vibrant cartoon-inspired visual style. Bold <b>colors and playful aesthetics</b> were carefully chosen to <b>capture users' attention</b> and create an inviting experience that reflects the excitement of travel."
    },
    { type: "image", url: "media/bluvacanze/destinazione-vacanze/game-ui.webp", caption: "Game UI." },
    { type: "image", url: "media/bluvacanze/destinazione-vacanze/landmark-sprites.webp", caption: "Some of the in-game landmark sprites." },
    {
      type: "text",
      size: "small",
      italic: true,
      content: "Credits: the loading screen, a selection of the in-game landmark sprites and several textures were created by Filippo Zanelli."
    }
  ]
});
