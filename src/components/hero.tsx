import { Github } from "./brand-icons";
import { Code2 } from "lucide-react";
import { editorial } from "@/data/editorial";
import { SilverAccent } from "./silver-accent";

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-halo" aria-hidden="true" />
    <SilverAccent className="hero-silver" />
    <div className="hero-copy">
      <p className="eyebrow hero-eyebrow"><span className="tiny-cross">✦</span>{editorial.hero.eyebrow}</p>
      <h1 id="hero-title" className="hero-name"><span>Khushal</span><span>Dangar<span className="name-period">.</span></span></h1>
      <div className="hero-introduction"><p className="hero-intro">{editorial.hero.introduction}</p><div className="hero-actions"><a href="#work" className="primary-link">Explore my work<Code2 size={18} /></a><a href="https://github.com/khushalx" target="_blank" rel="noopener noreferrer" className="secondary-link"><Github size={18} />GitHub</a></div></div>
    </div>
    <div className="hero-bottom"><p>Based in India. Building for the internet.</p><a href="#open-source">Curiosity without limits <span aria-hidden="true">✦</span></a></div>
  </section>;
}
