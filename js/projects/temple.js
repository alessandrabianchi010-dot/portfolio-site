window.projectsData = window.projectsData || [];

window.projectsData.push({
  id: 3,
  order: 4,
  slug: "ancient-abandoned-temple",
  title: "Ancient Abandoned Temple",
  category: "env", // env, creature, character, game, B2B, jam
  categoryLabel: "Environment Design",
  software: "Maya, Unreal Engine 5.6, Ultra Dynamic Sky",
  coverImage: "media/environments/temple/card.webp", // copertina della card (16:10, 960x600)
  description: "A personal project developing a realistic beauty corner within an abandoned temple setting, focusing on water shaders, volumetric fog and lighting in Unreal Engine 5.6.",

  contentBlocks: [
    {
      type: "video",
      url: "media/environments/temple/env-render.mp4",
      poster: "media/environments/temple/env-render-poster.webp",
      caption: "Cinematic render in Unreal Engine 5.6.",
      autoplay: true
    },
    { type: "text", tag: "h3", content: "Project Overview" },
    {
      type: "text",
      content: "For this personal project, I developed a small beauty corner within a realistic setting, focusing on water shader development and lighting using <b>Ultra Dynamic Sky</b> in Unreal Engine 5.6. I started by researching images to select the architecture for the scene; I then developed a blockout in Maya and imported it into Unreal to test the camera placement and lighting."
    },
    { type: "image", url: "media/environments/temple/reference-board.webp", caption: "Reference board." },
    {
      type: "image-grid",
      images: [
        { url: "media/environments/temple/blockout-maya-01.webp", caption: "Blockout in Maya" },
        { url: "media/environments/temple/blockout-maya-02.webp", caption: "Blockout with vegetation and water" },
        { url: "media/environments/temple/lighting-test-unreal.webp", caption: "First lighting test in Unreal" },
        { url: "media/environments/temple/lighting-pass.webp", caption: "Lighting pass" }
      ]
    },

    { type: "text", tag: "h3", content: "Water Shader & Volumetric Atmosphere" },
    {
      type: "text",
      content: "For the water material, I aimed to create something as realistic as possible, that would blend with the terrain texture while producing strong light reflections. By adding volumetric fog, I was able to achieve the effect of mist rising from the pond and catching the rays of light."
    },
    { type: "image", url: "media/environments/temple/water-shader.webp", caption: "Water shader material.", width: "90%" },

    { type: "text", tag: "h3", content: "Assets and Textures" },
    {
      type: "image-grid",
      images: [
        { url: "media/environments/temple/asset-doorway.webp", caption: "Doorway asset" },
        { url: "media/environments/temple/asset-column.webp", caption: "Column asset" }
      ]
    },

    { type: "text", tag: "h3", content: "Technical Breakdown" },
    { type: "text", content: "Light complexity and world normal visualizations.", italic: true },
    {
      type: "image-grid",
      images: [
        "media/environments/temple/shader-complexity.webp",
        "media/environments/temple/world-normals.webp"
      ]
    },

    { type: "text", tag: "h3", content: "Final Render" },
    { type: "image", url: "media/environments/temple/final-render-01.webp" },
    { type: "image", url: "media/environments/temple/final-render-02.webp" },
    { type: "text", size: "small", content: 'More on <a href="https://www.artstation.com/artwork/mO8rkY">ArtStation</a>.' }
  ]
});
