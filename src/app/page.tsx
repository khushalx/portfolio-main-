import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { OpenSource } from "@/components/open-source";
import { About } from "@/components/about";
import { Footer } from "@/components/footer";

export default function Home() {
  return <div id="top"><Navigation /><main id="main"><Hero /><OpenSource /><Work /><About /></main><Footer /></div>;
}
