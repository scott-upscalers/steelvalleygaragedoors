"use client";

import { useState } from "react";
import { Moon } from "../icons";

/** Switches the page between the light and dark colour sets in tokens.css. */
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    if (next) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
  };

  return (
    <button type="button" className="header__icon-btn" aria-label="Dark theme" aria-pressed={dark} onClick={toggle}>
      <Moon />
    </button>
  );
}
