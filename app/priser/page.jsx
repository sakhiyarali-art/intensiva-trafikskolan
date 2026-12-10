import { PageHero, SectionHead, Korpaket, PrisTabell, CTA } from "@/components/Block";
import { Reveal } from "@/components/anim";
import { SHOP_LANK, lektioner, ovrigt } from "@/data/content";

export const metadata = { title: "Priser & körpaket" };

export default function Priser() {
  return (
    <>
      <PageHero etikett="Priser" titel="Priser & körpaket" text="Tydliga priser utan överraskningar. Allt köps enkelt i vår e-handel." />

      <section className="sektion sektion--ljus">
        <div className="container">
          <SectionHead titel="Körpaket" />
          <Korpaket />
        </div>
      </section>

      <section className="sektion">
        <Reveal className="container grid grid-2 grid--topp">
          <div>
            <h2>Körlektioner</h2>
            <p className="ingress">Gäller både manuell och automat. En lektion är 70 minuter.</p>
            <PrisTabell rubrik="Antal lektioner" rader={lektioner} />
            <a className="knapp knapp--gul mt" href={SHOP_LANK.lektioner}>Köp körlektioner</a>
          </div>
          <div>
            <h2>Kurser &amp; avgifter</h2>
            <p className="ingress">Riskutbildning krävs för B-körkort.</p>
            <PrisTabell rubrik="Tjänst" rader={ovrigt} />
            <p className="not">Avgifter för kunskapsprov och körprov betalas direkt till Trafikverket.</p>
          </div>
        </Reveal>
      </section>

      <CTA />
    </>
  );
}
