"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }

        if (latest > 50) {
            setScrolled(true);
        } else {
            setScrolled(false);
        }
    });

    const scrollToSection = (id: string) => {
        setIsMobileMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            const yOffset = -80;
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    return (
        <motion.nav
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/95 backdrop-blur-sm border-b border-gray-100 py-4" : "bg-transparent py-6"}`
            }
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Logo - Playfair Display */}
                <Link
                    href="/"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="text-2xl md:text-3xl font-serif font-bold tracking-tight text-[var(--foreground)] hover:text-[var(--accent)] transition-colors duration-300"
                >
                    Lalan Photography<span className="text-[var(--accent)]">.</span>
                </Link>

                {/* Desktop Menu - Minimal Inter */}
                <div className="hidden md:flex items-center gap-12">
                    <button
                        onClick={() => scrollToSection('work')}
                        className="text-sm font-sans uppercase tracking-[0.1em] text-[var(--foreground)] hover:text-[var(--accent)] transition-colors duration-300 relative group"
                    >
                        Work
                        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--accent)] transition-all duration-300 group-hover:w-full"></span>
                    </button>

                    <button
                        onClick={() => scrollToSection('contact')}
                        className="text-sm font-sans uppercase tracking-[0.1em] text-[var(--foreground)] hover:text-[var(--accent)] transition-colors duration-300 relative group"
                    >
                        Contact
                        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--accent)] transition-all duration-300 group-hover:w-full"></span>
                    </button>
                </div>

                {/* Mobile Menu Toggle - Touch Optimized */}
                <button
                    className="md:hidden p-2 text-[var(--foreground)] active:scale-90 transition-transform"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "100vh" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="fixed inset-0 top-[60px] md:hidden bg-white z-40 overflow-hidden flex flex-col items-center justify-center space-y-8"
                    >
                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            onClick={() => scrollToSection('work')}
                            className="text-3xl font-serif text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                        >
                            Work
                        </motion.button>
                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            onClick={() => scrollToSection('contact')}
                            className="text-3xl font-serif text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                        >
                            Contact
                        </motion.button>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="absolute bottom-32 text-xs font-sans tracking-widest text-[var(--muted)]"
                        >
                            GET IN TOUCH
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
