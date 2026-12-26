import { BUSINESS } from "@/content/business";
import LinkedText from "../LinkedText";
import Reveal from "../Reveal";
import Rollie from "../Rollie";

export default function RollieTip({ tip }: { tip: string }) {
  return (
    <aside className="rollie-tip" aria-label={`${BUSINESS.mascot}'s tip`}>
      <Reveal>
        <div className="rollie-tip__card">
          <Rollie view="head" sizes="160px" className="rollie-tip__head" />
          <div>
            <p className="about-page__section-tag">{BUSINESS.mascot}&apos;s tip</p>
            <p className="rollie-tip__text">
              <LinkedText>{tip}</LinkedText>
            </p>
          </div>
        </div>
      </Reveal>
    </aside>
  );
}
