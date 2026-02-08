const fs = require('fs');
const path = require('path');

// Use process.cwd() to get the root of the project
const projectRoot = process.cwd();
const baseSrc = path.join(projectRoot, 'public', 'assets');
const destRoot = path.join(projectRoot, 'public', 'assets');
const categories = ['Fashion', 'Product', 'Wedding', 'Portraiture'];

console.log(`Source Directory (Root): ${baseSrc}`);

// Ensure destination directories exist
categories.forEach(cat => {
    const dir = path.join(destRoot, cat);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`Created directory: ${dir}`);
    }
});

try {
    // Read all items in public/assets
    const items = fs.readdirSync(baseSrc);

    // Filter for image files only (ignore directories)
    const files = items.filter(item => {
        const fullPath = path.join(baseSrc, item);
        return fs.statSync(fullPath).isFile() && /\.(jpe?g|png|webp)$/i.test(item);
    }).sort();

    console.log(`Found ${files.length} images to organize.`);

    files.forEach((f, i) => {
        const cat = categories[i % categories.length];
        const srcPath = path.join(baseSrc, f);
        const destPath = path.join(destRoot, cat, f);

        try {
            // Check if file already exists in destination
            if (!fs.existsSync(destPath)) {
                fs.renameSync(srcPath, destPath);
                console.log(`Moved ${f} -> ${cat}`);
            } else {
                console.log(`Skipped ${f} (Exists in ${cat})`);
                // Optional: Delete duplicate in root if it exists in dest? 
                // Let's safe-move: if exists, maybe rename source?
                // For now, if it exists in dest, we assume it's the same file and maybe delete source to clean up?
                // Use caution. If user pasted same file naming, we might overwrite.
                // But renameSync fails if dest exists? No, it overwrites on some systems, errors on others.
                // fs.existsSync check prevents overwrite.
            }
        } catch (moveErr) {
            console.error(`Failed to move ${f}:`, moveErr);
        }
    });
} catch (err) {
    console.error('Error during processing:', err);
}
