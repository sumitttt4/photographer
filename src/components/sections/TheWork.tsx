"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { galleryItems as defaultItems, Category, GalleryItem } from "@/lib/data";

// Explicitly define the 3 requested categories
const displayCategories = [
    { id: "Wedding", label: "Weddings" },
    { id: "Fashion", label: "Fashion" },
    { id: "Product", label: "Product & Advertising" }
];

interface TheWorkProps {
    items?: GalleryItem[];
}

export default function TheWork({ items = defaultItems }: TheWorkProps) {
    const [activeCategory, setActiveCategory] = useState<string>("All");
    const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

    // Filter items based on active category
    // If "All", show everything. If specific, match category.
    const filteredItems = items.filter(
        (item) => activeCategory === "All" || item.category === activeCategory
    );

    // Helper to get a cover image for a category
    const getCategoryCover = (catId: string) => {
        return items.find(item => item.category === catId)?.src || "";
    }

    return (
        <section id="work" className="min-h-screen py-24 px-6 md:px-12 bg-white selection:bg-black selection:text-white">
            <div className="max-w-7xl mx-auto space-y-32">

                {/* "What I do" Section - 3 Cards */}
                <div className="space-y-16">
                    <div className="text-center space-y-6 max-w-3xl mx-auto">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-serif text-[var(--foreground)] tracking-tight"
                        >
                            What I do
                        </motion.h2>
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "60px" }}
                            viewport={{ once: true }}
                            className="h-[1px] bg-[var(--accent)] mx-auto"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        {displayCategories.map((cat, index) => (
                            <motion.div
                                key={cat.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
                                className="group flex flex-col space-y-6 cursor-pointer"
                                onClick={() => setActiveCategory(cat.id as Category)}
                            >
                                {/* Card Image - Flat, no shadow, crisp border on hover */}
                                <div className="relative aspect-[4/5] overflow-hidden bg-gray-50 border border-transparent group-hover:border-[var(--accent)] transition-colors duration-300">
                                    {getCategoryCover(cat.id) ? (
                                        <Image
                                            src={getCategoryCover(cat.id)}
                                            alt={cat.label}
                                            fill
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    ) : (
                                        <div className="h-full w-full flex items-center justify-center text-gray-300">
                                            <span className="text-xs uppercase tracking-widest">No Image</span>
                                        </div>
                                    )}
                                </div>

                                {/* Card Content - Minimal */}
                                <div className="text-center space-y-3">
                                    <h3 className="text-2xl font-serif text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors duration-300">
                                        {cat.label}
                                    </h3>
                                    <button className="text-xs font-sans font-bold uppercase tracking-widest text-[var(--muted)] border-b border-transparent group-hover:border-[var(--accent)] group-hover:text-[var(--foreground)] pb-1 transition-all duration-300">
                                        See Works
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Reset Filter */}
                    <div className="flex justify-center pt-8">
                        <button
                            onClick={() => setActiveCategory("All")}
                            className={`px-8 py-2 text-sm font-sans tracking-widest uppercase transition-colors duration-300 ${activeCategory === "All" ? "text-[var(--foreground)] border-b border-[var(--foreground)]" : "text-[var(--muted)] hover:text-[var(--foreground)]"}`}
                        >
                            View All Projects
                        </button>
                    </div>
                </div>


                {/* Masonry Gallery - High Performance */}
                <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "100px" }}
                                transition={{ duration: 0.5 }}
                                onClick={() => setSelectedImage(item)}
                                className="break-inside-avoid relative group overflow-hidden bg-gray-50 cursor-zoom-in mb-8"
                            >
                                <Image
                                    src={item.src}
                                    alt={item.alt}
                                    width={item.width}
                                    height={item.height}
                                    placeholder="blur"
                                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="
                                    className="w-full h-auto object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />

                                {/* Minimal Overlay */}
                                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300 pointer-events-none" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Lightbox Overlay */}
                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="fixed inset-0 z-[100] bg-white/98 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
                            onClick={() => setSelectedImage(null)}
                        >
                            <button
                                className="absolute top-6 right-6 md:top-8 md:right-8 p-2 hover:bg-gray-100 rounded-full text-[var(--foreground)] transition-colors z-[110]"
                                onClick={() => setSelectedImage(null)}
                            >
                                <X size={32} strokeWidth={1.5} />
                            </button>

                            <motion.div
                                initial={{ scale: 0.98, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.98, opacity: 0 }}
                                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                                className="relative w-full h-full max-w-7xl flex items-center justify-center"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="relative w-full h-full">
                                    <Image
                                        src={selectedImage.src}
                                        alt={selectedImage.alt}
                                        fill
                                        className="object-contain"
                                        sizes="100vw"
                                        priority
                                    />
                                </div>
                            </motion.div>

                            <div className="absolute bottom-8 left-8 z-[110]">
                                <p className="text-[var(--muted)] text-xs font-sans uppercase tracking-[0.2em] mb-2">Category</p>
                                <p className="text-[var(--foreground)] text-2xl font-serif">{selectedImage.category}</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </section>
    );
}
