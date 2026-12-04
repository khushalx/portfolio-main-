import { Github, Linkedin } from "./brand-icons";
import { Mail, Plus } from "lucide-react";
import { contact } from "@/data/socials";
import { profile } from "@/data/profile";
import { editorial } from "@/data/editorial";
import { Reveal } from "./motion";
import { CopyEmail } from "./copy-email";
import { ChromeArt } from "./chrome-art";

export function Footer() {
  return <footer id="contact" className="contact section-space"><ChromeArt kind="star" className="contact-star" /><Reveal><p className="eyebrow"><span className="tiny-cross">+</span> LET’S MAKE SOMETHING USEFUL</p><div className="contact-composition"><h2>{editorial.contact.title}</h2><p>{editorial.contact.introduction}</p></div><div className="contact-actions"><a href={`mailto:${contact.email}`} className="primary-link"><Mail size={18} /> Say hello</a><CopyEmail email={contact.email} /><span className="contact-email">{contact.email}</span></div><div className="social-links"><a href="https://github.com/khushalx" target="_blank" rel="noopener noreferrer"><Github size={18} /> GitHub</a><a href="https://www.linkedin.com/in/khushaldangar/" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /> LinkedIn</a><a href={contact.x} target="_blank" rel="noopener noreferrer">X / Twitter</a></div></Reveal><div className="footer-bottom"><a className="footer-name" href="/">Khushal Dangar<span>© 2026</span></a><span>Built with care. Shared with curiosity.</span><a href="#top">Back to top <Plus size={16} /></a></div><div className="footer-art"><ChromeArt kind="lattice" /><div className="footer-word" aria-hidden="true">KEEP BUILDING.</div></div><span className="sr-only">{profile.footer}</span></footer>;
}
