"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

export default function AboutContact() {
    return (
        <section id="contact" className="bg-[var(--background)] py-20 px-6 border-t border-[var(--accent)]/10">
            <div className="max-w-4xl mx-auto space-y-16">

                {/* Contact Area */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24 pt-10"
                >
                    <div className="text-center md:text-left space-y-2">
                        <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] font-sans">Get in Touch</p>
                        <h3 className="text-3xl md:text-4xl font-serif text-[var(--foreground)]">Let's work together.</h3>
                    </div>

                    <div className="flex flex-col gap-6">
                        <a
                            href="mailto:bgautam1254@gmail.com"
                            className="group flex items-center gap-4 text-lg md:text-xl font-sans font-light text-[var(--foreground)] hover:text-[var(--accent)] transition-colors duration-300"
                        >
                            <span className="p-3 bg-gray-50 rounded-full group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
                                <Mail size={18} strokeWidth={1.5} />
                            </span>
                            <span>bgautam1254@gmail.com</span>
                        </a>

                        <a
                            href="tel:+919971344401"
                            className="group flex items-center gap-4 text-lg md:text-xl font-sans font-light text-[var(--foreground)] hover:text-[var(--accent)] transition-colors duration-300"
                        >
                            <span className="p-3 bg-gray-50 rounded-full group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
                                <Phone size={18} strokeWidth={1.5} />
                            </span>
                            <span>+91-9971344401</span>
                        </a>
                    </div>
                </motion.div>

                {/* Footer */}
                <footer className="pt-20 flex flex-col md:flex-row justify-between items-center text-xs text-[var(--muted)] font-sans tracking-widest border-t border-gray-100 mt-10">
                    <span>&copy; {new Date().getFullYear()} Lalan Photography.</span>
                    <span className="mt-2 md:mt-0">All Rights Reserved.</span>
                </footer>
            </div>
        </section>
    );
}
