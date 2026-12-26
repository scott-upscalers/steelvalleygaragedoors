import type { PhotoKey } from "./photos";
import type { ProcessKey } from "./processes";
import type { DetailSection, Faq } from "./types";

export type Service = {
  slug: string;
  title: string;
  /** One sentence for cards and lists. */
  summary: string;
  /** Line under the page heading. */
  subtitle: string;
  metaDescription: string;
  tags: string[];
  photo: PhotoKey;
  sections: DetailSection[];
  process: ProcessKey;
  tip: string;
  faqs: Faq[];
  related: string[];
  /** Shows the opener brands the client works with. */
  showOpenerBrands?: boolean;
};

/**
 * The 16 services from the client's Google Business Profile. The client asked
 * for exactly this order, so do not sort or regroup them.
 */
export const CORE_SERVICES: Service[] = [
  {
    slug: "garage-door-service",
    title: "Garage Door Service",
    summary: "One company for the whole door: repairs, tune-ups, openers and replacements.",
    subtitle: "Repairs, tune-ups, openers and new doors, all from one local company with 30 years of experience.",
    metaDescription: "Full garage door service for Akron, Canton, Cleveland and Youngstown, Ohio. Repairs, tune-ups, openers and new doors with upfront pricing. Call 330-459-6522.",
    tags: ["Repair", "Openers", "New doors"],
    photo: "insideServiced",
    sections: [
      {
        title: "Every part of the door",
        body: "A garage door is a system. Springs lift the weight, cables carry it, rollers guide it and the opener only gives it a push. We work on all of it, so you don't need one company for the spring and another for the opener.",
        points: ["Springs, cables and rollers", "Panels, hinges and tracks", "Openers, remotes and keypads", "New doors and installation"],
        photo: "insideServiced",
      },
      {
        title: "Honest advice first",
        body: "Most garage door problems can be repaired. When yours can, we will say so. When a repair would only buy a few months, we will say that too, and price both so you can compare.",
        points: ["Price given before work starts", "Repair and replacement compared", "Clear answers, no jargon", "No pressure to decide on the spot"],
        photo: "carriageDoorPlain",
      },
      {
        title: "Homes and businesses",
        body: "We look after single doors, wide double doors, detached garages and commercial openings within 60 miles of Akron. Regular visits run Monday to Saturday, with emergency service around the clock.",
        points: ["Residential and commercial", "Akron, Canton, Cleveland, Youngstown", "Monday to Saturday visits", "24/7 emergency service"],
        photo: "brownDoor",
      },
    ],
    process: "repair",
    tip: "Not sure what's wrong? Take a photo or a short video of the door before you call. It helps more than you'd think.",
    faqs: [
      { question: "What does a garage door service visit cover?", answer: "It depends on why you called. For a repair we find the cause and fix it. For a check-up we inspect, tighten, lubricate and test the whole door." },
      { question: "Do you work on all brands?", answer: "We service most common garage door and opener brands. Tell us the make and model when you call and we will confirm." },
      { question: "Do you charge for a quote?", answer: "Estimates are free. Call us or send the form and we will set up a time." },
    ],
    related: ["garage-door-repair-service", "garage-door-maintenance", "garage-door-installation"],
  },
  {
    slug: "garage-door-repair-service",
    title: "Garage Door Repair Service",
    summary: "Loud, crooked, heavy or stuck: we find the cause and fix it.",
    subtitle: "Loud, crooked, heavy or stuck. We find out why, tell you the price and put it right.",
    metaDescription: "Garage door repair in Akron, Canton, Cleveland and Youngstown, Ohio. Springs, cables, tracks, rollers, panels and openers. Upfront pricing. Call 330-459-6522.",
    tags: ["Springs", "Cables", "Tracks"],
    photo: "hingesInTrack",
    sections: [
      {
        title: "Signs your door needs repair",
        body: "Doors rarely fail without a warning. A grinding noise, a jerk halfway up or a door that feels heavy by hand all point to a part that is on its way out. Caught early, it is usually a small job.",
        points: ["Grinding, squealing or popping", "One side hanging lower", "Heavy when lifted by hand", "Reversing before it reaches the floor"],
        photo: "hingesInTrack",
      },
      {
        title: "We fix the cause, not the noise",
        body: "A worn roller can bend a track. A weak spring can burn out an opener. If we only change the part that broke, you will be calling again. So we check the whole door every time, then show you what we found.",
        points: ["Full inspection of the system", "Safe handling of high-tension parts", "Quality replacement parts", "Door balanced and tested after"],
        photo: "verticalTrack",
      },
      {
        title: "Often done in one visit",
        body: "Common repairs such as springs, cables and rollers are usually finished in a single visit. Panel work can take longer, because sections may have to be ordered to match your door.",
        points: ["Broken springs and cables", "Worn rollers and hinges", "Bent or misaligned tracks", "Sensor and safety-reverse faults"],
        photo: "insideServiced",
      },
    ],
    process: "repair",
    tip: "Pull the opener's release cord with the door closed and lift it by hand. If it feels heavy or won't stay halfway up, the springs need attention.",
    faqs: [
      { question: "How long does a repair take?", answer: "Springs, cables and rollers are usually done in one visit. Larger jobs depend on the parts." },
      { question: "Is it worth repairing an old door?", answer: "Often, yes. A single broken spring or a worn opener gear rarely means a new door. If the panels are warped or coming apart, replacement can be the better value." },
      { question: "Can I keep using the door until you arrive?", answer: "If it is crooked, very heavy or has a loose cable, leave it closed and unplug the opener. Using it can make the damage worse and can hurt someone." },
    ],
    related: ["garage-door-spring-repair", "garage-door-cable-replacement", "broken-garage-door-repair"],
  },
  {
    slug: "door-supplier",
    title: "Door Supplier",
    summary: "Garage doors and parts supplied to fit your opening, style and budget.",
    subtitle: "Garage doors supplied to fit your opening, your house and your budget, with the hardware to match.",
    metaDescription: "Garage door supplier for Akron, Canton, Cleveland and Youngstown, Ohio. Raised-panel, long-panel, carriage and modern doors, plus hardware. Call 330-459-6522.",
    tags: ["Styles", "Windows", "Hardware"],
    photo: "brownDoor",
    sections: [
      {
        title: "Styles for every kind of house",
        body: "A door should look like it came with the house. We supply classic raised panels, clean long panels, carriage styles with decorative hardware and flat modern doors in dark colors.",
        points: ["Raised-panel and long-panel", "Carriage style", "Modern dark finishes", "Wood-look finishes"],
        photo: "brownDoor",
      },
      {
        title: "Help choosing",
        body: "Catalogs are long and most of it won't matter to you. We ask how you use the garage, whether it is heated and what the front of the house looks like, then narrow it down to doors worth considering.",
        points: ["Insulated or single-layer", "Window styles and placement", "Colors that suit the siding", "Prices side by side"],
        photo: "longPanelDoor",
      },
      {
        title: "Supplied with the right hardware",
        body: "A new door needs springs sized to its weight, tracks that suit the headroom and hinges rated for the job. We supply the full set, so nothing old is holding up something new.",
        points: ["Springs matched to the door", "Tracks, hinges and rollers", "Weather seals", "Openers and remotes"],
        photo: "detachedGarage",
      },
    ],
    process: "install",
    tip: "Hold color samples against your siding in daylight, not in the garage. Dark colors look very different in the sun.",
    faqs: [
      { question: "Can you supply a door and fit it too?", answer: "Yes. Most customers have us supply and install, so one company is responsible for the whole job." },
      { question: "Do I need an insulated door?", answer: "If the garage is attached, heated or used as a workspace, insulation is usually worth it. For a detached garage used only for parking, a single-layer door may be enough." },
      { question: "Can I get a new door that matches my neighbor's?", answer: "Send us a photo. We can usually find the same style or something very close." },
    ],
    related: ["garage-door-installation", "custom-garage-door-installation", "hinges-panels-parts-replacement"],
  },
  {
    slug: "garage-door-installation",
    title: "Garage Door Installation",
    summary: "New doors measured, fitted, balanced and tested, with the old one hauled away.",
    subtitle: "New garage doors measured, fitted, balanced and tested. We take the old one away.",
    metaDescription: "Garage door installation in Akron, Canton, Cleveland and Youngstown, Ohio. Measured, fitted and balanced, with old door haul-away. Free estimates: 330-459-6522.",
    tags: ["Measure", "Fit", "Haul-away"],
    photo: "blackDoor",
    sections: [
      {
        title: "Same garage, new face",
        body: "This garage had a white raised-panel door with a dent near the bottom. Now it has a black door with a row of frosted windows. The siding never changed, but the building looks like a different place.",
        points: ["Old door removed", "New door, tracks and springs", "Trim and weather seals", "Old materials hauled away"],
        photo: "blackDoor",
      },
      {
        title: "The part you don't see",
        body: "A good door fitted badly will be noisy in a month and broken in a few years. We measure the opening, check the framing and size the springs to the exact weight of the door, so it runs level and stays that way.",
        points: ["Opening and headroom measured", "Jambs and header checked", "Springs sized to the door", "Hardware fitted to the maker's spec"],
        photo: "springAndDrums",
      },
      {
        title: "Ready for your opener",
        body: "Your current opener may work with a new door, but a heavier door can need a re-tune or a stronger unit. We check it as part of the job and tell you before it becomes a problem.",
        points: ["Opener force and travel reset", "Safety reverse tested", "Remotes checked", "Advice if an upgrade is needed"],
        photo: "openerArm",
      },
    ],
    process: "install",
    tip: "Measure the width and height of the opening before you call. Two numbers are enough for us to start talking doors.",
    faqs: [
      { question: "How long does installation take?", answer: "A typical single door can often be done in a day. Double doors and custom orders can take longer." },
      { question: "Do you take the old door away?", answer: "Yes. Removing and disposing of the old door is part of the installation." },
      { question: "Will my old opener work with the new door?", answer: "Often, yes. A heavier door may need the opener re-tuned or upgraded, and we check that while we are there." },
    ],
    related: ["residential-garage-door-installation", "custom-garage-door-installation", "door-supplier"],
  },
  {
    slug: "residential-garage-door-installation",
    title: "Residential Garage Door Installation",
    summary: "Doors for homes: quiet, insulated and right for the front of the house.",
    subtitle: "A quiet, solid door that suits your home and keeps the weather out.",
    metaDescription: "Residential garage door installation across Akron, Canton, Cleveland and Youngstown, Ohio. Carriage, raised-panel and insulated doors. Call 330-459-6522.",
    tags: ["Homes", "Insulated", "Curb appeal"],
    photo: "carriageDoor",
    sections: [
      {
        title: "Made for the front of your home",
        body: "On many houses the garage door is the biggest thing you see from the street. A row of windows, black hinges and a pair of handles turned this plain white door into the best-looking part of the driveway.",
        points: ["Carriage style with hardware", "Raised-panel and long-panel", "Window rows in several patterns", "Colors to suit your siding"],
        photo: "carriageDoor",
      },
      {
        title: "Quiet enough for a bedroom above",
        body: "Family doors open early and close late. Insulated sections, good rollers and a belt-drive opener make a real difference if someone sleeps over the garage.",
        points: ["Insulated door sections", "Quieter rollers", "Belt-drive opener options", "Tight seals against drafts"],
        photo: "insideServiced",
      },
      {
        title: "Safe for kids and pets",
        body: "Every install ends with the same checks. The photo eyes must stop the door, the reverse must work on contact and the balance must be right. We run them in front of you.",
        points: ["Photo-eye sensors aligned", "Reverse tested on contact", "Door balanced by hand", "Release cord shown to you"],
        photo: "whiteDouble",
      },
    ],
    process: "install",
    tip: "Room above the garage? Ask about an insulated door with a belt-drive opener. Whoever sleeps up there will thank you.",
    faqs: [
      { question: "Which door is best for an attached garage?", answer: "An insulated door is usually worth the money there. It is quieter, stiffer and keeps more cold out of the rooms beside and above the garage." },
      { question: "Can I add decorative hardware later?", answer: "Often, yes. Hinges and handles can usually be added to a door that suits them, like the ones on the white carriage door shown here." },
      { question: "Can you change two single doors to one double?", answer: "That is a structural change to the opening, so it depends on the framing and header. We can look at it and tell you what would be involved." },
    ],
    related: ["custom-garage-door-installation", "garage-door-installation", "smart-garage-door-opener-installation"],
  },
  {
    slug: "custom-garage-door-installation",
    title: "Custom Garage Door Installation",
    summary: "Wood looks, arched windows and unusual sizes, chosen piece by piece.",
    subtitle: "Wood looks, arched windows, decorative hardware and odd sizes, put together for your house.",
    metaDescription: "Custom garage door installation in Akron, Canton, Cleveland and Youngstown, Ohio. Wood looks, arched windows and special sizes. Call 330-459-6522.",
    tags: ["Wood look", "Arched windows", "Special sizes"],
    photo: "walnutPair",
    sections: [
      {
        title: "A pair that belongs together",
        body: "Two doors in different widths, one finish. The walnut look and arched windows match across both, so the red-sided garage reads as one design instead of two doors bought at different times.",
        points: ["Matching doors in different widths", "Wood-look finishes", "Arched, divided windows", "Trim to frame the opening"],
        photo: "walnutPair",
      },
      {
        title: "Choose the details",
        body: "Custom is mostly a list of small decisions: panel shape, window pattern, glass, color, hinges, handles. We go through them one at a time and keep the price in view, so there are no surprises at the end.",
        points: ["Panel and plank patterns", "Clear, frosted or divided glass", "Decorative hinges and handles", "Color or stain look"],
        photo: "walnutClose",
      },
      {
        title: "When standard sizes don't fit",
        body: "Older garages and additions often have openings no stock door will fill. We measure the width, height, headroom and side room, then order a door to suit instead of cutting your garage to suit a door.",
        points: ["Tall, wide or low openings", "Limited headroom", "Out-of-square frames", "Special track layouts"],
        photo: "carriageHardware",
      },
    ],
    process: "install",
    tip: "Save photos of three doors you love and one you hate. The one you hate is often the most useful.",
    faqs: [
      { question: "How long does a custom door take?", answer: "Custom doors are made to order, so allow more time than for a stock door. We give you the expected date with your quote." },
      { question: "Is a wood-look door hard to look after?", answer: "Wood-look finishes give you the grain without the sanding and staining that real wood needs. An occasional wash is usually enough." },
      { question: "Can you match a door I already have?", answer: "In many cases. Send us a photo and the size, and we will look for the closest match." },
    ],
    related: ["residential-garage-door-installation", "door-supplier", "garage-door-installation"],
  },
  {
    slug: "emergency-garage-door-repair",
    title: "Emergency Garage Door Repair",
    summary: "Car stuck inside or a door that won't close? Call any time.",
    subtitle: "Car stuck inside? Door won't close? Call 330-459-6522 at any hour.",
    metaDescription: "24/7 emergency garage door repair in Akron, Canton, Cleveland and Youngstown, Ohio. Stuck doors, snapped springs and doors that won't close. Call 330-459-6522.",
    tags: ["24/7", "Stuck doors", "Won't close"],
    photo: "springAndDrums",
    sections: [
      {
        title: "What counts as an emergency",
        body: "If the door is stopping you from leaving, or leaving your home open, that is an emergency. So is a door that has come off its track or is hanging by one cable. Don't wait for morning.",
        points: ["Car trapped in the garage", "Door stuck open", "Door off its track", "Broken spring or hanging cable"],
        photo: "springAndDrums",
      },
      {
        title: "Stay safe until we get there",
        body: "A garage door can weigh hundreds of pounds, and a failed spring means nothing is holding that weight. Keep children and pets out, unplug the opener and don't touch the springs, cables or bottom brackets.",
        points: ["Keep everyone clear of the door", "Unplug the opener", "Don't pull the release on an open door", "Never loosen springs or cables"],
        photo: "torsionSpring",
      },
      {
        title: "Same pricing manners at 2 a.m.",
        body: "An emergency is a bad time for surprises. You get the price before we start, just as you would on a Tuesday afternoon, and we explain what has to be done now and what can wait.",
        points: ["Price before work starts", "Urgent repairs first", "The rest can be booked for later", "The whole door checked for knock-on damage"],
        photo: "truck",
      },
    ],
    process: "emergency",
    tip: "Door stuck open? Don't pull the red cord. If a spring is broken, the door can drop.",
    faqs: [
      { question: "Are you really open all night?", answer: "Emergency service is available 24 hours a day, 7 days a week. Regular appointments run Monday to Saturday, with Sundays by special appointment." },
      { question: "Can I get my car out with a broken spring?", answer: "Don't try to force it. The door is far heavier than usual and can fall. Call us and we will open it safely." },
      { question: "The door won't close at night. What can I do?", answer: "Check that nothing is blocking the two small sensors near the floor and wipe their lenses. If it still won't close, call us." },
    ],
    related: ["24-hour-garage-door-assistance", "broken-garage-door-repair", "garage-door-spring-repair"],
  },
  {
    slug: "broken-garage-door-repair",
    title: "Broken Garage Door Repair",
    summary: "Off track, hanging crooked or not moving at all. We get it working again.",
    subtitle: "Off its track, hanging crooked or not moving at all: we work out what broke and get it running.",
    metaDescription: "Broken garage door repair in Akron, Canton, Cleveland and Youngstown, Ohio. Doors off track, crooked or not moving. Upfront pricing. Call 330-459-6522.",
    tags: ["Off track", "Crooked", "Won't move"],
    photo: "insideRaised",
    sections: [
      {
        title: "What broke, and why",
        body: "The symptom tells us a lot. A door that sits crooked has usually lost a cable. One that won't lift more than a few inches has probably lost a spring. An opener that hums while nothing moves may have a stripped gear.",
        points: ["Crooked: check the cables", "Too heavy: check the springs", "Humming: check the opener gear", "Jumping: check rollers and track"],
        photo: "insideRaised",
      },
      {
        title: "Back on track",
        body: "A door that has jumped its track shouldn't be pushed back by hand. We take the load off, reset the rollers, straighten or replace the damaged track and then find out what knocked it off.",
        points: ["Load secured first", "Rollers reset or replaced", "Track straightened or renewed", "The cause fixed as well"],
        photo: "curvedTracks",
      },
      {
        title: "Damaged but worth saving",
        body: "A bump from a car or a fallen branch looks worse than it often is. If the frame of the door is still sound, changing a section and some hardware can bring it back for far less than a new door.",
        points: ["Dents and cracked sections", "Bent hinges and brackets", "Broken window inserts", "Honest advice when it isn't worth it"],
        photo: "dentedPanel",
      },
    ],
    process: "repair",
    tip: "If the door is crooked, stop. Every extra press of the button bends something else.",
    faqs: [
      { question: "The opener runs but the door stays put. Why?", answer: "Often the door is disconnected from the opener, a spring has broken or a gear inside the unit has worn out. We can tell quickly by testing the door by hand." },
      { question: "Can a bent track be fixed?", answer: "A slight bend can sometimes be straightened. A creased or badly bent track should be replaced, because the rollers will keep catching on it." },
      { question: "I hit the door with my car. What now?", answer: "Don't run the opener. Take a few photos and call us. We will check the panels, track and springs and tell you what can be saved." },
    ],
    related: ["garage-door-panel-repair", "track-replacement-adjustment", "emergency-garage-door-repair"],
  },
  {
    slug: "garage-door-panel-repair",
    title: "Garage Door Panel Repair",
    summary: "Dented, cracked or warped sections repaired or swapped to match.",
    subtitle: "Dented, cracked or warped sections repaired, or replaced to match the rest of the door.",
    metaDescription: "Garage door panel repair and replacement in Akron, Canton, Cleveland and Youngstown, Ohio. Dents, cracks and warped sections. Call 330-459-6522.",
    tags: ["Dents", "Cracks", "Matching"],
    photo: "dentedPanel",
    sections: [
      {
        title: "Small dent or real damage?",
        body: "A shallow dent like this one is mostly about looks. A crease across a section, a crack at a hinge or a panel that has pulled away from its frame is different: it weakens the door every time it moves.",
        points: ["Dents and dings", "Creased or buckled sections", "Cracks around hinges", "Rust along the bottom edge"],
        photo: "dentedPanel",
      },
      {
        title: "Change one section, keep the door",
        body: "Most doors are built from four or five stacked sections. If the maker still produces yours, we can change the damaged one and leave the rest. The new section may look slightly fresher until the weather evens them out.",
        points: ["Section matched by make and style", "Hinges and rollers moved or renewed", "Struts added where needed", "Balance reset afterwards"],
        photo: "panelSections",
      },
      {
        title: "When panels are no longer made",
        body: "Doors go out of production. If there is no match, we tell you straight away and price a full replacement beside any repair that would still make sense.",
        points: ["Match checked before you pay", "Repair and replacement compared", "Styles close to your old door", "Old sections taken away"],
        photo: "beforeDoor",
      },
    ],
    process: "repair",
    tip: "Look for a sticker on the inside of the door or on the end of a section. The model number makes matching a panel much faster.",
    faqs: [
      { question: "Can you replace only one panel?", answer: "Yes, if the manufacturer still makes that section and the rest of the door is sound." },
      { question: "Will the new panel match?", answer: "The style will. The color can look a little newer at first if the old door has faded." },
      { question: "Does a dent stop the door from working?", answer: "A small one usually doesn't. If the door now shudders, sticks or gaps at the dent, have it checked before using it more." },
    ],
    related: ["broken-garage-door-repair", "hinges-panels-parts-replacement", "garage-door-installation"],
  },
  {
    slug: "garage-door-spring-repair",
    title: "Garage Door Spring Repair",
    summary: "Broken torsion and extension springs replaced with the right size.",
    subtitle: "Broken torsion and extension springs replaced safely, with springs sized for your door.",
    metaDescription: "Broken garage door spring repair in Akron, Canton, Cleveland and Youngstown, Ohio. Torsion and extension springs sized to your door. Call 330-459-6522.",
    tags: ["Torsion", "Extension", "Balance"],
    photo: "torsionSpring",
    sections: [
      {
        title: "The loud bang in the garage",
        body: "Springs do the lifting, not the opener. When one breaks it often goes off like a firecracker, and afterwards the door feels like it is bolted down. Look above the door: a gap of a few inches in the coil means the spring has snapped.",
        points: ["A loud bang from the garage", "A visible gap in the coil", "A door too heavy to lift", "An opener that strains and stops"],
        photo: "torsionSpring",
      },
      {
        title: "The right spring, not the nearest one",
        body: "Springs are matched to the door's weight and height. One that is too weak wears out the opener; one that is too strong won't let the door stay down. We measure and match before anything goes on the shaft.",
        points: ["Sized to weight and height", "Both springs changed when it makes sense", "Drums, bearings and cables checked", "Balance tested by hand"],
        photo: "springAndDrums",
      },
      {
        title: "Please don't do this one yourself",
        body: "We are all for home repairs, but not this. A wound torsion spring holds enough force to break an arm. It needs the right winding bars, the right order of steps and someone who has done it many times.",
        points: ["Proper winding tools", "Tension released safely", "Set screws and cones checked", "30 years of experience"],
        photo: "truck",
      },
    ],
    process: "repair",
    tip: "A little garage door lubricant on the coils a couple of times a year slows rust and quiets the door. Skip the WD-40.",
    faqs: [
      { question: "Should both springs be replaced together?", answer: "On a two-spring door, usually yes. They have done the same amount of work, so when one goes the other is often close behind." },
      { question: "How do I know if I have torsion or extension springs?", answer: "Torsion springs sit on a bar above the door. Extension springs run along the tracks on each side. Tell us which you see when you call." },
      { question: "Can I open the door with a broken spring?", answer: "No. The opener and cables would carry the full weight, which can break them or drop the door." },
    ],
    related: ["garage-door-cable-replacement", "emergency-garage-door-repair", "garage-door-maintenance"],
  },
  {
    slug: "garage-door-opener-repair",
    title: "Garage Door Opener Repair",
    summary: "Belt, chain and screw-drive openers that hum, stall, reverse or ignore the remote.",
    subtitle: "Humming, stalling, reversing or ignoring the remote: we repair belt, chain and screw-drive openers.",
    metaDescription: "Garage door opener repair in Akron, Canton, Cleveland and Youngstown, Ohio. Belt, chain and screw-drive units, sensors and remotes. Call 330-459-6522.",
    tags: ["Belt", "Chain", "Screw drive"],
    photo: "openerArm",
    sections: [
      {
        title: "What the opener is telling you",
        body: "Openers give good clues. A hum with no movement points to a worn gear or a failed capacitor. A door that starts down and comes back up is usually about the sensors. Total silence can be as simple as a tripped outlet.",
        points: ["Hums but doesn't move", "Reverses while closing", "Runs after the door stops", "Works from the wall, not the remote"],
        photo: "openerArm",
      },
      {
        title: "Repair it or replace it",
        body: "If the unit is under ten years old and one part has failed, a repair is usually the smart move. Older units, and any without a working safety reverse, are often better replaced. We give you both prices.",
        points: ["Gears, trolleys and carriages", "Capacitors and logic boards", "Sensors and wiring", "Chain, belt and screw drives"],
        photo: "chainRail",
      },
      {
        title: "Check the door first",
        body: "Many openers die young because the door is out of balance. The motor ends up lifting what the springs should. We test the door by hand before touching the opener, so a new part isn't wasted on an old problem.",
        points: ["Door balance tested", "Force and travel limits reset", "Sensors aligned and cleaned", "Remotes and keypads re-paired"],
        photo: "springAndDrums",
      },
    ],
    process: "opener",
    tip: "If the sensor light near the floor is blinking, wipe both lenses and check that they point at each other. That fixes more openers than you'd believe.",
    faqs: [
      { question: "How long does an opener last?", answer: "A good home opener typically lasts 10 to 15 years with regular use and an occasional tune-up." },
      { question: "Why does my door close and then open again?", answer: "The safety sensors may be blocked, dirty or out of line, or the travel limit may need adjusting. Both are quick to check." },
      { question: "Can you install an opener I bought myself?", answer: "In many cases, yes. Call with the model number and we will confirm." },
    ],
    related: ["smart-garage-door-opener-installation", "remote-controls-accessories", "garage-door-maintenance"],
    showOpenerBrands: true,
  },
  {
    slug: "smart-garage-door-opener-installation",
    title: "Smart Garage Door Opener Installation",
    summary: "Check, open and close the garage from your phone, set up before we leave.",
    subtitle: "Open, close and check your garage from your phone. Installed, connected and tested before we leave.",
    metaDescription: "Smart garage door opener installation in Akron, Canton, Cleveland and Youngstown, Ohio. Wi-Fi control, battery backup, quiet belt drives. Call 330-459-6522.",
    tags: ["Wi-Fi", "Phone app", "Battery backup"],
    photo: "chainRail",
    sections: [
      {
        title: "Did I close the garage?",
        body: "A smart opener answers that from anywhere. You can see whether the door is open, close it from your phone and get an alert when it moves. Handy for deliveries, teenagers and long drives.",
        points: ["Open and close by phone", "Alerts when the door moves", "Works with your home Wi-Fi", "Remotes and keypads still work"],
        photo: "chainRail",
      },
      {
        title: "More than an app",
        body: "New openers are also quieter and safer than the ones they replace. Belt drives run softly, a battery backup keeps the door working in a power cut and rolling codes make the remote much harder to copy.",
        points: ["Quiet belt-drive models", "Battery backup for outages", "Rolling-code security", "Better safety-reverse behavior"],
        photo: "openerArm",
      },
      {
        title: "Set up with you, not left in a box",
        body: "We mount the opener, balance the door to it, connect it to your Wi-Fi and pair your remotes and vehicles. Then you try it while we are still there to answer questions.",
        points: ["Old unit taken down", "App connected on your phone", "Remotes and cars programmed", "Sensors and reverse tested"],
        photo: "carriageDoorPlain",
      },
    ],
    process: "opener",
    tip: "Before we come, stand in the garage and check that your phone gets Wi-Fi. If it doesn't, the opener won't either.",
    faqs: [
      { question: "Can my current opener be made smart?", answer: "Many newer units accept an add-on controller. Tell us the make and model and we will let you know whether that is worth doing." },
      { question: "What happens if the internet goes down?", answer: "The remotes, keypad and wall button keep working. You only lose control from the phone until the connection is back." },
      { question: "Will it work during a power cut?", answer: "Models with a battery backup will. If that matters to you, ask us to include one in the quote." },
    ],
    related: ["garage-door-opener-repair", "remote-controls-accessories", "residential-garage-door-installation"],
    showOpenerBrands: true,
  },
  {
    slug: "garage-door-cable-replacement",
    title: "Garage Door Cable Replacement",
    summary: "Frayed, snapped or off-drum lift cables replaced as a matched set.",
    subtitle: "Frayed, snapped or off the drum: lift cables replaced as a pair and set level.",
    metaDescription: "Garage door cable replacement in Akron, Canton, Cleveland and Youngstown, Ohio. Frayed, snapped and off-drum cables. Call 330-459-6522.",
    tags: ["Frayed", "Snapped", "Off drum"],
    photo: "curvedTracks",
    sections: [
      {
        title: "Two thin cables, one heavy door",
        body: "The steel cables at each side connect the bottom of the door to the springs. They wear where they wrap the drum and rust near the floor, where water and road salt collect. A few broken strands is the warning.",
        points: ["Broken strands or fraying", "Rust near the bottom bracket", "A cable hanging loose", "A door that sits crooked"],
        photo: "curvedTracks",
      },
      {
        title: "Replaced as a matched pair",
        body: "If one cable has worn through, the other has done the same miles. We change both, so they stretch evenly and the door stays level from the first day.",
        points: ["Correct length and thickness", "Both sides changed together", "Drums and bearings inspected", "Bottom brackets checked for rust"],
        photo: "rollerHinge",
      },
      {
        title: "Why cables come off the drum",
        body: "A cable usually jumps because something else let go: a broken spring, an obstacle under the door or a track out of line. Putting it back without fixing that means it will happen again, so we look for the reason.",
        points: ["Spring tension checked", "Track alignment checked", "Slack taken up evenly", "Several full test cycles"],
        photo: "hingesInTrack",
      },
    ],
    process: "repair",
    tip: "Look at the bottom two inches of each cable with a flashlight. Rust and broken strands show up there first.",
    faqs: [
      { question: "Is a frayed cable dangerous?", answer: "Yes. It can snap without more warning and let one side of the door fall. Stop using the door until it has been replaced." },
      { question: "Can I put the cable back on the drum myself?", answer: "We strongly advise against it. The cable and the spring are under high tension even when the door is closed." },
      { question: "Do you replace the springs at the same time?", answer: "Only if they need it. We check them while we are there and show you what we see." },
    ],
    related: ["garage-door-spring-repair", "garage-door-roller-replacement", "garage-door-repair-service"],
  },
  {
    slug: "garage-door-roller-replacement",
    title: "Garage Door Roller Replacement",
    summary: "New rollers for doors that rattle, squeal, stick or jump.",
    subtitle: "New rollers for a door that rattles, squeals, sticks or jumps in the track.",
    metaDescription: "Garage door roller replacement in Akron, Canton, Cleveland and Youngstown, Ohio. Quieter nylon and steel rollers, hinges and track checks. Call 330-459-6522.",
    tags: ["Quiet", "Nylon", "Steel"],
    photo: "rollerHinge",
    sections: [
      {
        title: "The small part that makes the noise",
        body: "Rollers carry the door along its tracks thousands of times a year. When the bearings wear out they stop rolling and start dragging. That is the squeal you hear, and it wears the track as well.",
        points: ["Rattling or squealing", "Door shaking on the way up", "Wheels chipped or cracked", "Rollers that wobble on the stem"],
        photo: "rollerHinge",
      },
      {
        title: "Steel or nylon",
        body: "Steel rollers are tough and cost less. Nylon rollers with sealed bearings run much quieter and don't need oil on the wheel. For a garage under a bedroom, nylon is usually money well spent.",
        points: ["Nylon for quiet running", "Steel for hard use", "Sealed-bearing options", "Stem length matched to your hinges"],
        photo: "hingesInTrack",
      },
      {
        title: "Hinges and track at the same time",
        body: "With the rollers out, it is easy to see the hinges and track properly. We tighten what is loose, change hinges that have cracked and clear the track, so the new rollers have a clean run.",
        points: ["Cracked hinges replaced", "Track cleaned and aligned", "Loose bolts tightened", "Safe handling of bottom rollers"],
        photo: "verticalTrack",
      },
    ],
    process: "repair",
    tip: "Don't grease the tracks. It collects grit and makes the rollers slide instead of roll. Wipe the tracks clean instead.",
    faqs: [
      { question: "How often should rollers be replaced?", answer: "It depends on the roller and how often the door runs. If they are noisy, chipped or wobbling, it is time." },
      { question: "Will new rollers make my door quieter?", answer: "Usually, and often by a lot. If the noise comes from the opener or springs instead, we will tell you before changing anything." },
      { question: "Can I change the rollers myself?", answer: "Please leave the bottom ones alone. They sit in brackets attached to the lift cables, which are under tension." },
    ],
    related: ["garage-door-maintenance", "track-replacement-adjustment", "hinges-panels-parts-replacement"],
  },
  {
    slug: "garage-door-maintenance",
    title: "Garage Door Maintenance",
    summary: "A yearly tune-up that keeps the door quiet and catches small faults early.",
    subtitle: "A yearly tune-up keeps the door quiet, safe and off your list of worries.",
    metaDescription: "Garage door maintenance and tune-ups in Akron, Canton, Cleveland and Youngstown, Ohio. Tighten, lubricate, balance and safety test. Call 330-459-6522.",
    tags: ["Tune-up", "Lubrication", "Safety test"],
    photo: "insideServiced",
    sections: [
      {
        title: "Small adjustments, fewer breakdowns",
        body: "Every time the door moves, bolts work a little looser and grease gets a little drier. A tune-up resets all of that. It also gives us a look at the parts most likely to fail, before they pick a bad day to do it.",
        points: ["Hinges, brackets and track bolts", "Springs, rollers and bearings", "Weather seals", "Opener chain or belt tension"],
        photo: "insideServiced",
      },
      {
        title: "What we check",
        body: "We work through the same list every time. The spring balance and the safety reverse matter most: one protects your opener, the other protects whoever is standing under the door.",
        points: ["Spring tension and balance", "Cables, drums and brackets", "Photo-eye alignment", "Reverse on contact"],
        photo: "insideRaised",
      },
      {
        title: "Good timing for Northeast Ohio",
        body: "Fall is the best time for a tune-up here. Fresh lubricant and sound seals help the door through the cold months, when springs are most likely to break and doors freeze to the floor.",
        points: ["Ready before the first freeze", "Seals checked for gaps", "Salt and rust spotted early", "A clear report, no hard sell"],
        photo: "whiteDouble",
      },
    ],
    process: "care",
    tip: "Test the safety reverse once a month. Lay a roll of paper towels under the door and close it. It should touch the roll and go back up.",
    faqs: [
      { question: "How often should I book a tune-up?", answer: "Once a year suits most homes. A door that opens many times a day may need it more often." },
      { question: "What is included?", answer: "A visual inspection, tightening the hardware, lubricating the moving parts, and testing the spring balance, sensors and safety reverse." },
      { question: "What if you find something broken?", answer: "We show you, explain it and give you a price. A tune-up can't fix a part that has already failed, but it often finds one before it does." },
    ],
    related: ["garage-door-roller-replacement", "garage-door-spring-repair", "garage-door-service"],
  },
  {
    slug: "24-hour-garage-door-assistance",
    title: "24-Hour Garage Door Assistance",
    summary: "Someone to call at any hour, every day of the week.",
    subtitle: "Late night, early morning or holiday weekend: there is a number to call.",
    metaDescription: "24-hour garage door assistance in Akron, Canton, Cleveland and Youngstown, Ohio. Help by phone and emergency visits, day or night. Call 330-459-6522.",
    tags: ["Day", "Night", "Weekends"],
    photo: "truck",
    sections: [
      {
        title: "A person who knows doors",
        body: "Sometimes you need a visit. Sometimes you need someone to tell you whether it is safe to leave it until morning. Call and describe what you see, and we will help you work out which it is.",
        points: ["Call at any hour", "Advice on staying safe", "Emergency visits when needed", "A normal booking when it can wait"],
        photo: "truck",
      },
      {
        title: "Before work, after work, any time",
        body: "Doors tend to fail when they get used the most: on the way out in the morning and on the way home at night. Our emergency line covers both, and the hours in between.",
        points: ["Stuck before the morning commute", "Won't close at bedtime", "Broken on a weekend", "Shops that can't lock up"],
        photo: "blackDoor",
      },
      {
        title: "How our hours work",
        body: "Emergency service is on 24 hours a day, 7 days a week. Regular appointments run Monday to Saturday, and Sundays are available by special appointment.",
        points: ["Emergencies: 24/7", "Regular visits: Monday to Saturday", "Sundays: by special appointment", "Two phone numbers to reach us"],
        photo: "brownDoor",
      },
    ],
    process: "emergency",
    tip: "Save 330-459-6522 in your phone as \"Garage Door\" now. You won't want to search for it at midnight.",
    faqs: [
      { question: "What is the number to call at night?", answer: "Call 330-459-6522 at any hour. If you can't get through, try 234-367-9355." },
      { question: "Is this different from emergency repair?", answer: "It is the same company. This page is about reaching us at any hour; emergency repair is the visit that follows if you need one." },
      { question: "Can you help a business after hours?", answer: "Yes. If a commercial door won't close or lock, call us and tell us the type and size of the door." },
    ],
    related: ["emergency-garage-door-repair", "commercial-garage-doors", "broken-garage-door-repair"],
  },
];

/** Services from the client's written list that the Google profile does not name. */
export const MORE_SERVICES: Service[] = [
  {
    slug: "track-replacement-adjustment",
    title: "Track Replacement & Adjustments",
    summary: "Bent, loose or misaligned tracks straightened, reset or replaced.",
    subtitle: "Bent, loose or out-of-line tracks straightened, reset or replaced, so the door runs true.",
    metaDescription: "Garage door track replacement and adjustment in Akron, Canton, Cleveland and Youngstown, Ohio. Bent, loose and misaligned tracks. Call 330-459-6522.",
    tags: ["Alignment", "Bent track", "Off track"],
    photo: "verticalTrack",
    sections: [
      {
        title: "A straight path for a heavy door",
        body: "Tracks have to be plumb, parallel and firmly fixed. A small knock from a bumper or a bracket that has worked loose is enough to make the rollers bind, and the opener then drags the door through it.",
        points: ["Rubbing or scraping sounds", "Gaps between roller and track", "A door that sticks at one spot", "Loose or missing bolts"],
        photo: "verticalTrack",
      },
      {
        title: "Adjust or replace",
        body: "Tracks that are only out of line can be loosened, squared up and tightened again. A creased or flattened track is finished: rollers will catch on it however carefully it is bent back.",
        points: ["Tracks leveled and plumbed", "Brackets re-fixed to solid wood", "Damaged lengths replaced", "Low-headroom layouts"],
        photo: "rollerHinge",
      },
    ],
    process: "repair",
    tip: "Keep bikes and ladders from leaning on the tracks. It takes less weight than you'd think to push one out of line.",
    faqs: [
      { question: "Can I hammer a bent track straight?", answer: "It rarely ends well. The track must be straight and also the right distance from the door, and the door has to be secured while you work on it." },
      { question: "Why does my door stick in one place?", answer: "Usually a dent in the track, a worn roller or a loose bracket at that height. All three are quick to find with the door in hand." },
    ],
    related: ["garage-door-roller-replacement", "broken-garage-door-repair", "garage-door-maintenance"],
  },
  {
    slug: "remote-controls-accessories",
    title: "Remote Controls & Accessories",
    summary: "Remotes, keypads and wall controls supplied, programmed and fixed.",
    subtitle: "Remotes, keypads, wall buttons and in-car controls supplied, paired and working.",
    metaDescription: "Garage door remotes, keypads and accessories in Akron, Canton, Cleveland and Youngstown, Ohio. Supplied, programmed and repaired. Call 330-459-6522.",
    tags: ["Remotes", "Keypads", "In-car"],
    photo: "openerArm",
    sections: [
      {
        title: "Lost it, broke it or need another",
        body: "New driver in the house? Remote gone through the wash? We supply replacements that work with your opener and pair them for you, along with any built-in buttons in your vehicles.",
        points: ["Extra and replacement remotes", "Built-in vehicle buttons programmed", "Lost remotes erased from the opener", "Batteries and visor clips"],
        photo: "openerArm",
      },
      {
        title: "Keypads and wall controls",
        body: "A keypad by the door means no hidden key and no spare remote for the neighbor. We fit keypads, wall buttons and safety sensors, and fix the ones that have stopped answering.",
        points: ["Wireless outdoor keypads", "Wall buttons and light controls", "Safety sensors", "Codes set and changed"],
        photo: "chainRail",
      },
    ],
    process: "opener",
    tip: "Just moved in? Have the opener's memory cleared and your own remotes paired. You don't know who still has an old one.",
    faqs: [
      { question: "Will any remote work with my opener?", answer: "No. It depends on the brand, the age and the frequency. Tell us the opener's make and model and we will find one that fits." },
      { question: "My remote works only up close. Why?", answer: "Start with a new battery. After that, check that the opener's antenna wire hangs free. LED bulbs in the opener can cause interference too." },
    ],
    related: ["garage-door-opener-repair", "smart-garage-door-opener-installation", "garage-door-service"],
    showOpenerBrands: true,
  },
  {
    slug: "hinges-panels-parts-replacement",
    title: "Hinges, Panels & Other Parts",
    summary: "Hinges, brackets, seals, bearings and sections replaced as they wear.",
    subtitle: "Hinges, brackets, seals, bearings and door sections replaced one by one, as they wear.",
    metaDescription: "Garage door hinges, panels, seals and parts replaced in Akron, Canton, Cleveland and Youngstown, Ohio. Call Steel Valley at 330-459-6522.",
    tags: ["Hinges", "Seals", "Brackets"],
    photo: "hingesInTrack",
    sections: [
      {
        title: "Small steel, big job",
        body: "Hinges let the sections fold as the door goes round the curve. When one cracks, its neighbors take the strain and the panel starts to split. Changing a hinge is quick. Changing a panel is not.",
        points: ["Cracked or bent hinges", "Worn end and center bearings", "Loose or rusted brackets", "Pulled screws in door sections"],
        photo: "hingesInTrack",
      },
      {
        title: "Seals that keep the weather out",
        body: "If you can see daylight under the door, so can the mice. A new bottom seal and side seals keep out wind, water, leaves and visitors, and stop the door freezing to the slab as easily.",
        points: ["Bottom seals and retainers", "Side and top weatherstrip", "Threshold gaps", "Window inserts and trim"],
        photo: "panelSections",
      },
    ],
    process: "repair",
    tip: "Close the door on a sunny day and look from inside with the lights off. Any line of light is a gap in the seal.",
    faqs: [
      { question: "Can you replace one hinge?", answer: "Yes. We also check the ones beside it, because they have been carrying the extra load." },
      { question: "Do you carry parts for older doors?", answer: "Hinges, rollers, seals and bearings are standard on many doors, old and new. Panels depend on whether the maker still produces them." },
    ],
    related: ["garage-door-panel-repair", "garage-door-roller-replacement", "garage-door-maintenance"],
  },
  {
    slug: "commercial-garage-doors",
    title: "Commercial Garage Doors",
    summary: "Repairs and new doors for shops, garages and other business buildings.",
    subtitle: "Garage door repair and installation for businesses that can't wait around for a stuck door.",
    metaDescription: "Commercial garage door repair and installation in Akron, Canton, Cleveland and Youngstown, Ohio. 24/7 emergency service. Call 330-459-6522.",
    tags: ["Business", "Repair", "24/7"],
    photo: "insideRaised",
    sections: [
      {
        title: "When the door is your business",
        body: "A door that won't open keeps the day's work inside. One that won't close keeps you there after hours. We take commercial calls day and night, and tell you up front what it will cost to get moving.",
        points: ["Springs and cables", "Tracks and rollers", "Openers and controls", "24/7 emergency calls"],
        photo: "insideRaised",
      },
      {
        title: "Planned around your hours",
        body: "Maintenance and replacements are easier when nobody is waiting to drive through. Tell us when the building is quiet and we will work out a time that keeps you open.",
        points: ["Visits Monday to Saturday", "Sundays by special appointment", "Regular tune-ups", "Upfront pricing"],
        photo: "detachedGarage",
      },
    ],
    process: "repair",
    tip: "Count how many times your door opens in a day and tell us. It decides which springs you should have.",
    faqs: [
      { question: "What commercial doors do you work on?", answer: "Call with the type, size and a photo of the door if you can, and we will tell you whether we can help." },
      { question: "Can you come after closing time?", answer: "Emergency service is available 24/7. For planned work, tell us your quiet hours and we will do our best to fit them." },
    ],
    related: ["emergency-garage-door-repair", "garage-door-maintenance", "24-hour-garage-door-assistance"],
  },
];

export const ALL_SERVICES: Service[] = [...CORE_SERVICES, ...MORE_SERVICES];

/** The client's own "Services Offered" list, word for word, with the page that covers each one. */
export const SERVICES_OFFERED: { label: string; slug: string }[] = [
  { label: "Garage Door Sales & Installation", slug: "garage-door-installation" },
  { label: "Garage Door Opener Repair & Replacement", slug: "garage-door-opener-repair" },
  { label: "Broken Spring Replacement", slug: "garage-door-spring-repair" },
  { label: "Broken Cable Replacement", slug: "garage-door-cable-replacement" },
  { label: "Remote Controls & Accessories", slug: "remote-controls-accessories" },
  { label: "Damaged Garage Door Repair", slug: "broken-garage-door-repair" },
  { label: "Track Replacement & Adjustments", slug: "track-replacement-adjustment" },
  { label: "Hinges, Panels, and Other Garage Door Parts Replacement", slug: "hinges-panels-parts-replacement" },
];

const bySlug = new Map(ALL_SERVICES.map((service) => [service.slug, service]));

export const findService = (slug: string) => bySlug.get(slug);

/** Resolves slugs written in content files; an unknown one is a content bug, so fail the build. */
export function servicesBySlug(slugs: string[]): Service[] {
  return slugs.map((slug) => {
    const service = bySlug.get(slug);
    if (!service) throw new Error(`Unknown service slug in content: "${slug}"`);
    return service;
  });
}
