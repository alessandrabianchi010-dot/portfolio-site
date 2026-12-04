window.projectsData = window.projectsData || [];

// TODO (testi): descrizione scritta da me guardando i video, da far confermare ad Alessandra
// (software usati, tempi, obiettivo del progetto).
window.projectsData.push({
  id: 10,
  order: 1,
  slug: "mulino",
  title: "Mulino",
  category: "env", // env, creature, character, game, B2B, jam
  categoryLabel: "Environment Design",
  software: "Maya, ZBrush, Substance Painter, Unreal Engine 5",
  coverImage: "media/environments/mulino/card.webp", // copertina della card (16:10, 960x600)
  description: "A stylized, hand-painted 3D environment based on an original concept by Lok Du: a small watermill tower standing on a sandy island, surrounded by soft pastel cacti and the open sea.",

  contentBlocks: [
    {
      type: "video",
      url: "media/environments/mulino/showcase.mp4",
      poster: "media/environments/mulino/cover.webp",
      caption: "Real-time showcase in Unreal Engine 5. Original concept by Lok Du.",
      autoplay: true
    },
    { type: "text", tag: "h3", content: "Project Overview" },
    {
      type: "text",
      content: "The goal of this piece was to translate a 2D concept into a small, readable <b>stylized 3D environment</b> built around a single hero asset. The mill was modeled in Maya and textured with a <b>hand-painted</b> look, keeping a soft pastel palette that contrasts with the blue of the sky and the sea."
    },
    { type: "text", tag: "h3", content: "From Blockout to Final Scene" },
    {
      type: "text",
      content: "The timelapse below shows how the scene was built step by step: terrain first, then the wooden platform, the tower, the water wheel and the details, up to the final lighting and materials."
    },
    {
      type: "video",
      url: "media/environments/mulino/timelapse.mp4",
      poster: "media/environments/mulino/timelapse-poster.webp",
      caption: "Build timelapse: from blockout to final lighting.",
      autoplay: true
    },
    { type: "text", tag: "h3", content: "Modeling" },
    {
      type: "image-grid",
      fit: "contain",
      images: [
        { url: "media/environments/mulino/BaseColor.webp", caption: "Base Color" },
        { url: "media/environments/mulino/Topology.webp", caption: "Topology" },
        { url: "media/environments/mulino/Normal.webp", caption: "Normal" }
      ]
    },

    { type: "text", tag: "h3", content: "Close-ups" },
    {
      type: "carousel",
      images: [
        { url: "media/environments/mulino/CloseUp01.webp", caption: "Close-up 1" },
        { url: "media/environments/mulino/CloseUp02.webp", caption: "Close-up 2" },
        { url: "media/environments/mulino/CloseUp03.webp", caption: "Close-up 3" },
        { url: "media/environments/mulino/CloseUp04.webp", caption: "Close-up 4" }
      ]
    },

    { type: "text", tag: "h3", content: "Lighting" },
    {
      type: "image-grid",
      fit: "contain",
      images: [
        { url: "media/environments/mulino/Lighting01.webp", caption: "Morning Test" },
        { url: "media/environments/mulino/Lighting02.webp", caption: "Sunset Test" },
        { url: "media/environments/mulino/Lighting03.webp", caption: "Night Test" }
      ]
    },

    { type: "text", tag: "h3", content: "Interactive 3D Preview" },
    {
      type: "marmoset",
      url: "media/environments/mulino/mulino.mview",
      poster: "media/environments/mulino/cover.webp",
      height: "550px"
    },

    { type: "text", tag: "h3", content: "Credits & Acknowledgements" },
    {
      type: "text",
      size: "small",
      italic: true,
      content: 'Original concept and design by <b>Lok Du</b>.<br>3D reference and artistic inspiration: <a href="https://www.artstation.com/artwork/xY6dvW">H Y – Cactus Inn</a>.'
    }
    // IMMAGINI DA AGGIUNGERE (suggerite):
    // - 1 o 2 render statici ad alta risoluzione (beauty shot, close-up della ruota)
    // - texture hand-painted (base color) del legno e del tetto
  ]
});
