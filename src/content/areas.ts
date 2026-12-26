import type { PhotoKey } from "./photos";
import type { DetailSection, Faq } from "./types";

export type Area = {
  slug: string;
  city: string;
  county: string;
  summary: string;
  subtitle: string;
  metaDescription: string;
  photo: PhotoKey;
  sections: DetailSection[];
  /** Slugs of the services worth showing first in this city. */
  services: string[];
  tip: string;
  faqs: Faq[];
};

export const AREAS: Area[] = [
  {
    slug: "akron-oh",
    city: "Akron",
    county: "Summit County",
    summary: "Repair, springs, openers and new doors from West Akron to Highland Square to Ellet.",
    subtitle: "Repairs, tune-ups and new garage doors for homes across Akron and the rest of Summit County.",
    metaDescription:
      "Garage door repair and installation in Akron, Ohio: springs, cables, openers, panels and new doors across Summit County. 24/7 emergency service. Call 330-459-6522.",
    photo: "carriageDoor",
    sections: [
      {
        title: "The center of our map",
        body: "Our service area is drawn as a 60-mile circle around Akron, so the city sits right in the middle of it. Whether the garage is behind a century home in Highland Square or attached to a newer house on the edge of town, it is close to the heart of where we work.",
        points: ["West Akron, Highland Square and Ellet", "Attached and detached garages", "Homes and businesses", "24/7 emergency service"],
        photo: "carriageDoor",
      },
      {
        title: "Older doors and newer openers",
        body: "Akron mixes century homes with newer builds, and the calls differ. Older doors in West Akron and Highland Square often need spring, cable or panel work. In the newer subdivisions, people more often ask about openers and smart upgrades.",
        points: ["Spring and cable replacement", "Panel repair on older doors", "Smart opener installation", "New remotes and keypads"],
        photo: "torsionSpring",
      },
      {
        title: "What an Akron winter does to a door",
        body: "Cold makes spring steel brittle and stiffens old grease, so a spring near the end of its life often picks a freezing morning to break. Meltwater can also freeze the bottom seal to the slab. If the door will not lift, stop pressing the button: the opener can strip its gears trying.",
        points: ["Springs that snap in the cold", "Doors frozen to the ground", "Weather seals damaged by wind and salt", "Openers acting up after an outage"],
        photo: "springAndDrums",
      },
    ],
    services: ["garage-door-spring-repair", "garage-door-repair-service", "smart-garage-door-opener-installation"],
    tip: "Door frozen to the slab? Don't run the opener. Free the seal by hand first, then try again.",
    faqs: [
      { question: "Do you serve all of Akron?", answer: "Yes. Our service radius is 60 miles around Akron, which covers the whole city and the rest of Summit County." },
      { question: "Can you match a door to an older Akron home?", answer: "Carriage-style and raised-panel doors suit many older homes. Tell us about the house and we will go through styles, windows and hardware with you." },
      { question: "My spring broke. Can I still open the door?", answer: "Please don't. With a broken spring, the opener and cables carry the door's full weight. Leave it closed and call us." },
    ],
  },
  {
    slug: "canton-oh",
    city: "Canton",
    county: "Stark County",
    summary: "Garage door service for Canton and Stark County, from a noisy roller to a whole new door.",
    subtitle: "Garage door repair, replacement and installation for Canton homes and businesses.",
    metaDescription:
      "Garage door service in Canton, Ohio and Stark County: broken springs, noisy rollers, openers, panels and new doors, with upfront pricing. Call 330-459-6522.",
    photo: "whiteDouble",
    sections: [
      {
        title: "South of Akron, well inside our area",
        body: "Canton is an easy run down I-77 from Akron and well within our 60-mile radius. You get the same upfront pricing and the same service here as anywhere else we work.",
        points: ["Canton and Stark County", "Homes and businesses", "Regular visits Monday to Saturday", "Emergency service day and night"],
        photo: "whiteDouble",
      },
      {
        title: "Double doors work hard",
        body: "A wide two-car door is heavier than it looks, and every pound of it hangs on the springs, cables and rollers. On a busy household door those parts can wear out well before the panels do. Replacing them in time keeps a good-looking door in service.",
        points: ["Springs sized to the door's weight", "Cables replaced as a set", "Worn rollers and hinges changed", "Balance checked before we leave"],
        photo: "springAndDrums",
      },
      {
        title: "When a new door makes more sense",
        body: "Some doors are past fixing: rusted sections, a frame that has twisted, or panels no longer made. We tell you when that is the case and show you what a new door would cost beside the repair, so the choice is yours.",
        points: ["Raised-panel, long-panel and carriage styles", "Window and color options", "Old door removed and hauled away", "Opener checked against the new door"],
        photo: "longPanelDoor",
      },
    ],
    services: ["garage-door-installation", "garage-door-roller-replacement", "garage-door-maintenance"],
    tip: "Listen to your door once a month. A new squeal or pop is usually a cheap fix today and a bigger one later.",
    faqs: [
      { question: "Is Canton inside your service area?", answer: "Yes. Canton is one of the four main cities we serve, along with Akron, Cleveland and Youngstown." },
      { question: "Do you work on business garage doors in Canton?", answer: "Yes, we take on commercial as well as residential work. Tell us the door size and what it is doing when you call." },
      { question: "Can I get a price before you start?", answer: "Always. We look at the door, explain what it needs and give you the price up front. Nothing starts until you say yes." },
    ],
  },
  {
    slug: "cleveland-oh",
    city: "Cleveland",
    county: "Cuyahoga County",
    summary: "From Ohio City to Old Brooklyn to the east side suburbs, doors that stand up to lake-effect weather.",
    subtitle: "Garage door repair, openers and new doors for Cleveland and the Cuyahoga County suburbs.",
    metaDescription:
      "Garage door service in Cleveland, Ohio: spring repair, openers and new doors from Ohio City to the east side suburbs. 24/7 emergency service. Call 330-459-6522.",
    photo: "blackDoor",
    sections: [
      {
        title: "From Tremont to the suburbs",
        body: "Cleveland garages come in every shape, from oversized detached garages in Tremont to attached two-car doors in the suburbs. An unusual opening is not a problem. We measure it, tell you what fits and quote from there.",
        points: ["Ohio City, Tremont and Old Brooklyn", "East side suburbs", "Detached and attached garages", "Openings that are not standard size"],
        photo: "detachedGarage",
      },
      {
        title: "Built for lake-effect weather",
        body: "Snow off the lake puts extra strain on springs, seals and openers. Road salt that drips from the car settles on the bottom section and the lower hardware. A yearly check of seals, cables and brackets catches rust before it eats through something that matters.",
        points: ["Bottom and side weather seals", "Rust on cables and brackets", "Springs weakened by the cold", "Safety sensors knocked out of line"],
        photo: "rollerHinge",
      },
      {
        title: "A door that changes the front of the house",
        body: "The garage door takes up a big share of the front of many homes. Swapping a tired white door for a black one with frosted windows, like this job, changes the look of the whole building.",
        points: ["Modern, carriage and classic styles", "Frosted or divided windows", "Dark colors and wood looks", "Decorative hinges and handles"],
        photo: "blackDoor",
      },
    ],
    services: ["emergency-garage-door-repair", "garage-door-opener-repair", "custom-garage-door-installation"],
    tip: "Rinse road salt off the bottom of the door and the lower brackets in winter. Salt is what rusts cables first.",
    faqs: [
      { question: "Do you come out to the Cleveland suburbs?", answer: "Yes. We serve Cleveland and the surrounding Cuyahoga County communities inside our 60-mile radius of Akron." },
      { question: "Can you fit a door to an odd-sized opening?", answer: "Usually, yes. Older detached garages often have non-standard openings. We measure first, then go through the options that fit." },
      { question: "What if my door fails at night?", answer: "Call 330-459-6522. Emergency service runs 24 hours a day, 7 days a week." },
    ],
  },
  {
    slug: "youngstown-oh",
    city: "Youngstown",
    county: "Mahoning County",
    summary: "Our home base. Repairs, tune-ups and new doors for Youngstown, Boardman and the Mahoning Valley.",
    subtitle: "Our home base: garage door repair, tune-ups and new installation across the Mahoning Valley.",
    metaDescription:
      "Garage door repair in Youngstown, Ohio from a company on Everett Ave. Springs, cables, openers and new doors across the Mahoning Valley. Call 330-459-6522.",
    photo: "truck",
    sections: [
      {
        title: "This is where we are based",
        body: "Steel Valley is named after this place, and our address is on Everett Ave. When you call from Youngstown or Boardman, you are calling a neighbor who knows the houses here.",
        points: ["Based at 1630 Everett Ave.", "Youngstown and Boardman", "The wider Mahoning Valley", "Look for the Steel Valley truck"],
        photo: "truck",
      },
      {
        title: "Detached garages need care too",
        body: "Many older homes here have a detached garage that has seen decades of weather. The wood around the opening can move, tracks drift out of line and the door starts to bind. We can usually bring the door back into line without replacing it.",
        points: ["Track alignment", "Hinges and rollers", "Weather seals", "Worn or frayed cables"],
        photo: "brownDoor",
      },
      {
        title: "Cold snaps and road salt",
        body: "Fast freezes and salt are hard on cables, seals and opener electronics. A tune-up before winter goes a long way: we tighten, lubricate, test the balance and point out anything that will not make it to spring.",
        points: ["Hardware tightened", "Moving parts lubricated", "Spring balance tested", "Safety reverse checked"],
        photo: "insideServiced",
      },
    ],
    services: ["garage-door-repair-service", "garage-door-maintenance", "garage-door-cable-replacement"],
    tip: "Book the tune-up in fall. It is the cheapest way to avoid a broken spring in January.",
    faqs: [
      { question: "Are you a Youngstown company?", answer: "Yes. Our address is 1630 Everett Ave., and we have 30 years of experience with garage doors." },
      { question: "Do you cover Boardman and the rest of the valley?", answer: "Yes. We serve Youngstown, Boardman and the wider Mahoning Valley." },
      { question: "How often should I have the door serviced?", answer: "Once a year suits a home door in daily use. A door that opens many times a day may need it more often." },
    ],
  },
];

export const findArea = (slug: string) => AREAS.find((area) => area.slug === slug);
