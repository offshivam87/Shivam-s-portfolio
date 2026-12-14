import { Hero } from "@/components/v3/Hero";
import { LogoStrip } from "@/components/v3/Strip";
import { TwoEditors } from "@/components/v3/TwoEditors";
import { EditReel } from "@/components/v3/EditReel";
import { Sites } from "@/components/v3/Sites";
import { Career, Contact, Footer, Nav, Origin, Process, Projects, Stack, Testimonials } from "@/components/v3/Rest";
import { V3Motion } from "@/components/v3/Motion";
import { no, showTestimonials } from "@/components/v3/sections";
import { personJsonLd } from "@/lib/content";

/**
 * v3: "Editor + Developer". The design lives in the Claude canvas "Shivam Mishra portfolio design".
 * The earlier dark, reel-by-reel version is kept as components/reels/ReelsPage.tsx.
 */
export default function Home() {
  return (
    <div className="v-root">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c") }}
      />
      <a href="#what" className="v-btn v-skip">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <TwoEditors />
        <EditReel label={no("reel")} />
        <Sites label={no("sites")} />
        <Projects />
        <Stack />
        <Origin />
        <Process />
        <Career />
        {showTestimonials ? <Testimonials /> : null}
        <Contact />
      </main>
      <Footer />
      <V3Motion />
    </div>
  );
}
