import { Hero } from "@/components/site/Hero";
import { Projects } from "@/components/site/Projects";
import { Band } from "@/components/site/Band";
import { Contact } from "@/components/site/Contact";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Projects />
      <Band />
      <Contact />
    </main>
  );
}
