import Link from "next/link";
import { services } from "@/data/services";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h2>AYDINIX</h2>
          <p>Integrated Solutions</p>
          <p>Connecting marine, industrial and engineering capabilities with global business opportunities.</p>
        </div>
        <div>
          <h3>Company</h3>
          <Link href="/#about">About us</Link>
          <Link href="/#industries">Industries</Link>
          <Link href="/#global">Global solutions</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <div>
          <h3>Our Services</h3>
          {services.map((service, i) => (
            <Link key={service} href={`/#service-${i}`}>{service}</Link>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>2026 AYDINIX Integrated Solutions</span>
        <span>Marine. Industrial. Engineering. Global Trade.</span>
      </div>
    </footer>
  );
}