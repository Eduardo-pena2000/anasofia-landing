const fs = require('fs');
const path = require('path');

const srcDir = 'images/the-district-new';
const destDir = 'images/the-district';
const files = fs.readdirSync(srcDir);

// Get files with size > 100KB to filter out small icons/logos
const largeFiles = files
    .map(f => ({ name: f, size: fs.statSync(path.join(srcDir, f)).size }))
    .filter(f => f.size > 200 * 1024) // > 200KB
    .sort((a, b) => b.size - a.size) // sort largest first
    .slice(0, 10); // take top 10

console.log("Top 10 largest new images:");
largeFiles.forEach((f, index) => {
    // Copy them into the-district folder with the name expected by HTML/JS
    // but preserving their original name layout to avoid mismatch
    const newName = `district-new-${index + 1}${path.extname(f.name)}`;
    fs.copyFileSync(path.join(srcDir, f.name), path.join(destDir, newName));
    console.log(`${f.name} (${Math.round(f.size / 1024)}KB) -> ${newName}`);
});
