import BrisbaneArticle from "../../components/article/BrisbaneArticle";
import { brisbaneMetadata } from "@/lib/articles/brisbane-2032";

export const metadata = brisbaneMetadata();

export default function Page() {
  return <BrisbaneArticle />;
}
