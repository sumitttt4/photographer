import Hero from "@/components/sections/Hero";
import TheWork from "@/components/sections/TheWork";
import AboutContact from "@/components/sections/AboutContact";
import Navbar from "@/components/layout/Navbar";
import { getGalleryItems } from "@/lib/gallery-loader";

export default async function Home() {
  const items = await getGalleryItems();

  return (
    <main className="bg-[var(--background)] min-h-screen text-[var(--foreground)] selection:bg-[var(--accent)] selection:text-white transition-colors duration-300">
      <Navbar />
      <Hero />
      <TheWork items={items} />
      <AboutContact />
    </main>
  );
}
