"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const links = [{ label: "Work", id: "work" }, { label: "Open source", id: "open-source" }, { label: "About", id: "about" }, { label: "Contact", id: "contact" }];
export function Navigation({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const background = document.querySelectorAll<HTMLElement>("main, footer");
    background.forEach(element => { element.inert = true; });
    const focusable = () => [toggle.current!, ...Array.from(menu.current!.querySelectorAll<HTMLAnchorElement>("a"))];
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
      if (e.key === "Tab") {
        const items = focusable();
        const index = items.indexOf(document.activeElement as HTMLButtonElement);
        if (e.shiftKey && index <= 0) { e.preventDefault(); items.at(-1)?.focus(); }
        else if (!e.shiftKey && index === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    }
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = previous; background.forEach(element => { element.inert = false; }); window.removeEventListener("keydown", key); };
  }, [open]);

  return <header className={`site-header ${open ? "menu-open" : ""}`}>
    <Link className="wordmark" href="/" aria-label="Khushal Dangar home">kd<span>.</span></Link>
    <span className="header-caption">An independent mind.<br />A collaborative spirit.</span>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(item => <Link href={`${home ? "" : "/"}#${item.id}`} key={item.id}>{item.label}</Link>)}</nav>
    <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    {open && <nav ref={menu} id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">{links.map(item => <Link key={item.id} href={`${home ? "" : "/"}#${item.id}`} onClick={() => setOpen(false)}>{item.label}</Link>)}</nav>}
  </header>;
}
