import { Code2, GitBranch, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { Reveal } from "./motion";

export function About() {
  return <section id="about" className="about section-space" aria-labelledby="about-title">
    <Reveal className="about-grid"><div className="about-statement"><p className="eyebrow">THE PERSON BEHIND THE COMMITS</p><h2 id="about-title">Always a work<br />in progress<span className="silver-dot">.</span></h2><div className="about-symbol" aria-hidden="true"><Code2 /><GitBranch /><Sparkles /></div><p className="about-motto">Curiosity into code.<br />Code into something useful.</p></div><div className="about-copy"><p className="intro">{profile.introduction}</p><p>{profile.biography}</p><div className="education"><span className="eyebrow">CURRENTLY LEARNING AT</span><h3>{education.school}</h3><span>{education.university}</span><p>{education.degree}</p><span className="education-period">{education.period}</span></div></div></Reveal>
    <Reveal className="capabilities"><h3>My toolkit & interests</h3><ul>{profile.capabilities.map(skill => <li key={skill}>{skill}</li>)}</ul></Reveal>
    <details className="experience-details" id="experience"><summary>Beyond the code <span>Experience & community</span></summary><div className="experience-list">{experience.map(item => <div className="experience-row" key={item.organization}><span>{item.period}</span><div><h3>{item.role}</h3><p className="experience-organization">{item.organization}</p><p>{item.description}</p></div></div>)}</div></details>
  </section>;
}
