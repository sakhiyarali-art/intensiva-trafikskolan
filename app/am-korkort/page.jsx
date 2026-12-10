import { PageHero, Steg, SectionHead, CTA } from "@/components/Block";
import { Reveal } from "@/components/anim";
import { SHOP_LANK } from "@/data/content";

export const metadata = { title: "AM-körkort i Örebro" };

const steg = [
  { titel: "Körkortstillstånd", text: "Ansök hos Transportstyrelsen innan du bokar kursen. Handläggningen tar 2–5 veckor. Du behöver ett synintyg från optiker som inte är äldre än två månader. Tillståndet gäller i fem år." },
  { titel: "Gå kursen hos oss", text: "Boka via e-post eller telefon. Kursen innehåller trafik, mopedkörning och teori, med studiematerial och digitala tester. Teorilektion varje onsdag kl. 16:00." },
  { titel: "Kunskapsprov", text: "När du har fyllt 15 och gått kursen bokar en vårdnadshavare provet hos Trafikverket. När du klarat provet får du köra direkt, och körkortet skickas hem till dig." },
];

const fragor = [
  ["När kan jag börja kursen?", "Du kan börja vid 14 år och 9 månader. Vi rekommenderar att du börjar 6–8 veckor innan du fyller 15, eftersom kunskapsprovet kan göras först när du fyllt 15."],
  ["Behöver jag körkort för en 30-moped?", "Ja, om du inte fyllde 15 år före 1 oktober 2009."],
  ["Vad får jag köra med AM-körkort?", "EU-moped (klass I), lätta fyrhjulingar och mopedbilar upp till 45 km/h, samt A-traktor och EPA-traktor."],
  ["Klass 1 eller klass 2?", "Klass 1 (45 km/h, med registreringsskylt) passar bra på landet. Klass 2 (30 km/h, utan skylt) passar bra i staden."],
];

export default function AMKorkort() {
  return (
    <>
      <PageHero etikett="AM-körkort" titel="AM-körkort – moped & traktor" text="Allt du behöver för ditt AM-körkort i ett paket för 9 500 kr." />
      <section className="sektion">
        <div className="container grid grid-2 grid--topp grid--luft">
          <div>
            <h2>Så går det till</h2>
            <Steg steg={steg} />
          </div>
          <Reveal>
            <div className="kort paket paket--popular">
              <span className="badge">Komplett paket</span>
              <h3>AM-körkort</h3>
              <div className="pris">9 500 <small>kr</small></div>
              <ul className="lista">
                <li>Teori och studiematerial</li>
                <li>Digitala tester</li>
                <li>Trafik- och mopedkörning</li>
                <li>Teorilektion onsdagar 16:00</li>
              </ul>
              <a className="knapp knapp--gul" href={SHOP_LANK.am}>Köp AM-paket</a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="sektion sektion--ljus">
        <div className="container container--smal">
          <SectionHead titel="Vanliga frågor" />
          <Reveal stagger={0.08}>
            {fragor.map(([f, s]) => (
              <details key={f}><summary>{f}</summary><p>{s}</p></details>
            ))}
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
