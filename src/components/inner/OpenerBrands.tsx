import Image from "next/image";
import genie from "../../../public/images/brand/genie.webp";
import liftmaster from "../../../public/images/brand/liftmaster.webp";
import Reveal from "../Reveal";

const BRANDS = [
  { name: "LiftMaster", logo: liftmaster },
  { name: "Genie", logo: genie },
];

export default function OpenerBrands() {
  return (
    <section className="brands" aria-label="Opener brands">
      <Reveal>
        <p className="brands__label">Openers we work with</p>
        <ul className="brands__list">
          {BRANDS.map((brand) => (
            <li key={brand.name}>
              <Image src={brand.logo} alt={brand.name} sizes="200px" />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
