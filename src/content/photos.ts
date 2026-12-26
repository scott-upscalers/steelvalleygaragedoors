/** The client's own photos, filed by service under public/images. */
import type { StaticImageData } from "next/image";
import walnutPair from "../../public/images/custom-garage-door-installation/walnut-carriage-doors-red-siding.webp";
import walnutClose from "../../public/images/custom-garage-door-installation/walnut-door-arched-windows.webp";
import carriageHardware from "../../public/images/custom-garage-door-installation/black-carriage-hardware.webp";
import carriageDoor from "../../public/images/residential-garage-door-installation/white-carriage-door-black-hardware.webp";
import carriageDoorPlain from "../../public/images/residential-garage-door-installation/white-carriage-door-stone-trim.webp";
import whiteDouble from "../../public/images/residential-garage-door-installation/white-raised-panel-double-door.webp";
import blackDoor from "../../public/images/garage-door-installation/black-door-frosted-windows.webp";
import blackDoorDetail from "../../public/images/garage-door-installation/black-door-window-detail.webp";
import beforeDoor from "../../public/images/garage-door-installation/white-door-before-replacement.webp";
import brownDoor from "../../public/images/door-supplier/dark-brown-raised-panel-door.webp";
import longPanelDoor from "../../public/images/door-supplier/white-long-panel-door.webp";
import detachedGarage from "../../public/images/door-supplier/white-panel-door-brown-siding.webp";
import dentedPanel from "../../public/images/garage-door-panel-repair/dented-bottom-panel.webp";
import panelSections from "../../public/images/garage-door-panel-repair/raised-panel-sections.webp";
import torsionSpring from "../../public/images/garage-door-spring-repair/torsion-spring-above-door.webp";
import springAndDrums from "../../public/images/garage-door-spring-repair/spring-and-drums-two-doors.webp";
import openerArm from "../../public/images/garage-door-opener-repair/opener-arm-and-rail.webp";
import chainRail from "../../public/images/garage-door-opener-repair/chain-drive-rail.webp";
import rollerHinge from "../../public/images/garage-door-roller-replacement/roller-hinge-steel-valley-sticker.webp";
import hingesInTrack from "../../public/images/garage-door-roller-replacement/hinges-and-rollers-in-track.webp";
import insideServiced from "../../public/images/garage-door-maintenance/inside-of-serviced-door.webp";
import insideRaised from "../../public/images/garage-door-maintenance/interior-hardware-raised-panel-door.webp";
import curvedTracks from "../../public/images/track-replacement-adjustment/curved-tracks-two-doors.webp";
import verticalTrack from "../../public/images/track-replacement-adjustment/vertical-track-and-hinges.webp";
import truck from "../../public/images/general/steel-valley-service-truck.webp";

export type Photo = { image: StaticImageData; alt: string };

export const PHOTOS = {
  walnutPair: { image: walnutPair, alt: "Two walnut-look carriage garage doors with arched windows on a red-sided garage" },
  walnutClose: { image: walnutClose, alt: "Walnut-look garage door with arched, divided windows and vertical plank panels" },
  carriageHardware: { image: carriageHardware, alt: "Black decorative hinges and handles on a white carriage-style garage door" },
  carriageDoor: { image: carriageDoor, alt: "White carriage-style double garage door with a window row and black hardware" },
  carriageDoorPlain: { image: carriageDoorPlain, alt: "White carriage-style double garage door on a gray-sided home with stone trim" },
  whiteDouble: { image: whiteDouble, alt: "White raised-panel double garage door on a tan-sided home" },
  blackDoor: { image: blackDoor, alt: "Black garage door with a row of frosted windows on a tan-sided garage" },
  blackDoorDetail: { image: blackDoorDetail, alt: "Close-up of textured black garage door panels and frosted windows" },
  beforeDoor: { image: beforeDoor, alt: "White raised-panel garage door with a dent in a lower panel, before it was replaced" },
  brownDoor: { image: brownDoor, alt: "Dark brown raised-panel garage door on a white detached garage" },
  longPanelDoor: { image: longPanelDoor, alt: "White long-panel garage door in a white frame" },
  detachedGarage: { image: detachedGarage, alt: "White raised-panel garage door on a detached garage with brown siding" },
  dentedPanel: { image: dentedPanel, alt: "Dent in the lower section of a white raised-panel garage door" },
  panelSections: { image: panelSections, alt: "Raised-panel garage door sections lined up in a white frame" },
  torsionSpring: { image: torsionSpring, alt: "Galvanized torsion spring mounted above a raised-panel garage door" },
  springAndDrums: { image: springAndDrums, alt: "Torsion springs, cable drums and curved tracks above two garage doors" },
  openerArm: { image: openerArm, alt: "Opener rail and arm attached to the inside of a white garage door" },
  chainRail: { image: chainRail, alt: "Chain-drive opener rail running to a garage door under wood trusses" },
  rollerHinge: { image: rollerHinge, alt: "Steel hinge and roller in a garage door track beside a Steel Valley service sticker" },
  hingesInTrack: { image: hingesInTrack, alt: "Hinges and rollers running along the edge of a sectional garage door" },
  insideServiced: { image: insideServiced, alt: "Inside of an insulated white garage door with hinges, track and opener arm" },
  insideRaised: { image: insideRaised, alt: "Inside of a raised-panel garage door with spring, track and opener rail" },
  curvedTracks: { image: curvedTracks, alt: "Curved steel tracks and springs above two white garage doors" },
  verticalTrack: { image: verticalTrack, alt: "Vertical garage door track with hinges beside an arched-window door" },
  truck: { image: truck, alt: "Man in a red Steel Valley shirt beside the company service truck" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;
