import JuridikSida from "@/components/JuridikSida";
import { integritetspolicy } from "@/data/juridik";

export const metadata = { title: "Integritetspolicy" };

export default function Integritetspolicy() {
  return <JuridikSida text={integritetspolicy} />;
}
