export type Category = "Fashion" | "Product" | "Wedding" | "Portraiture";

export interface GalleryItem {
    id: string;
    src: string;
    category: Category;
    alt: string;
    width: number;
    height: number;
}

// Helper to generate items
const generateItems = (): GalleryItem[] => {
    const categories: Category[] = ["Fashion", "Product", "Wedding", "Portraiture"];
    const items: GalleryItem[] = [];

    // Unsplash IDs suitable for each category (using random but consistent IDs)
    // These are placeholders that will resolve to appropriate photography
    const baseIds: Record<Category, string[]> = {
        Fashion: ["1515886657613-9f3515b0c78f", "1509631179647-b8b92b9634e9", "1539109136881-3be4116e0e9e", "1483985988355-763728e1935b", "1506634572416-48cdfe530110"],
        Product: ["1523275335684-37898b6baf30", "1505740420923-93d3b74548d2", "1576426863863-6e4f16b22b64", "1526170375885-4d8ecf7772fd", "1550751827-4bd374c3f58b"],
        Wedding: ["1519741497674-611481863552", "1511285560987-50417cca2d36", "1520854222325-a1c22938a192", "1515934751635-c81c6bc9a2d8", "1606800052052-a08af7148866"],
        Portraiture: ["1534528741775-53994a69daeb", "1531746020798-e6953c6e8e04", "1511367461989-f85a21fda167", "1507003211169-0a1dd7228f2d", "1438761681033-6461ffad8d80"]
    };

    for (let i = 0; i < 60; i++) {
        const category = categories[i % categories.length];
        const imageIds = baseIds[category];
        const imageId = imageIds[Math.floor(Math.random() * imageIds.length)];
        // Random height between 600 and 1200
        const height = Math.floor(Math.random() * 600) + 600;
        const width = 800;
        const uniqueId = `${imageId}?q=80&w=${width}&h=${height}&auto=format&fit=crop`;

        // NOTE FOR USER: If you add images to public/assets/[Category] folders, 
        // you would replace this logic to scan those folders. 
        // Since we are running in a client component environment for the gallery logic often,
        // we use this mock data. To use local files, you need a server component to read fs.

        items.push({
            id: `img-${i}`,
            src: `https://images.unsplash.com/photo-${uniqueId}&sig=${i}`,
            category,
            alt: `${category} photograph ${i + 1}`,
            width,
            height
        });
    }

    return items;
};

export const galleryItems = generateItems();
