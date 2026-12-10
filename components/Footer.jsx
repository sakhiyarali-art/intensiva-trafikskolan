import Link from "next/link";
import { kontakt, SHOP, BAS } from "@/data/content";

export default function Footer() {
  return (
    <footer className="sidfot">
      <div className="container">
        <div className="grid sidfot-grid">
          <div>
            <img src={`${BAS}/logo-vit.svg`} alt="Intensiva Trafikskolan" className="sidfot-logga" />
            <p>Ta ditt körkort snabbt och smidigt. Kvalitet till låga priser, i samarbete med STR.</p>
          </div>
          <div>
            <h3>Utbildningar</h3>
            <ul>
              <li><Link href="/b-korkort">B-körkort</Link></li>
              <li><Link href="/am-korkort">AM-körkort</Link></li>
              <li><Link href="/kurser">Riskettan &amp; Risktvåan</Link></li>
            </ul>
          </div>
          <div>
            <h3>Information</h3>
            <ul>
              <li><Link href="/priser">Priser &amp; paket</Link></li>
              <li><Link href="/om-oss">Om oss</Link></li>
              <li><Link href="/kopvillkor">Köpvillkor</Link></li>
              <li><Link href="/integritetspolicy">Integritetspolicy</Link></li>
            </ul>
          </div>
          <div>
            <h3>Kontakt</h3>
            <ul>
              <li>{kontakt.adress}<br />{kontakt.postort}</li>
              <li><a href={`tel:${kontakt.telefonLank}`}>{kontakt.telefon}</a></li>
              <li><a href={`mailto:${kontakt.epost}`}>{kontakt.epost}</a></li>
              <li><a href={kontakt.instagram}>Instagram</a> · <a href={kontakt.facebook}>Facebook</a></li>
            </ul>
          </div>
        </div>
        <div className="sidfot-botten">
          <span>© {new Date().getFullYear()} Intensiva Trafikskolan i Örebro AB</span>
          <a href={SHOP}>Elevportal &amp; e-handel →</a>
        </div>
      </div>
    </footer>
  );
}
