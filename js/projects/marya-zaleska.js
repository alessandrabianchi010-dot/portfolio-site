window.projectsData = window.projectsData || [];

window.projectsData.push({
  id: 11,
  order: 6,
  slug: "marya-zaleska",
  title: "Marya Zaleska",
  category: "character", // env, creature, character, game, B2B, jam
  categoryLabel: "Character Design",
  software: "Photoshop", // TODO: verificare
  coverImage: "media/characters/marya-zaleska/card.webp", // copertina della card (16:10, 960x600)
  description: "A character redesign of Marya Zaleska from the 1936 movie \"Dracula's Daughter\", together with the concept of her bedroom.",

  contentBlocks: [
    { type: "text", tag: "h3", content: "Concept" },
    {
      type: "text",
      content: "Starting with the keywords <b>delirious, lush and gothic</b>, I drew inspiration from 1920s fashion to blend the macabre with feminine sensuality. I studied the <b>gestures</b> of actresses from that era and the fashion that defined the Roaring Twenties, exaggerating <b>facial features</b> to give the character personality."
    },
    { type: "image", url: "media/characters/marya-zaleska/01-shape-dress-study.webp", caption: "Shape study, dress design study, face and hair study, gestures." },

    { type: "text", tag: "h3", content: "Color and Fabric" },
    {
      type: "text",
      content: "Among the various <b>color combinations</b> for the dress, I chose shades of purple and ochre yellow, which symbolize both <b>richness and darkness</b>. The volume and ornamentation of the dress contrast with the angular lines of the face and body. A floral <b>pattern design</b> decorates the entire upper part of the dress."
    },
    { type: "image", url: "media/characters/marya-zaleska/02-color-fabric.webp", caption: "Color test, final character and fabric study, pattern design." },

    { type: "text", tag: "h3", content: "The Bedroom" },
    {
      type: "text",
      content: "I also envisioned the <b>character's bedroom</b>. Drawing inspiration from 1920s design and <b>Art Nouveau</b>, the room has a dark yet feminine atmosphere, much like the character herself: the elements tell the protagonist's story. The <b>lights</b> have been positioned to enhance the <b>atmosphere</b> of the bedroom and make the <b>gold elements</b> stand out."
    },
    { type: "image", url: "media/characters/marya-zaleska/03-bedroom.webp", caption: "Isometric projection of the interior, furniture variants and color tests." }

    // IMMAGINI DA AGGIUNGERE (suggerite): il personaggio finale a figura intera su sfondo pulito
    // (servirebbe anche come copertina migliore) e i 3 render della stanza in alta risoluzione.
  ]
});
