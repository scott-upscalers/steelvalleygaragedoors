import type { PhotoKey } from "./photos";

export const HERO = {
  phrases: ["garage doors done right", "30 years of experience", "24/7 emergency service"],
  /** Shown in pairs as the visitor scrolls: left, right, left, right... */
  photos: ["beforeDoor", "blackDoor", "walnutPair", "carriageDoor", "whiteDouble", "brownDoor"] satisfies PhotoKey[],
};

export const KEYWORDS = ["Repair", "Springs", "Cables", "Openers", "Rollers", "New Doors"];

type PanelCard = { photo: PhotoKey | "rollie"; service: string; tags: string[] };
export type Panel = { title: string; text: string; theme: "dark" | "red" | "light"; cards: PanelCard[] };

export const PANELS: Panel[] = [
  {
    title: "Garage Door Repair",
    text: "Loud, crooked, stuck or dented. We check the whole door, tell you the price up front and fix what is actually wrong.",
    theme: "dark",
    cards: [
      { photo: "hingesInTrack", service: "garage-door-repair-service", tags: ["Rollers", "Hinges"] },
      { photo: "dentedPanel", service: "garage-door-panel-repair", tags: ["Panels", "Dents"] },
    ],
  },
  {
    title: "Springs & Cables",
    text: "They carry the whole weight of the door, and they are dangerous to touch when they fail. We replace them with the right size for your door.",
    theme: "red",
    cards: [
      { photo: "torsionSpring", service: "garage-door-spring-repair", tags: ["Torsion", "Extension"] },
      { photo: "curvedTracks", service: "garage-door-cable-replacement", tags: ["Cables", "Drums"] },
    ],
  },
  {
    title: "New Garage Doors",
    text: "Raised-panel, carriage, modern or wood-look. We measure, install and balance the new door and haul the old one away.",
    theme: "light",
    cards: [
      { photo: "walnutClose", service: "custom-garage-door-installation", tags: ["Custom", "Wood look"] },
      { photo: "blackDoorDetail", service: "garage-door-installation", tags: ["Installation", "Modern"] },
    ],
  },
  {
    title: "Openers & Remotes",
    text: "Belt, chain and screw-drive openers repaired, replaced or upgraded to one you can check from your phone.",
    theme: "dark",
    cards: [
      { photo: "openerArm", service: "garage-door-opener-repair", tags: ["Repair", "Remotes"] },
      { photo: "chainRail", service: "smart-garage-door-opener-installation", tags: ["Smart openers", "Wi-Fi"] },
    ],
  },
  {
    title: "24/7 Emergency Service",
    text: "Car stuck inside? Door won't close? Call at any hour, any day of the week.",
    theme: "red",
    cards: [
      { photo: "rollie", service: "emergency-garage-door-repair", tags: ["Day", "Night"] },
      { photo: "truck", service: "24-hour-garage-door-assistance", tags: ["Weekends", "Holidays"] },
    ],
  },
];

type WorkItem = { title: string; service: string; photo: PhotoKey; features: string[] };

/** Captions describe only what the photo shows. */
export const RECENT_WORK: WorkItem[] = [
  { title: "Before: dented white door", service: "garage-door-panel-repair", photo: "beforeDoor", features: ["Raised-panel double door", "Dent in a lower section", "Same garage as the next photo"] },
  { title: "After: black with frosted glass", service: "garage-door-installation", photo: "blackDoor", features: ["Textured black panels", "Row of frosted windows", "Matching black frame"] },
  { title: "Walnut carriage pair", service: "custom-garage-door-installation", photo: "walnutPair", features: ["Wood-look finish", "Arched, divided windows", "Two widths, one design"] },
  { title: "Carriage door with hardware", service: "residential-garage-door-installation", photo: "carriageDoor", features: ["White carriage-style panels", "Black hinges and handles", "Divided window row"] },
  { title: "Dark brown raised panel", service: "door-supplier", photo: "brownDoor", features: ["Dark brown finish", "Raised panels", "Detached garage"] },
  { title: "White raised-panel double", service: "garage-door-service", photo: "whiteDouble", features: ["Wide two-car opening", "Classic raised panels", "White frame"] },
];
