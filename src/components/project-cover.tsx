import Image from "next/image";
import { Braces, Folder, FileCode2, FileText, ImageIcon, Shield, Route, Layers3 } from "lucide-react";
import type { Project } from "@/data/types";

// Original editorial project artwork, not representations of the live product UI.
export function ProjectCover({ project }: { project: Project }) {
  return <div className={`project-cover cover-${project.cover}`} aria-hidden="true">
    {project.cover === "astro" ? <><div className="planet-orbit orbit-a" /><div className="planet-orbit orbit-b" /><div className="cover-heading">A window<br />into space.</div><div className="moon"><Image src="/images/moon-nasa.jpg" alt="" fill sizes="(max-width: 700px) 70vw, 400px" /></div><span className="art-label">ASTROBOAT / EXPLORE THE COSMOS</span></> :
    project.cover === "file" ? <><div className="file-art"><div className="file-sheet sheet-back"><FileCode2 size={52} strokeWidth={1} /></div><div className="file-sheet sheet-middle"><ImageIcon size={52} strokeWidth={1} /></div><div className="file-sheet sheet-front"><FileText size={52} strokeWidth={1} /></div><div className="metal-folder"><Folder size={38} strokeWidth={1} /><span>Everything.<br />In its place.</span></div></div><span className="art-label">FILEPILOT / A LITTLE MORE ORDER</span></> :
    project.cover === "github" ? <><div className="code-orbit" /><div className="braces-art"><Braces strokeWidth={.7} /></div><div className="roast-word">Code.<br /><span>Critiqued.</span></div><span className="art-label">GITHUB ROASTER / COMMIT TO THE BIT</span></> :
    project.cover === "truck" ? <><div className="dashboard-art"><div className="gauge-dial"><div className="gauge-ticks" /><span className="gauge-center"><span>ETS2</span><strong>DRIVE</strong><span>CONNECTED COCKPIT</span></span><i className="gauge-needle" /></div><div className="dash-side"><span>TRUCKDECK</span><div /><p>THE ROAD.<br />IN YOUR HANDS.</p></div></div><span className="art-label">TRUCKDECK / BEYOND THE KEYBOARD</span></> :
    <div className="other-cover">{project.cover === "core" ? <Shield size={84} strokeWidth={1} /> : project.cover === "rail" ? <Route size={84} strokeWidth={1} /> : <Layers3 size={84} strokeWidth={1} />}<strong>{project.title}</strong><span>{project.category}</span></div>}
  </div>;
}
