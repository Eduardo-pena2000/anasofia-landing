const exportImages = require('pdf-export-images');
const path = require('path');

async function extract() {
    try {
        console.log("Extracting images from Brochure The District. .pdf");
        const images = await exportImages("Brochure The District. .pdf", "images/the-district");
        console.log(`Extracted ${images.length} images!`);
    } catch (err) {
        console.error("Error extracting images:", err);
    }
}
extract();
