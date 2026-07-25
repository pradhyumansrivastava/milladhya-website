const sharp = require("sharp");

async function processLogo() {
  try {
    console.log("Starting image processing...");
    
    // Read the original jpeg
    const image = sharp("public/logo.jpeg");
    
    // Trim crops the border based on top-left pixel color
    await image
      .trim() 
      .toFormat("png")
      .toFile("public/logo.png");
      
    console.log("Logo processed and saved as public/logo.png successfully!");
  } catch (error) {
    console.error("Error processing logo:", error);
  }
}

processLogo();
