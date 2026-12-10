"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { meny, kontakt, SHOP_LANK, BAS } from "@/data/content";

export default function Header() {
  const [oppen, setOppen] = useState(false);
  const [scrollad, setScrollad] = useState(false);
  const path = usePathname();

  useEffect(() => setOppen(false), [path]);
  useEffect(() => {
    const onScroll = () => setScrollad(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="topprad">
        <div className="container">
          <span>📍 {kontakt.adress}, Örebro</span>
          <span>
            <a href={`tel:${kontakt.telefonLank}`}>📞 {kontakt.telefon}</a> &nbsp;·&nbsp;{" "}
            <a href={`mailto:${kontakt.epost}`}>✉️ {kontakt.epost}</a>
          </span>
        </div>
      </div>
      <header className={`sidhuvud${scrollad ? " sidhuvud--scrollad" : ""}`}>
        <div className="container">
          <Link className="logga" href="/">
            <img src={`${BAS}/logo-vit.svg`} alt="Intensiva Trafikskolan" />
          </Link>
          <button className="meny-knapp" aria-label="Meny" aria-expanded={oppen} onClick={() => setOppen(!oppen)}>
            {oppen ? "✕" : "☰"}
          </button>
          <nav className={`meny${oppen ? " oppen" : ""}`}>
            {meny.map((m) => (
              <Link key={m.href} href={m.href} aria-current={path === m.href ? "page" : undefined}>
                {m.text}
              </Link>
            ))}
            <a className="knapp knapp--gul" href={SHOP_LANK.lektioner}>Köp Lektioner</a>
          </nav>
        </div>
      </header>
    </>
  );
}
