"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Work", "/work"],
  ["Projects", "/projects"],
  ["Experience", "/experience"],
  ["Capabilities", "/capabilities"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  useEffect(() => { setLight(document.documentElement.classList.contains("light")); }, []);
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 1001px)");
    function onViewportChange(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onViewportChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onViewportChange);
    };
  }, [open]);
  function toggleTheme() {
    const next = !document.documentElement.classList.contains("light");
    document.documentElement.classList.toggle("light", next);
    setLight(next);
    try { localStorage.setItem("theme", next ? "light" : "dark"); } catch { /* The current page still retains the selected theme. */ }
  }
  return <header className="site-header" ref={headerRef}>
    <div className="shell header-inner">
      <Link className="brand" href="/" onClick={() => setOpen(false)}>Professional Journey<span className="brand-mark">.</span></Link>
      <nav id="main-nav" className={`nav-links${open ? " nav-open" : ""}`} aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? "page" : undefined}>{label}</Link>)}
        <Link className="nav-contact" href="/contact" onClick={() => setOpen(false)} aria-current={pathname === "/contact" ? "page" : undefined}>Let&apos;s talk <ArrowUpRight size={15} /></Link>
      </nav>
      <div className="header-controls"><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={light ? "Switch to dark mode" : "Switch to light mode"}>{light ? <Moon size={18} /> : <Sun size={18} />}</button><button ref={menuButtonRef} className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close navigation" : "Open navigation"}>{open ? <X size={20} /> : <Menu size={20} />}</button></div>
    </div>
  </header>;
}
