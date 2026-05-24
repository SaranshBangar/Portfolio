import TopNav from "@/components/editorial/top-nav";
import Hero from "@/components/editorial/hero";
import Work from "@/components/editorial/work";
import ExperienceSection from "@/components/editorial/experience";
import Words from "@/components/editorial/words";
import Skills from "@/components/editorial/skills";
import Contact from "@/components/editorial/contact";
import Footer from "@/components/editorial/footer";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--fg)" }}>
      <TopNav />
      <Hero />
      <Work />
      <ExperienceSection />
      <Words />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
