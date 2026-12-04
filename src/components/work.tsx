import { Github } from "./brand-icons";
import Link from "next/link";
import { Plus } from "lucide-react";
import { projects } from "@/data/projects";
import { editorial } from "@/data/editorial";
import { ProjectCover } from "./project-cover";
import { Reveal } from "./motion";
import { ChromeArt } from "./chrome-art";

export function Work() {
  return <section id="work" className="work section-space" aria-labelledby="work-title">
    <ChromeArt kind="star" className="work-star" /><Reveal className="section-heading"><div><p className="eyebrow">A FEW THINGS I’VE BUILT</p><h2 id="work-title">Selected<br /><span className="chrome-type">work.</span></h2></div><p>{editorial.work.introduction}</p></Reveal>
    <div className="project-gallery">{projects.filter(p => p.featured).map(project => <Reveal className={`exhibition exhibition-${project.cover}`} key={project.slug}>
      <Link className="project-link" href={`/work/${project.slug}`} aria-label={`Explore ${project.title}`}><ProjectCover project={project} /><span className="project-hover">Explore project <Plus size={18} /></span></Link>
      <div className="project-heading"><h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3><span className="project-category">{project.category}</span></div>
      <p className="project-description">{project.description}</p><div className="project-tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
    </Reveal>)}</div>
    <div className="additional-work"><h3>Also on my workbench</h3><div className="other-projects">{projects.filter(p => !p.featured).map(project => <Link key={project.slug} href={`/work/${project.slug}`}><span>{project.title}</span><span>{project.category}</span><Plus size={19} /></Link>)}</div></div>
    <a className="text-link work-github" href="https://github.com/khushalx?tab=repositories" target="_blank" rel="noopener noreferrer"><Github size={17} /> More experiments on GitHub</a>
  </section>;
}
