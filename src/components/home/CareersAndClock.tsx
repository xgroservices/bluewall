"use client";
import { translate, localHref } from "@/data/ayLocale";


import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const cities = [
  {
    "name": "Cairo, Egypt",
    "zone": "Africa/Cairo"
  },
  {
    "name": "Riyadh, Saudi Arabia",
    "zone": "Asia/Riyadh"
  },
  {
    "name": "Dubai, UAE",
    "zone": "Asia/Dubai"
  },
  {
    "name": "Doha, Qatar",
    "zone": "Asia/Qatar"
  },
  {
    "name": "Kuwait City, Kuwait",
    "zone": "Asia/Kuwait"
  },
  {
    "name": "Muscat, Oman",
    "zone": "Asia/Muscat"
  },
  {
    "name": "Casablanca, Morocco",
    "zone": "Africa/Casablanca"
  },
  {
    "name": "Paris, France",
    "zone": "Europe/Paris"
  },
  {
    "name": "Istanbul, Turkey",
    "zone": "Europe/Istanbul"
  },
  {
    "name": "Shanghai, China",
    "zone": "Asia/Shanghai"
  }
];

function WorldClock({ar=false}:{ar?:boolean}) {
 const t=(value:string)=>translate(ar,value);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  function formatTime(zone: string) {
    if (!now) return "--:--";

    return new Intl.DateTimeFormat(ar?"ar-EG":"en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(now);
  }

  return (
    <section
      className="ay-world-clock"
      aria-label={t("Target market local times")}
      tabIndex={0}
    >
      <div className="ay-clock-heading">{t("Target markets — local time")}</div>

      <div className="ay-clock-viewport">
        <div className="ay-clock-track">

          {[0, 1].map((group) => (
            <div
              key={group}
              className="ay-clock-group"
              aria-hidden={group === 1}
            >
              {cities.map((city) => (
                <div
                  className="ay-clock-item"
                  key={city.name}
                >
                  <span>{t(city.name)}</span>

                  <time dateTime={now?.toISOString()}>
                    {formatTime(city.zone)}
                  </time>
                </div>
              ))}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default function CareersAndClock({ar=false}:{ar?:boolean} = {}) {
 const t=(value:string)=>translate(ar,value);
  return (
    <div className="ay-prefooter">

      <section
        id="careers"
        className="ay-careers"
        aria-labelledby="ay-careers-title"
      >

        <div className="ay-careers-banner">

          <div className="ay-careers-inner">

            <h2 id="ay-careers-title">{t("Build your future.")}<br/>{t("Shape what's next.")}</h2>

            <div className="ay-careers-copy">

              <p>{t("Explore professional opportunities across marine, industrial, engineering and international business solutions.")}</p>

              <Link href={localHref(ar,"/#contact")}>{t("Connect with AYDINIX")}<ArrowUpRight size={18} strokeWidth={1.5}/>
              </Link>

            </div>

          </div>

        </div>

        <figure className="ay-careers-image">

          <Image
            src="/images/careers/team-placeholder.jpg"
            alt={t("Illustrative stock photograph of business professionals in an office")}
            width={1920}
            height={1080}
            unoptimized
            loading="lazy"
          />

          <figcaption>{t("Illustrative image")}</figcaption>

        </figure>

      </section>

      <WorldClock ar={ar}/>

    </div>
  );
}