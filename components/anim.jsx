"use client";

// Animationer byggda med GSAP: SplitText, ScrollTrigger och nedräknare.
import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger, MotionPathPlugin, useGSAP);

/** Bil sedd uppifrån, pekar åt höger. Används i flera animationer. */
export function CarShape() {
  return (
    <g>
      <ellipse cx="0" cy="0" rx="34" ry="20" fill="rgba(0,0,0,.45)" />
      {/* strålkastarljus */}
      <path d="M26 -10 L90 -26 L90 26 L26 10 Z" fill="url(#ljus)" />
      <rect x="-30" y="-15" width="60" height="30" rx="9" fill="#FFC21A" />
      <rect x="-8" y="-12" width="20" height="24" rx="5" fill="#111214" />
      <rect x="14" y="-11" width="7" height="22" rx="3" fill="#2A2C31" />
      <rect x="-24" y="-11" width="7" height="22" rx="3" fill="#2A2C31" />
      <rect x="27" y="-12" width="4" height="6" rx="2" fill="#FFF7D6" />
      <rect x="27" y="6" width="4" height="6" rx="2" fill="#FFF7D6" />
      <rect x="-31" y="-12" width="3" height="6" rx="1.5" fill="#FF3B30" />
      <rect x="-31" y="6" width="3" height="6" rx="1.5" fill="#FF3B30" />
    </g>
  );
}

function LjusGradient() {
  return (
    <defs>
      <linearGradient id="ljus" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#FFF4C2" stopOpacity=".55" />
        <stop offset="1" stopColor="#FFF4C2" stopOpacity="0" />
      </linearGradient>
    </defs>
  );
}

const reducerad = "(prefers-reduced-motion: reduce)";

/**
 * Rubrik där bokstäverna glider upp en och en (Split Text).
 * as: "h1" | "h2" ... , scroll: true = startar när rubriken syns.
 */
export function SplitHeading({ as: Tag = "h2", children, className, scroll = true, delay = 0 }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${reducerad}`, () => {
        const split = SplitText.create(ref.current, { type: "words,chars", mask: "words", autoSplit: true,
          onSplit(self) {
            return gsap.from(self.chars, {
              yPercent: 110,
              opacity: 0,
              rotate: 6,
              duration: 0.7,
              ease: "power4.out",
              stagger: 0.022,
              delay,
              scrollTrigger: scroll ? { trigger: ref.current, start: "top 88%", once: true } : undefined,
            });
          },
        });
        return () => split.revert();
      });
    },
    { scope: ref }
  );
  return <Tag ref={ref} className={className}>{children}</Tag>;
}

/** Stycke där orden tonar in rad för rad. */
export function SplitLines({ as: Tag = "p", children, className, delay = 0, scroll = true }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${reducerad}`, () => {
        const split = SplitText.create(ref.current, { type: "lines", mask: "lines", autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 100,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.08,
              delay,
              scrollTrigger: scroll ? { trigger: ref.current, start: "top 90%", once: true } : undefined,
            });
          },
        });
        return () => split.revert();
      });
    },
    { scope: ref }
  );
  return <Tag ref={ref} className={className}>{children}</Tag>;
}

/** Barn-element med klassen "reveal" glider upp när de syns. */
export function Reveal({ children, className, as: Tag = "div", stagger = 0.12, style }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${reducerad}`, () => {
        const items = ref.current.querySelectorAll(":scope > *");
        gsap.from(items, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: ref }
  );
  return <Tag ref={ref} className={className} style={style}>{children}</Tag>;
}

/** Siffra som räknar upp från 0 när den syns. */
export function CountUp({ to, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  useGSAP(() => {
    const el = ref.current;
    const fmt = (v) => v.toLocaleString("sv-SE", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
    const mm = gsap.matchMedia();
    mm.add(reducerad, () => { el.textContent = fmt(to); });
    mm.add(`not ${reducerad}`, () => {
      const obj = { v: 0 };
      gsap.to(obj, {
        v: to,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 95%", once: true },
        onUpdate: () => { el.textContent = fmt(obj.v); },
      });
    });
  });
  return <span ref={ref}>{to.toLocaleString("sv-SE", { minimumFractionDigits: decimals }) + suffix}</span>;
}

/** Vägen i hero: vägmarkeringen ritas fram och en bil kör längs vägen. */
export function RoadLine() {
  const ref = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const path = ref.current.querySelector(".vag-linje");
      const mask = ref.current.querySelector(".vag-mask");
      const bil = ref.current.querySelector(".hero-bil");
      mm.add(`not ${reducerad}`, () => {
        const len = mask.getTotalLength();
        gsap.set(mask, { strokeDasharray: len, strokeDashoffset: len });
        const tl = gsap.timeline({ delay: 0.3 });
        tl.to(mask, { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut" }, 0)
          .from(bil, { opacity: 0, duration: 0.3 }, 0)
          .to(bil, {
            duration: 2.4,
            ease: "power2.inOut",
            motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true },
          }, 0)
          .to(bil, {
            duration: 7,
            ease: "none",
            repeat: -1,
            motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true, start: 0, end: 1 },
          });
        gsap.to(ref.current, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      mm.add(reducerad, () => {
        gsap.set(bil, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true, end: 0.45 } });
      });
    },
    { scope: ref }
  );
  const d = "M520 700 C 420 560, 180 560, 260 400 S 520 220, 360 0";
  return (
    <svg ref={ref} className="hero-vag" viewBox="0 0 600 700" aria-hidden="true">
      <LjusGradient />
      <path d={d} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="120" strokeLinecap="round" />
      <mask id="rita-vag" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="700">
        <path className="vag-mask" d={d} fill="none" stroke="#fff" strokeWidth="14" />
      </mask>
      <path className="vag-linje" d={d} fill="none" stroke="#FFC21A" strokeWidth="5" strokeLinecap="round" strokeDasharray="18 16" mask="url(#rita-vag)" />
      <g className="hero-bil"><g transform="scale(.9)"><CarShape /></g></g>
    </svg>
  );
}

/**
 * Vägen till körkortet: en bil kör från vänster till höger när man scrollar,
 * och varje steg tänds när bilen passerar.
 */
export function RoadScroll({ steg }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${reducerad}`, () => {
        const bil = ref.current.querySelector(".scroll-bil");
        const punkter = gsap.utils.toArray(ref.current.querySelectorAll(".vag-steg"));
        const tl = gsap.timeline({
          // Kopplad till själva vägen så att bilen hinner fram till sista steget
          // medan vägen fortfarande syns mitt på skärmen (även på mobil).
          scrollTrigger: { trigger: ref.current.querySelector(".vag-bana"), start: "top 90%", end: "center 50%", scrub: 0.6 },
        });
        tl.fromTo(bil, { left: "0%", xPercent: 0, yPercent: -50 }, { left: "100%", xPercent: -100, yPercent: -50, ease: "none", duration: 1 }, 0);
        tl.fromTo(ref.current.querySelector(".vag-fylld"), { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0);
        punkter.forEach((p, i) => {
          const t = punkter.length === 1 ? 1 : i / (punkter.length - 1);
          const at = Math.max(0, Math.min(0.96, t - 0.02));
          tl.fromTo(p, { opacity: 0.35 }, { opacity: 1, duration: 0.04 }, at);
          tl.fromTo(p.querySelector(".vag-prick"), { backgroundColor: "#2A2C31", scale: 1 }, { backgroundColor: "#FFC21A", scale: 1.35, duration: 0.04 }, at);
        });
      });
      mm.add(reducerad, () => {
        ref.current.querySelectorAll(".vag-steg").forEach((p) => p.classList.add("aktiv"));
      });
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className="vagscroll">
      <div className="vag-bana">
        <div className="vag-fylld" />
        <div className="scroll-bil">
          <svg viewBox="-40 -30 140 60" width="120" height="52" aria-hidden="true">
            <LjusGradient />
            <CarShape />
          </svg>
        </div>
      </div>
      <ol className="vag-stegrad">
        {steg.map((s) => (
          <li key={s} className="vag-steg"><span className="vag-prick" />{s}</li>
        ))}
      </ol>
    </div>
  );
}

/** Magnetisk knapp som följer muspekaren lite grann. */
export function Magnet({ children }) {
  const ref = useRef(null);
  const { contextSafe } = useGSAP({ scope: ref });
  const move = contextSafe((e) => {
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: "power3.out" });
  });
  const leave = contextSafe(() => gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.4)" }));
  return (
    <span ref={ref} className="magnet" onMouseMove={move} onMouseLeave={leave}>
      {children}
    </span>
  );
}
