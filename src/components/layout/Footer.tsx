import { translate, localHref } from "@/data/ayLocale";
import Link from "next/link";
import { services } from "@/data/services";

export default function Footer({ar=false}:{ar?:boolean} = {}) {
 const t=(value:string)=>translate(ar,value);
  return (
    <footer className="site-footer" lang={ar?"ar":"en"} dir={ar?"rtl":"ltr"}>
      <div className="container footer-grid">
        <div>
          <h2>AYDINIX</h2>
          <p>{t("Integrated Solutions")}</p>
          <p>{t("Connecting marine, industrial and engineering capabilities with global business opportunities.")}</p>
        </div>
        <div>
          <h3>{t("Company")}</h3>
          <Link href={localHref(ar,"/#about")}>{t("About us")}</Link>
          <Link href={localHref(ar,"/#industries")}>{t("Industries")}</Link>
          <Link href={localHref(ar,"/#global")}>{t("Global solutions")}</Link>
          <Link href={localHref(ar,"/#contact")}>{t("Contact")}</Link>
        </div>
        <div>
          <h3>{t("Our Services")}</h3>
          {services.map((service, i) => (
            <Link key={service} href={localHref(ar,`/#service-${i}`)}>{t(service)}</Link>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>{t("2026 AYDINIX Integrated Solutions")}</span>
        <span>{t("Marine. Industrial. Engineering. Global Trade.")}</span>
      </div>
    </footer>
  );
}