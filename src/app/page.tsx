import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CaseStudies } from "@/components/CaseStudies";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="mx-auto w-full max-w-[1200px] border-t border-border" />
        <CaseStudies />
        <div className="mx-auto w-full max-w-[1200px] border-t border-border" />
        <Skills />
        <div className="mx-auto w-full max-w-[1200px] border-t border-border" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
