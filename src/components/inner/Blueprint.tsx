"use client";

import { useState } from "react";
import type { Step } from "@/content/types";
import Reveal from "../Reveal";

type BlueprintProps = { eyebrow: string; title: string; steps: Step[] };

const stepNumber = (index: number) => String(index + 1).padStart(2, "0");

/** "How it works" steps: pick one on the left, read it on the right. */
export default function Blueprint({ eyebrow, title, steps }: BlueprintProps) {
  const [active, setActive] = useState(0);

  return (
    <Reveal>
      <section className="about-blueprint">
        <div className="about-blueprint__header">
          <span className="about-page__section-tag">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        <div className="about-blueprint__content">
          <div className="about-blueprint__nav">
            {steps.map((step, i) => (
              <button
                key={step.title}
                type="button"
                aria-pressed={i === active}
                className={`about-blueprint__nav-btn ${i === active ? "is-active" : ""}`.trim()}
                onClick={() => setActive(i)}
              >
                <span className="about-blueprint__nav-num">{stepNumber(i)}</span>
                <span className="about-blueprint__nav-title">{step.title}</span>
              </button>
            ))}
          </div>
          <div className="about-blueprint__pane" aria-live="polite">
            <div className="about-blueprint__pane-glow" />
            <span className="about-blueprint__pane-num">{stepNumber(active)}</span>
            <h3>{steps[active].title}</h3>
            <p>{steps[active].body}</p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
