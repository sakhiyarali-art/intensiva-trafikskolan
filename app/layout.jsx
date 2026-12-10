import { Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-poppins" });

export const metadata = {
  title: { default: "Intensiva Trafikskolan – Körkort i Örebro", template: "%s – Intensiva Trafikskolan" },
  description:
    "Ta ditt körkort snabbt och smidigt hos Intensiva Trafikskolan i Örebro. Körlektioner, körpaket, riskutbildning och AM-körkort till låga priser.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="sv" className={poppins.variable} data-scroll-behavior="smooth">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
