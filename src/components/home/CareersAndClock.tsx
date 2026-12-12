"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const cities = [
  { name: "Houston, USA", zone: "America/Chicago" },
  { name: "London, UK", zone: "Europe/London" },
  { name: "Rotterdam, Netherlands", zone: "Europe/Amsterdam" },
  { name: "Hamburg, Germany", zone: "Europe/Berlin" },
  { name: "Dubai, UAE", zone: "Asia/Dubai" },
  { name: "Riyadh, Saudi Arabia", zone: "Asia/Riyadh" },
  { name: "Mumbai, India", zone: "Asia/Kolkata" },
  { name: "Singapore", zone: "Asia/Singapore" },
  { name: "Shanghai, China", zone: "Asia/Shanghai" },
  { name: "Perth, Australia", zone: "Australia/Perth" }
];

function WorldClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  function formatTime(zone: string) {
    if (!now) return "--:--";

    return new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(now);
  }

  return (
    <section
      className="ay-world-clock"
      aria-label="International trade hub local times"
      tabIndex={0}
    >
      <div className="ay-clock-heading">
        Global trade hubs — local time
      </div>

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
                  <span>{city.name}</span>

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

export default function CareersAndClock() {
  return (
    <div className="ay-prefooter">

      <section
        id="careers"
        className="ay-careers"
        aria-labelledby="ay-careers-title"
      >

        <div className="ay-careers-banner">

          <div className="ay-careers-inner">

            <h2 id="ay-careers-title">
              Build your future.
              <br/>
              Shape what&apos;s next.
            </h2>

            <div className="ay-careers-copy">

              <p>
                Explore professional opportunities across
                marine, industrial, engineering and international
                business solutions.
              </p>

              <Link href="/#contact">
                Connect with AYDINIX
                <ArrowUpRight size={18} strokeWidth={1.5}/>
              </Link>

            </div>

          </div>

        </div>

        <figure className="ay-careers-image">

          <Image
            src="/images/careers/team-placeholder.jpg"
            alt="Illustrative stock photograph of business professionals in an office"
            width={1920}
            height={1080}
            unoptimized
            loading="lazy"
          />

          <figcaption>
            Illustrative image
          </figcaption>

        </figure>

      </section>

      <WorldClock/>

    </div>
  );
}