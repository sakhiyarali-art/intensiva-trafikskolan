import Link from "next/link";
import { PageHero, Steg, CTA } from "@/components/Block";
import { Reveal } from "@/components/anim";
import { SHOP_LANK } from "@/data/content";

export const metadata = { title: "B-körkort i Örebro" };

const steg = [
  { titel: "Ansök om körkortstillstånd", text: "Ansök hos Transportstyrelsen. Du behöver ett godkänt synintyg från en optiker." },
  { titel: "Ta körlektioner", text: "Våra lärare lär dig att köra säkert. Lektionerna är 70 minuter och finns för manuell och automat." },
  { titel: "Riskettan & Risktvåan", text: "Båda delarna av riskutbildningen måste vara klara och giltiga innan proven." },
  { titel: "Kunskapsprov & körprov", text: "Du bokar proven hos Trafikverket. Vi lånar ut bil till körprovet och värmer upp med dig innan." },
];

export default function BKorkort() {
  return (
    <>
      <PageHero etikett="B-körkort" titel="Vägen till ditt B-körkort" text="Så går det till, steg för steg. Vi hjälper dig genom hela processen." />
      <section className="sektion">
        <div className="container grid grid-2 grid--topp grid--luft">
          <Steg steg={steg} />
          <Reveal>
            <div className="kort sticky-kort">
              <div className="ikon">🚗</div>
              <h3>Kom igång idag</h3>
              <p>En körlektion på 70 minuter kostar <strong>890 kr</strong>. Med ett körpaket sparar du pengar och får riskutbildningen inkluderad.</p>
              <div className="knapp-rad">
                <a className="knapp knapp--gul" href={SHOP_LANK.lektioner}>Köp Lektioner</a>
                <Link className="knapp knapp--vit" href="/priser">Se körpaket</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
