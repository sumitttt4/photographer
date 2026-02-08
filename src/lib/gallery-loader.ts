import fs from "fs";
import path from "path";
import { GalleryItem, Category } from "./data";
import { galleryItems as mockItems } from "./data";

export async function getGalleryItems(): Promise<GalleryItem[]> {
    const assetsDir = path.join(process.cwd(), "public/assets");
    const categories: Category[] = ["Fashion", "Product", "Wedding", "Portraiture"];
    const items: GalleryItem[] = [];

    try {
        // Check if assets directory exists
        if (!fs.existsSync(assetsDir)) {
            return mockItems;
        }

        let globalIndex = 0;

        for (const category of categories) {
            const categoryDir = path.join(assetsDir, category);

            if (fs.existsSync(categoryDir)) {
                const files = fs.readdirSync(categoryDir);

                // Filter for image files
                const imageFiles = files.filter(file =>
                    /\.(jpg|jpeg|png|webp|avif)$/i.test(file)
                );

                for (const file of imageFiles) {
                    // We can't easily get dimensions server-side without an external library like sharp or image-size
                    // and we want to avoid extra heavy dependencies if possible.
                    // However, for Masonry layout, we ideally need layout data or we just let it flow.
                    // A simple trick: assign random height for layout simulation if we can't read it, 
                    // OR just use standard w-full h-auto and let CSS masonry handle it (but existing code uses fixed width/height for next/image).
                    // If we assume user provides optimized images, we might use "fill" or generic dimensions.
                    // For now, let's stick to a safe default and maybe randomized height for the 'masonry' feel props if we can't read file.

                    // Actually, standard practice without 'image-size' lib is tricky for Next/Image 'width'/'height' requirement.
                    // We will assume 800x1000 for placeholder if we can't read it, or use `import-size` package.
                    // But installing a package now might be overkill/risk.
                    // Let's use randomized aspect ratios for the 'container' but the image object-cover.
                    // Wait, if I use local images, Next.js can verify size import if I import them? No, dynamic list.

                    // Deterministic height based on filename to avoid hydration mismatches
                    const hash = file.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
                    const height = (hash % 400) + 600; // Value between 600 and 1000

                    items.push({
                        id: `${category}-${file}`,
                        src: `/assets/${category}/${file}`,
                        category,
                        alt: `${category} photo - ${file}`,
                        width: 800,
                        height: height
                    });
                    globalIndex++;
                }
            }
        }

        if (items.length === 0) {
            return mockItems;
        }

        return items;

    } catch (error) {
        console.error("Error reading gallery images:", error);
        return mockItems;
    }
}
