window.projectsData = window.projectsData || [];

window.projectsData.push({
  id: 4,
  title: "Creature Design",
  category: "creature", // SCEGLI FRA  " env, creature, character,  game, B2B, jam " 
  categoryLabel: "Creature",
  software: "",
  coverImage: "media/creature/creature-design/copertina.webp",
  description: "This work began as a personal project and an initial foray into the world of creature design, spanning from the concept phase to the 3D realization of the animal.",
  
  // COSTRUISCI LA PAGINA COME UN PUZZLE:
  contentBlocks: [
    {
      type: "text",
      tag: "h3",
      content: "Project Overview",
      align: "left"
    },
    {
      type: "text",
      content: "This creature is meant to represent the omen of a far greater danger. It is not a towering monster, instead it’s only slightly bigger than a human, with the size of a larger animal. Its true terror lies not in its physical presence, but in what foretells: its appearence is a warning that something far more dreadful is drawing near.",
      align: "left"
    },
    {
      type: "image",
      url: "media/creature/creature-design/copertina.webp",
      caption: "Final Render.",
      width: "100%",
      align: "center"
    }
  ]
});