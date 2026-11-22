import { LandingEffects } from "@/components/landing-view";
import { landingHtml } from "@/components/landing-html";
import "./landing.css";

export default function HomePage() {
  return (
    <main id="content">
      <div className="fl-land" dangerouslySetInnerHTML={{ __html: landingHtml }} />
      <LandingEffects />
    </main>
  );
}
