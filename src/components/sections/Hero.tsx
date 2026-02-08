"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] w-full flex items-center bg-[var(--background)] pt-20 pb-20 md:pt-32">
            <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center px-6">

                {/* Left Column: Image (Portrait) */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative w-full aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-gray-50 border border-gray-100"
                    suppressHydrationWarning
                >
                    <Image
                        src="/assets/Portraiture/WhatsApp Image 2026-02-05 at 10.58.34 PM.jpeg"
                        alt="Lalan - Professional Photographer"
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement?.classList.add('flex', 'items-center', 'justify-center', 'text-gray-400', 'bg-gray-100');
                            if (e.currentTarget.parentElement) e.currentTarget.parentElement.innerText = 'Portrait Image Not Found';
                        }}
                    />
                </motion.div>

                {/* Right Column: Content */}
                <div className="flex flex-col justify-center text-left space-y-10">
                    <div className="space-y-6">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-5xl md:text-7xl font-serif font-medium text-[var(--foreground)] leading-tight tracking-tight"
                        >
                            Hi, I’m Lalan!
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="text-lg md:text-xl text-[var(--muted)] font-sans font-light leading-relaxed max-w-lg"
                        >
                            I’m a professional photographer and filmmaker who believes every frame tells a story.
                        </motion.p>
                    </div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="grid grid-cols-3 gap-8 border-t border-gray-100 pt-8 w-full max-w-md"
                    >
                        <div className="space-y-1">
                            <span className="block text-3xl font-serif text-[var(--foreground)]">100+</span>
                            <span className="block text-xs font-sans uppercase tracking-widest text-[var(--muted)]">Projects</span>
                        </div>
                        <div className="space-y-1">
                            <span className="block text-3xl font-serif text-[var(--foreground)]">95+</span>
                            <span className="block text-xs font-sans uppercase tracking-widest text-[var(--muted)]">Happy Clients</span>
                        </div>
                        <div className="space-y-1">
                            <span className="block text-3xl font-serif text-[var(--foreground)]">3+</span>
                            <span className="block text-xs font-sans uppercase tracking-widest text-[var(--muted)]">Years Exp.</span>
                        </div>
                    </motion.div>

                    {/* CTA Buttons - Flat Design */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="flex flex-wrap gap-5 pt-4"
                    >
                        <button
                            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                            className="group px-8 py-3 bg-[var(--foreground)] text-white text-sm font-sans tracking-wide hover:bg-[var(--accent)] transition-colors duration-300 rounded-none transform active:scale-95"
                        >
                            View Works
                        </button>
                        <button
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            className="group px-8 py-3 border border-[var(--foreground)] text-[var(--foreground)] text-sm font-sans tracking-wide hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300 rounded-none active:scale-95 bg-transparent"
                        >
                            Contact Me
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
