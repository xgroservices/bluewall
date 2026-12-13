import { translate } from "@/data/ayLocale";
import { MarketMap } from "@/components/home/CompanyLocations";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const insights = [
  {
    category: "Marine & Maritime",
    title: "Supporting modern maritime requirements",
    image: "/images/insights/marine.jpg",
    description: "Marine equipment, ship supplies and integrated technical solutions.",
    target: "#service-0"
  },
  {
    category: "Industrial Solutions",
    title: "Connecting industrial and manufacturing capabilities",
    image: "/images/insights/industrial.jpg",
    description: "Industrial support and manufacturing supply requirements.",
    target: "#service-1"
  },
  {
    category: "Industrial Materials",
    title: "Sourcing materials for demanding industries",
    image: "/images/insights/materials.jpg",
    description: "Procurement and supply across industrial applications.",
    target: "#service-7"
  },
  {
    category: "Global Trade",
    title: "Connecting businesses with international markets",
    image: "/images/insights/trade.jpg",
    description: "International procurement, trading and distribution.",
    target: "#service-9"
  }
];

export default function GlobalNetwork({ar=false}:{ar?:boolean} = {}) {
 const t=(value:string)=>translate(ar,value);
  return (
    <div className="gn-wrapper">

      <section id="global" className="gn-section">
        <div className="gn-container gn-layout">

          <div className="gn-map"><MarketMap ar={ar} /></div>

          <div className="gn-panel">
            <div>
              <h2>{t("Globally connected.")}<br />{t("Industry focused.")}</h2>

              <p>{t("Egypt is our primary market. We connect marine, industrial and engineering requirements with international procurement, sourcing and distribution solutions.")}</p>

              <div className="gn-panel-divider" />

              <div className="gn-tags">
                <span>{t("Marine")}</span>
                <span>{t("Industrial")}</span>
                <span>{t("Engineering")}</span>
                <span>{t("Global Trade")}</span>
              </div>
            </div>

            <a href="#contact" className="gn-contact">{t("Connect with AYDINIX")}<ArrowUpRight size={19} />
            </a>
          </div>

        </div>
      </section>

      <section id="insights" className="gn-insights">
        <div className="gn-container">

          <div className="gn-insights-heading">
            <h2>{t("Industry insights")}</h2>
            <a href="#services">{t("Explore our expertise")}<ArrowUpRight size={16} />
            </a>
          </div>

          <div className="gn-insights-grid">
            {insights.map((item) => (
              <article className="gn-card" key={item.title}>
                <a href={item.target} className="gn-image-wrap">
                  <Image
                    src={item.image}
                    alt={t(item.category)}
                    width={900}
                    height={600}
                    unoptimized
                    loading="lazy"
                    className="gn-image"
                  />
                </a>

                <div className="gn-card-body">
                  <span className="gn-category">{t(item.category)}</span>

                  <h3>
                    <a href={item.target}>{t(item.title)}</a>
                  </h3>

                  <p>{t(item.description)}</p>

                  <a href={item.target} className="gn-read">{t("Explore capability")}<ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}