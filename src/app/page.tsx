import AYFaq from "@/components/ui/AYFaq";
import CareersAndClock from "@/components/home/CareersAndClock";
import GlobalNetwork from "@/components/home/GlobalNetwork";
import CorporateSections from "@/components/home/CorporateSections";


import HeroBrandReveal from "@/components/ui/HeroBrandReveal";



export default function Home() {
  return (
    <main>
      <section className="hero">
        <video className="hero-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true"><source src="/videos/ocean.mp4" type="video/mp4"/></video><div className="hero-video-overlay" aria-hidden="true"/>
        <div className="container hero-content">
          <HeroBrandReveal />
        </div>

      </section>

      <CorporateSections />

      <GlobalNetwork />
      <section id="contact" className="section grey">
        <div className="container split">
          <div>
            <span className="eyebrow">Contact AYDINIX</span>
            <h2>Let&apos;s move forward together.</h2>
          </div>
          <div>
            <p className="editorial">Explore how AYDINIX can support your next project, procurement requirement or industrial operation.</p>
            <p>Official contact information will be available here soon.</p>
          </div>
        </div>
      </section>
    <AYFaq path="/" /> <CareersAndClock />
    </main>
  );
}