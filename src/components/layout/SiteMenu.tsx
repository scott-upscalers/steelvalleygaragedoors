"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import Rollie from "../Rollie";

export type MenuLink = { label: string; href: string };
export type MenuItem = MenuLink & { children?: MenuLink[] };

type SiteMenuProps = { items: MenuItem[]; open: boolean; onClose: () => void; year: number };

/** Full-screen menu that sweeps out from the burger button. */
export default function SiteMenu({ items, open, onClose, year }: SiteMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div id="site-menu" className={`menu-overlay ${open ? "is-open" : ""}`.trim()} inert={!open} data-lenis-prevent>
      <div className="menu-overlay__divider" />

      <div className="menu-overlay__left">
        <nav className="menu-overlay__nav" aria-label="Main">
          {items.map((item, i) => (
            <div key={item.label} className="menu-item" style={{ "--d": `${i * 0.05}s` } as CSSProperties}>
              {item.children ? (
                <MenuGroup
                  item={item}
                  links={item.children}
                  expanded={expanded === item.label}
                  onToggle={() => setExpanded(expanded === item.label ? null : item.label)}
                  onNavigate={onClose}
                />
              ) : (
                <Link href={item.href} className="menu-item__head" onClick={onClose}>
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>

      <div className="menu-overlay__right">
        <div className="menu-overlay__art" aria-hidden="true">
          <div className="menu-overlay__art-spin">
            <Rollie sizes="380px" />
          </div>
        </div>
        <div className="menu-overlay__copy">©{year}</div>
      </div>
    </div>
  );
}

type MenuGroupProps = { item: MenuItem; links: MenuLink[]; expanded: boolean; onToggle: () => void; onNavigate: () => void };

function MenuGroup({ item, links, expanded, onToggle, onNavigate }: MenuGroupProps) {
  const id = `menu-${item.href.slice(1)}`;
  return (
    <>
      <button type="button" className="menu-item__head" aria-expanded={expanded} aria-controls={id} onClick={onToggle}>
        <span>{item.label}</span>
        <span className={`menu-item__plus ${expanded ? "is-expanded" : ""}`.trim()} aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
      <div id={id} className={`menu-item__sub ${expanded ? "is-open" : ""}`.trim()} inert={!expanded}>
        <ul>
          {[{ label: `All ${item.label}`, href: item.href }, ...links].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="menu-item__sub-link" onClick={onNavigate}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
