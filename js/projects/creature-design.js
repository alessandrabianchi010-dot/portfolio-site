window.projectsData = window.projectsData || [];

window.projectsData.push({
  id: 4,
  order: 3,
  slug: "creature-design",
  title: "Creature Design",
  category: "creature", // env, creature, character, game, B2B, jam
  categoryLabel: "Creature Design",
  software: "ZBrush, Maya, Substance 3D Painter, Marmoset Toolbag, Photoshop",
  coverImage: "media/creature/creature-design/card.webp", // copertina della card (16:10, 960x600)
  description: "A personal project and my first foray into the world of creature design, spanning from the concept phase to the 3D realization of the animal.",

  contentBlocks: [
    { type: "image", url: "media/creature/creature-design/cover-02.webp", caption: "Final render." },

    { type: "text", tag: "h3", content: "Final Shape and Relation Size" },
    {
      type: "text",
      content: "This creature is meant to represent the omen of a far greater danger. It is not a towering monster: it is only slightly bigger than a human, with the size of a larger animal. Its true terror lies not in its physical presence, but in what it foretells: <b>its appearance is a warning</b> that something far more dreadful is drawing near."
    },
    { type: "image", url: "media/creature/creature-design/boards/02-anatomy-shapes.webp", caption: "Bone study from three animals (flamingo, kangaroo, snake), shape variants and size comparison." },
    { type: "image", url: "media/creature/creature-design/boards/01-face-turnaround.webp", caption: "Face study, wing analysis, turnaround and color variants." },

    { type: "text", tag: "h3", content: "Materials" },
    {
      type: "text",
      content: "For the materials of the creature I started with its main feature: the <b>scales</b>, which cover most of its body. I then looked for <b>feathers</b> similar to those of a parrot rather than a flamingo, as they are more compact. Finally, to add a <b>touch of elegance</b> to the lower part of the wings, I incorporated <b>peacock feathers</b>, which give the overall silhouette a more elongated and graceful shape."
    },
    { type: "image", url: "media/creature/creature-design/boards/03-materials.webp", caption: "Material study: scales, feathers and palette." },

    { type: "text", tag: "h3", content: "Blockout, Sculpting and Retopology" },
    {
      type: "image-grid",
      fit: "contain",
      images: [
        { url: "media/creature/creature-design/boards/04-blockout-sculpt.webp", caption: "Blockout and sculpting" },
        { url: "media/creature/creature-design/boards/05-retopo-uv.webp", caption: "Retopology, UVs and 3D model" }
      ]
    },

    { type: "text", tag: "h3", content: "Interactive 3D Preview" },
    {
      type: "marmoset",
      url: "media/creature/creature-design/marmoset-viewer/creaturedesign-marmoset-viewer.mview",
      poster: "media/creature/creature-design/render-04-full.webp",
      height: "550px"
    },

    { type: "text", tag: "h3", content: "Final Renders" },
    {
      type: "image-grid",
      images: [
        "media/creature/creature-design/render-01-head.webp",
        "media/creature/creature-design/render-02-wings.webp",
        "media/creature/creature-design/render-03-legs.webp",
        "media/creature/creature-design/render-04-full.webp"
      ]
    },
    { type: "text", size: "small", content: 'More on <a href="https://www.artstation.com/artwork/gw2AJG">ArtStation</a>.' }
  ]
});
