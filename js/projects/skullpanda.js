window.projectsData = window.projectsData || [];

window.projectsData.push({
  id: 2,
  order: 5,
  slug: "skullpanda",
  title: "Skullpanda",
  category: "character", // env, creature, character, game, B2B, jam
  categoryLabel: "Character Design & 3D",
  software: "Maya, ZBrush, Substance 3D Painter, Marmoset Toolbag, Photoshop",
  coverImage: "media/characters/skull-panda/card.webp", // copertina della card (16:10, 960x600)
  description: "A personal redesign of a Skullpanda designer toy, from 2D concept to a fully textured 3D collectible figure.",

  contentBlocks: [
    { type: "image", url: "media/characters/skull-panda/render-01.webp", caption: "Final render in Marmoset Toolbag." },

    { type: "text", tag: "h3", content: "Concept" },
    {
      type: "text",
      // TODO: testo scritto da me guardando la tavola, da far confermare ad Alessandra
      content: "Starting from the original figure, I redesigned the character with a <b>bonnet-like head</b> decorated with a flower, long beaded antennae and an <b>ink splash</b> that wraps around the body and becomes the base of the toy. The color palette was kept soft and cold, with dark accents on the details."
    },
    { type: "image", url: "media/characters/skull-panda/concept-board.webp", caption: "Reference, concept, color palette and turnaround (front, side, back)." },

    { type: "text", tag: "h3", content: "Sculpting" },
    {
      type: "image-grid",
      fit: "contain",
      images: [
        { url: "media/characters/skull-panda/sculpt-01-base.webp", caption: "Base sculpt in ZBrush" },
        { url: "media/characters/skull-panda/sculpt-02-details.webp", caption: "Details: flower, antennae and splash" }
      ]
    },

    { type: "text", tag: "h3", content: "Topology, Normals and Texturing" },
    { type: "image", url: "media/characters/skull-panda/topology-normals-texture.webp", caption: "Wireframe, normal map and textured model." },

    { type: "text", tag: "h3", content: "Interactive 3D Preview" },
    {
      type: "marmoset",
      url: "media/characters/skull-panda/marmoset-viewer/skullpanda-marmoset-viewer.mview",
      poster: "media/characters/skull-panda/render-02.webp",
      height: "550px"
    },

    { type: "text", tag: "h3", content: "Final Renders" },
    {
      type: "image-grid",
      images: [
        "media/characters/skull-panda/render-02.webp",
        "media/characters/skull-panda/render-03.webp",
        "media/characters/skull-panda/render-04.webp"
      ]
    },
    { type: "text", size: "small", content: 'More on <a href="https://www.artstation.com/artwork/P46w91">ArtStation</a>.' }
  ]
});
