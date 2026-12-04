window.projectsData = window.projectsData || [];
window.projectsData.push({
  id: 12,
  order: 9,
  slug: "tamagotchi",
  title: "Tamagotchi",
  category: "asset", // env, creature, character, asset, game, B2B, jam
  categoryLabel: "3D Asset",
  software: "Maya, Substance 3D Painter, Marmoset Toolbag",
  coverImage: "media/props/tamagotchi/card.webp", // copertina della card (16:10, 960x600)
  description: "A small personal project: a realistic 3D model of a Tamagotchi with its keychain, focusing on materials and texturing.",

  contentBlocks: [
    { type: "image", url: "media/props/tamagotchi/render-01.webp", caption: "Final render in Marmoset Toolbag." },
    { type: "text", tag: "h3", content: "Materials" },
    {
      type: "text",
      content: "The goal was to reproduce the different materials of the toy as faithfully as possible: the <b>glossy plastic</b> of the shell, the screen, the rubber buttons and the metal chain with its charms. All textures were created in <b>Substance 3D Painter</b>."
    },
    {
      type: "image-grid",
      images: [
        "media/props/tamagotchi/render-02.webp",
        "media/props/tamagotchi/render-03.webp"
      ]
    },
    { type: "text", tag: "h3", content: "Modeling" },
    { type: "image", url: "media/props/tamagotchi/wireframe.webp", caption: "Model and topology in Maya." },
    { type: "text", size: "small", content: 'More on <a href="https://www.artstation.com/artwork/wO6al5">ArtStation</a>.' }
  ]
});
