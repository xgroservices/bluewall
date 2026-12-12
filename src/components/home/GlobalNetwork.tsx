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

const hubs = [
  { name: "United States", left: "18%", top: "42%" },
  { name: "United Kingdom", left: "46.5%", top: "31%" },
  { name: "Netherlands", left: "48.2%", top: "32.5%" },
  { name: "Germany", left: "50.2%", top: "33%" },
  { name: "United Arab Emirates", left: "60.5%", top: "46%" },
  { name: "Saudi Arabia", left: "57.8%", top: "45.5%" },
  { name: "India", left: "66.3%", top: "48.5%" },
  { name: "Singapore", left: "72.8%", top: "56.5%" },
  { name: "China", left: "75.8%", top: "42.5%" },
  { name: "Australia", left: "84.2%", top: "72.5%" }
];

export default function GlobalNetwork() {
  return (
    <div className="gn-wrapper">

      <section id="global" className="gn-section">
        <div className="gn-container gn-layout">

          <div className="gn-map">
            <Image
              src="/images/global-trade/world-map.svg"
              alt="World map representing international sourcing"
              width={1200}
              height={700}
              unoptimized
              className="gn-world"
            />

            <div className="gn-markers" aria-label="Representative global trade hubs">
              {hubs.map((hub) => (
                <button
                  key={hub.name}
                  type="button"
                  className="gn-marker"
                  style={{ left: hub.left, top: hub.top }}
                  aria-label={hub.name}
                  title={hub.name}
                >
                  <span className="gn-marker-dot" />
                  <span className="gn-marker-label">{hub.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="gn-panel">
            <div>
              <h2>Globally connected.<br />Industry focused.</h2>

              <p>
                Connecting marine, industrial and engineering
                requirements with international procurement,
                sourcing and distribution solutions.
              </p>

              <div className="gn-panel-divider" />

              <div className="gn-tags">
                <span>Marine</span>
                <span>Industrial</span>
                <span>Engineering</span>
                <span>Global Trade</span>
              </div>
            </div>

            <a href="#contact" className="gn-contact">
              Connect with AYDINIX
              <ArrowUpRight size={19} />
            </a>
          </div>

        </div>
      </section>

      <section id="insights" className="gn-insights">
        <div className="gn-container">

          <div className="gn-insights-heading">
            <h2>Industry insights</h2>
            <a href="#services">
              Explore our expertise <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="gn-insights-grid">
            {insights.map((item) => (
              <article className="gn-card" key={item.title}>
                <a href={item.target} className="gn-image-wrap">
                  <Image
                    src={item.image}
                    alt={item.category}
                    width={900}
                    height={600}
                    unoptimized
                    loading="lazy"
                    className="gn-image"
                  />
                </a>

                <div className="gn-card-body">
                  <span className="gn-category">{item.category}</span>

                  <h3>
                    <a href={item.target}>{item.title}</a>
                  </h3>

                  <p>{item.description}</p>

                  <a href={item.target} className="gn-read">
                    Explore capability <ArrowUpRight size={16} />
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