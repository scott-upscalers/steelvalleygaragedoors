import Link from "next/link";
import { BUSINESS } from "@/content/business";
import BusinessName from "../BusinessName";
import Reveal from "../Reveal";
import { ArrowUpRight } from "../icons";

export default function AboutTeaser() {
  return (
    <section className="about" aria-labelledby="company">
      <div className="about__inner">
        <h2 id="company" className="about__title">
          Company
        </h2>
        <div className="about__content">
          <Reveal>
            <p className="about__lead">{BUSINESS.promise}</p>
          </Reveal>
          <Reveal>
            <p className="about__text">
              <BusinessName /> repairs, replaces and installs garage doors for homes and businesses within{" "}
              {BUSINESS.serviceRadius.miles} miles of {BUSINESS.serviceRadius.center}. You hear what is wrong, what it costs and what your options are
              before any work starts. And if {BUSINESS.mascot} the penguin turns up on the side of a truck near you, that&apos;s us.
            </p>
          </Reveal>
          <Reveal>
            <Link href="/about" className="about__btn">
              More About Us
              <ArrowUpRight />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
