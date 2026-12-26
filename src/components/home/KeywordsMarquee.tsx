import { KEYWORDS } from "@/content/home";

const ITEMS = Array.from({ length: 4 }).flatMap(() => KEYWORDS);

/** Slow band of service words, drifting against the direction of the work cards. */
export default function KeywordsMarquee() {
  return (
    <div className="cases__text-marquee" aria-hidden="true">
      {["first", "second"].map((copy) => (
        <div key={copy} className="cases__text-group">
          {ITEMS.map((word, i) => (
            <div key={i} className="cases__text-item">
              {word} <span className="cases__text-star">✦</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
