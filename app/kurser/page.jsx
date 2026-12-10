import { PageHero, CTA } from "@/components/Block";
import { Reveal } from "@/components/anim";
import { SHOP_LANK, kr } from "@/data/content";

export const metadata = { title: "Kurser – Riskettan & Risktvåan" };

const kurser = [
  { ikon: "🍷", namn: "Riskettan", pris: 650, lank: SHOP_LANK.riskettan, text: "Teori om alkohol, droger, trötthet och andra riskbeteenden i trafiken, och hur de påverkar din förmåga att köra.", punkter: ["Cirka 3 timmar", "Inga förkunskaper krävs"] },
  { ikon: "❄️", namn: "Risktvåan (halkbana)", pris: 2399, lank: SHOP_LANK.risktvaan, text: "Praktisk kurs där du upplever hur situationer uppstår i trafiken, bland annat vid halt väglag och dåligt väder.", punkter: ["Cirka 4 timmar", "Du behöver god kontroll över bilen"] },
];

export default function Kurser() {
  return (
    <>
      <PageHero
        etikett="Kurser"
        titel="Kurser & riskutbildning"
        text="Riskutbildningen är obligatorisk för B-körkort. Båda delarna måste vara klara innan kunskapsprov och körprov."
      />
      <section className="sektion">
        <Reveal className="container grid grid-2">
          {kurser.map((k) => (
            <article className="kort paket" key={k.namn}>
              <div className="ikon">{k.ikon}</div>
              <h3>{k.namn}</h3>
              <div className="pris">{kr(k.pris)}</div>
              <p>{k.text}</p>
              <ul className="lista">{k.punkter.map((p) => <li key={p}>{p}</li>)}</ul>
              <a className="knapp knapp--vit" href={k.lank}>Köp {k.namn.split(" ")[0]}</a>
            </article>
          ))}
        </Reveal>
      </section>
      <CTA />
    </>
  );
}
