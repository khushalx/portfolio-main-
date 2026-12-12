import { ArrowDown, ArrowUpRight } from "lucide-react";
import { editorial } from "@/data/editorial";
import { contact, socials } from "@/data/socials";
import { AtmosphericScene } from "./atmospheric-scene";
import { Magnetic } from "./motion";

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <AtmosphericScene mode="silk" className="hero-lightform" />
    <div className="hero-copy">
      <p className="hero-eyebrow">
        <svg width="20" height="20" viewBox="-10 -10 20 20" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => <path key={i} d="M-1.1 0 -1.1 -10 1.1 -10 1.1 0Z" transform={`rotate(${45*i})`} fill="currentColor" />)}
        </svg>
        {editorial.hero.eyebrow}
      </p>
      <h1 id="hero-title"><span>{editorial.hero.lineOne}</span><span>{editorial.hero.lineTwo}</span></h1>
      <p className="hero-intro">{editorial.hero.introduction}</p>
      <div className="hero-actions">
        <Magnetic><a href="#work" className="primary-link">{editorial.hero.primaryAction}<ArrowDown size={19} /></a></Magnetic>
        <Magnetic><a href="#about" className="secondary-link">{editorial.hero.secondaryAction}<ArrowUpRight size={19} /></a></Magnetic>
      </div>
    </div>
    <div className="hero-base">
      <div className="hero-socials">
        {[...socials, {label: "X", url: contact.x}].map(({label, url}) =>
          <a href={url} target="_blank" rel="noopener noreferrer" key={label}>{label}<ArrowUpRight size={14} /></a>)}
      </div>
      <a className="hero-scroll" href="#work" aria-label="Scroll to work">
        <span>Scroll down</span><ArrowDown size={20} />
      </a>
    </div>
  </section>;
}
