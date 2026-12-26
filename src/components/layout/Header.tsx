"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AGENCY, BUSINESS } from "@/content/business";
import Logo from "../Logo";
import Rollie from "../Rollie";
import { ArrowUpRight, Phone } from "../icons";
import SiteMenu, { type MenuItem } from "./SiteMenu";
import ThemeToggle from "./ThemeToggle";

/** Pages that open on a dark panel, and how far down that panel reaches. */
const DARK_TOP_ROUTES = ["/about", "/contact"];
const DARK_TOP_HEIGHT = 420;

export default function Header({ menu, year }: { menu: MenuItem[]; year: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [nearTop, setNearTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setNearTop(window.scrollY < DARK_TOP_HEIGHT);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const onDark = open || (nearTop && DARK_TOP_ROUTES.includes(pathname));
  const headerClass = ["header", onDark && "is-dark-header", open && "is-menu-open"].filter(Boolean).join(" ");

  return (
    <>
      <header className={headerClass}>
        <div className="header__logo">
          <Link href="/" className="header__logo-home" aria-label={`${BUSINESS.name}, home`}>
            <Rollie sizes="60px" className="header__logo-rollie" eager />
            <Logo sizes="200px" className="header__logo-plate" eager />
          </Link>
          <a href={AGENCY.url} target="_blank" rel="noopener" className="header__credit">
            Built by <strong>{AGENCY.name}</strong>
          </a>
        </div>

        <div className="header__actions">
          <ThemeToggle />
          <a href={BUSINESS.phone.href} className="header__pill" aria-label={`Call ${BUSINESS.phone.display}`}>
            <span className="header__pill-text">{BUSINESS.phone.display}</span>
            <ArrowUpRight className="header__pill-arrow" />
            <Phone className="header__pill-phone" />
          </a>
          <button
            type="button"
            className={`menu-fab ${open ? "is-open" : ""}`.trim()}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path className="menu-fab__top" d="M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path className="menu-fab__bottom" d="M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <SiteMenu items={menu} open={open} onClose={() => setOpen(false)} year={year} />
    </>
  );
}
