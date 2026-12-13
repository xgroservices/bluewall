"use client";
import { translate, localHref } from "@/data/ayLocale";

import { usePathname } from "next/navigation";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, Search, Plus, Minus } from "lucide-react";
import { services } from "@/data/services";

const aySearchPaths = ["/solutions/marine-maritime-solutions","/solutions/industrial-solutions-manufacturing","/solutions/engineering-inspection-quality-control","/solutions/marine-industrial-inspection","/solutions/engineering-technical-services","/solutions/global-procurement-sourcing","/solutions/marine-equipment-ship-supplies","/solutions/industrial-materials","/solutions/project-management","/solutions/international-trading-distribution"];
const navigation = [
  {
    name: "Sectors",
    href: "/industries",
    items: [
      { name: "Marine & Maritime", href: "/sectors/marine-maritime" },
      { name: "Shipping", href: "/sectors/shipping" },
      { name: "Industrial Manufacturing", href: "/sectors/industrial-manufacturing" },
      { name: "Engineering", href: "/sectors/engineering" }
    ]
  },
  {
    name: "Services",
    href: "/our-capabilities",
    items: [
      { name: services[0], href: "/solutions/marine-maritime-solutions" },
      { name: services[1], href: "/solutions/industrial-solutions-manufacturing" },
      { name: services[2], href: "/solutions/engineering-inspection-quality-control" },
      { name: services[3], href: "/solutions/marine-industrial-inspection" },
      { name: services[4], href: "/solutions/engineering-technical-services" },
      { name: services[8], href: "/solutions/project-management" }
    ]
  },
  {
    name: "Products",
    href: "/solutions/marine-equipment-ship-supplies",
    items: [
      { name: "Marine Equipment & Ship Supplies", href: "/solutions/marine-equipment-ship-supplies" },
      { name: "Industrial Materials", href: "/solutions/industrial-materials" }
    ]
  },
  {
    name: "Global Trade",
    href: "/global-trade-hubs",
    items: [
      { name: "Global Procurement & Sourcing", href: "/solutions/global-procurement-sourcing" },
      { name: "International Trading & Distribution", href: "/solutions/international-trading-distribution" },
      { name: "Global Trade Hubs", href: "/global-trade-hubs" }
    ]
  },
  {
    name: "Careers",
    href: "/careers",
    items: []
  },
  {
    name: "About",
    href: "/about",
    items: [
      { name: "About AYDINIX", href: "/about" },
      { name: "Our Capabilities", href: "/our-capabilities" },
      { name: "Industries We Serve", href: "/industries" }
    ]
  },
  {
    name: "Insights",
    href: "/insights",
    items: []
  }
];

export default function Header({ar=false}:{ar?:boolean} = {}) {
 const t=(value:string)=>translate(ar,value);
  const pathname=usePathname() || "/";
  const languageTarget=ar ? (pathname.slice(3)||"/") : localHref(true,pathname);
  const [active, setActive] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileActive, setMobileActive] = useState<number | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelClose() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function openDropdown(index: number) {
    cancelClose();
    setSearchOpen(false);
    setActive(navigation[index].items.length ? index : null);
  }

  function scheduleClose() {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setActive(null);
    }, 120);
  }

  function closeAll() {
    cancelClose();
    setActive(null);
    setMobileOpen(false);
    setMobileActive(null);
    setSearchOpen(false);
    setQuery("");
  }

  useEffect(() => {
    function handlePointer(event: PointerEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActive(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(null);
        setMobileOpen(false);
        setMobileActive(null);
        setSearchOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);

      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  const searchResults = services
    .map((name, index) => ({
      name,
      href: aySearchPaths[index]
    }))
    .filter(item =>
      (item.name+" "+t(item.name)).toLowerCase().includes(query.trim().toLowerCase())
    );

  return (
    <header className="ay-premium-header" ref={headerRef} lang={ar?"ar":"en"} dir={ar?"rtl":"ltr"}>

      <div className="ay-header-inner">

        <Link
          href={localHref(ar,"/")}
          className="ay-header-brand"
          aria-label={t("AYDINIX Home")}
          onClick={closeAll}
        >
          <svg viewBox="0 0 100 90" aria-hidden="true">
            <path
              d="M50 2 L100 88 H82 L42 20 Z"
              fill="#082e53"
            />
            <path
              d="M38 29 L49 48 Q24 43 0 88 L20 88 Q43 57 61 88 H82 Q53 35 16 65 Z"
              fill="#009eaf"
            />
          </svg>

          <span>
            <strong>AYDINIX</strong>
            <small>INTEGRATED SOLUTIONS</small>
          </span>
        </Link>

        <nav
          className="ay-desktop-navigation"
          aria-label={t("Main navigation")}
        >
          {navigation.map((item, index) => (
            <div
              key={t(item.name)}
              className={`ay-nav-item ${active === index ? "is-active" : ""}`}
              onMouseEnter={() => openDropdown(index)}
              onMouseLeave={scheduleClose}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  scheduleClose();
                }
              }}
            >

              {item.items.length > 0 ? (
                <button
                  type="button"
                  className="ay-nav-trigger"
                  aria-expanded={active === index}
                  aria-controls={`ay-dropdown-${index}`}
                  onClick={() => {
                    cancelClose();
                    setActive(active === index ? null : index);
                  }}
                >
                  {t(item.name)}
                </button>
              ) : (
                <Link
                  className="ay-nav-trigger"
                  href={localHref(ar,item.href)}
                  onClick={closeAll}
                >
                  {t(item.name)}
                </Link>
              )}

              {item.items.length > 0 && (
                <div
                  id={`ay-dropdown-${index}`}
                  className="ay-dropdown"
                  aria-hidden={active !== index}
                  inert={active !== index}
                  onMouseEnter={cancelClose}
                >
                  <div className="ay-dropdown-inner">

                    {item.items.map((sub) => (
                      <Link
                        href={localHref(ar,sub.href)}
                        key={t(sub.name)}
                        onClick={closeAll}
                      >
                        {t(sub.name)}
                      </Link>
                    ))}

                  </div>
                </div>
              )}

            </div>
          ))}
        </nav>

        <div className="ay-header-actions"><Link className="ay-language-switch" href={languageTarget} lang={ar?"en":"ar"} onClick={closeAll}>{ar?"EN":"العربية"}</Link>



          <button
            type="button"
            className="ay-header-search"
            aria-label={t(searchOpen ? "Close search" : "Search services")}
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen(!searchOpen);
              setActive(null);
              setMobileOpen(false);
            }}
          >
            {searchOpen
              ? <X size={24} strokeWidth={1.7}/>
              : <Search size={24} strokeWidth={1.7}/>}
          </button>
<Link
            href={localHref(ar,"/contact")}
            className="ay-contact-button"
            onClick={closeAll}
          >{t("Contact")}</Link>

          <button
            type="button"
            className="ay-mobile-toggle"
            aria-label={t(mobileOpen ? "Close navigation" : "Open navigation")}
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setActive(null);
              setSearchOpen(false);
            }}
          >
            {mobileOpen
              ? <X size={26} strokeWidth={1.6}/>
              : <Menu size={26} strokeWidth={1.6}/>}
          </button>

        </div>
      </div>

      {searchOpen && (
        <div className="ay-search-panel">
          <div className="ay-search-inner">

            <label htmlFor="ay-search">{t("Search our capabilities")}</label>

            <input
              id="ay-search"
              type="search"
              placeholder={t("Search marine, engineering, procurement...")}
              value={query}
              onChange={event => setQuery(event.target.value)}
              autoFocus
            />

            <div className="ay-search-results">
              {searchResults.map(item => (
                <Link
                  key={t(item.name)}
                  href={localHref(ar,item.href)}
                  onClick={closeAll}
                >
                  {t(item.name)}
                </Link>
              ))}

              {searchResults.length === 0 && (
                <p>{t("No matching services found.")}</p>
              )}
            </div>

          </div>
        </div>
      )}

      {mobileOpen && (
        <nav
          className="ay-mobile-navigation"
          aria-label={t("Mobile navigation")}
        >
          {navigation.map((item, index) => (
            <div className="ay-mobile-item" key={t(item.name)}>

              {item.items.length > 0 ? (
                <button
                  type="button"
                  aria-expanded={mobileActive === index}
                  onClick={() =>
                    setMobileActive(
                      mobileActive === index ? null : index
                    )
                  }
                >
                  {t(item.name)}
                  {mobileActive === index
                    ? <Minus size={19} strokeWidth={1.4}/>
                    : <Plus size={19} strokeWidth={1.4}/>}
                </button>
              ) : (
                <Link href={localHref(ar,item.href)} onClick={closeAll}>
                  {t(item.name)}
                </Link>
              )}

              {mobileActive === index && (
                <div className="ay-mobile-submenu">
                  {item.items.map(sub => (
                    <Link
                      key={t(sub.name)}
                      href={localHref(ar,sub.href)}
                      onClick={closeAll}
                    >
                      {t(sub.name)}
                    </Link>
                  ))}
                </div>
              )}

            </div>
          ))}

          <Link
            href={localHref(ar,"/contact")}
            className="ay-mobile-contact"
            onClick={closeAll}
          >{t("Contact AYDINIX")}</Link>
        </nav>
      )}

    </header>
  );
}