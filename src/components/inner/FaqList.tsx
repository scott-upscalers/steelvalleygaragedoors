import type { Faq } from "@/content/types";
import LinkedText from "../LinkedText";
import Reveal from "../Reveal";
import { Plus } from "../icons";

export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className="about-page__values-title">
        Good to know
      </h2>
      <div className="faq__list">
        {faqs.map((faq) => (
          <Reveal key={faq.question}>
            <details className="faq__item">
              <summary>
                {faq.question}
                <Plus className="faq__plus" />
              </summary>
              <p>
                <LinkedText>{faq.answer}</LinkedText>
              </p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
