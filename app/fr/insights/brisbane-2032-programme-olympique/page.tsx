import BrisbaneArticle from "../../../components/article/BrisbaneArticle";
import { brisbaneMetadata } from "@/lib/articles/brisbane-2032";

export const metadata = brisbaneMetadata("fr");

export default function Page() {
  return <BrisbaneArticle locale="fr" />;
}
