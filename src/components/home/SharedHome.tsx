import { translate } from "@/data/ayLocale";
import AYFaq from "@/components/ui/AYFaq";
import CareersAndClock from "@/components/home/CareersAndClock";
import GlobalNetwork from "@/components/home/GlobalNetwork";
import CorporateSections from "@/components/home/CorporateSections";


import HeroBrandReveal from "@/components/ui/HeroBrandReveal";



export default function Home({ar=false}:{ar?:boolean} = {}) {
 const t=(value:string)=>translate(ar,value);
  return (
    <main lang={ar?"ar":"en"} dir={ar?"rtl":"ltr"}>
      <section className="hero">
        <video className="hero-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true"><source src="/videos/ocean.mp4" type="video/mp4"/></video><div className="hero-video-overlay" aria-hidden="true"/>
        <div className="container hero-content">
          <HeroBrandReveal />
        </div>

      </section>

      <CorporateSections ar={ar} />

      <GlobalNetwork ar={ar} />
      <section id="contact" className="section grey">
        <div className="container split">
          <div>
            <span className="eyebrow">{t("Contact AYDINIX")}</span>
            <h2>{t("Let's move forward together.")}</h2>
          </div>
          <div>
            <p className="editorial">{t("Explore how AYDINIX can support your next project, procurement requirement or industrial operation.")}</p>
            <p>{t("Official contact information will be available here soon.")}</p>
          </div>
        </div>
      </section>
    <AYFaq path="/" ar={ar} /> <CareersAndClock ar={ar} />
    </main>
  );
}
