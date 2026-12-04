import { Github } from "./brand-icons";
import { GitMerge, GitPullRequest } from "lucide-react";
import { contributions } from "@/data/contributions";
import { Reveal } from "./motion";
import { ChromeArt } from "./chrome-art";

export function OpenSource() {
  return <section id="open-source" className="open-source section-space" aria-labelledby="source-title">
    <div className="source-atmosphere"><ChromeArt kind="lattice" /></div><Reveal className="source-intro"><div><p className="eyebrow"><GitPullRequest size={16} /> OPEN SOURCE</p><h2 id="source-title">Built in<br /><span className="chrome-type">the open.</span></h2></div><div className="source-note"><p>Some of my most useful work starts in someone else’s codebase. A reproducible bug. A focused fix. A thoughtful review.</p><a className="text-link" href="https://github.com/khushalx?tab=overview" target="_blank" rel="noopener noreferrer"><Github size={17} /> Explore my GitHub</a></div></Reveal>
    <div className="contribution-list">{contributions.map(item => <Reveal key={item.project}><a className="contribution" href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${item.project}: ${item.title} — merged pull request`}><div className="contribution-project"><h3>{item.project}</h3><span>{item.repository}</span></div><div className="contribution-detail"><h4>{item.title}</h4><p>{item.description}</p></div><span className="merged"><GitMerge size={15} /> Merged</span></a></Reveal>)}</div>
    <p className="section-footnote">Selected contributions, merged upstream.</p>
  </section>;
}
