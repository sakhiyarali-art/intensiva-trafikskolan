import JuridikSida from "@/components/JuridikSida";
import { kopvillkor } from "@/data/juridik";

export const metadata = { title: "Köpvillkor" };

export default function Kopvillkor() {
  return <JuridikSida text={kopvillkor} />;
}
