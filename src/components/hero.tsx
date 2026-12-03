import { Github } from "./brand-icons";
import { Code2 } from "lucide-react";
import { editorial } from "@/data/editorial";
import { AtmosphericScene } from "./atmospheric-scene";

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow hero-eyebrow"><span className="tiny-cross">+</span>{editorial.hero.eyebrow}</p>
      <h1 id="hero-title"><span>{editorial.hero.lineOne}</span><span>{editorial.hero.lineTwo}</span></h1>
      <p className="hero-intro">{editorial.hero.introduction}</p>
      <div className="hero-actions"><a href="#work" className="primary-link">{editorial.hero.primaryAction}<Code2 size={18} /></a><a href="https://github.com/khushalx" target="_blank" rel="noopener noreferrer" className="secondary-link"><Github size={18} />GitHub</a></div>
    </div>
    <div className="hero-object"><div className="object-orbit" aria-hidden="true" /><AtmosphericScene mode="silk" className="hero-lightform" /><span className="object-caption" aria-hidden="true">CONNECTED BY CURIOSITY.</span></div>
    <div className="hero-bottom"><p>Based in India. Building for the internet.</p><a href="#open-source">Made to be shared <span aria-hidden="true">+</span></a></div>
  </section>;
}
