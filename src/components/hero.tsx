import { Github } from "./brand-icons";
import { Code2 } from "lucide-react";
import { editorial } from "@/data/editorial";
import { ChromeArt } from "./chrome-art";
import { ChromeName } from "./chrome-name";

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-atmosphere" aria-hidden="true" />
    <ChromeArt kind="bust" eager className="hero-sculpture" />
    <div className="hero-copy">
      <p className="eyebrow hero-eyebrow"><span className="tiny-cross">✦</span>{editorial.hero.eyebrow}</p>
      <ChromeName />
      <div className="hero-introduction"><p className="hero-intro">{editorial.hero.introduction}</p><div className="hero-actions"><a href="#work" className="primary-link">Explore my work<Code2 size={18} /></a><a href="https://github.com/khushalx" target="_blank" rel="noopener noreferrer" className="secondary-link"><Github size={18} />GitHub</a></div></div>
    </div>
    <div className="hero-bottom"><p>Based in India. Building for the internet.</p><a href="#open-source">Curiosity without limits <span aria-hidden="true">✦</span></a></div>
  </section>;
}
