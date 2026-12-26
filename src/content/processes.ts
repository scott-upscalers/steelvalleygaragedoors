import type { Step } from "./types";

/** The four-step "how it works" tabs, by type of visit. */
export const PROCESSES = {
  repair: [
    { title: "Call", body: "Tell us what the door is doing: the noise, the gap, the side that hangs low. That helps us bring the right parts." },
    { title: "Inspect", body: "We check the whole system, not only the part that failed, so the real cause gets found." },
    { title: "Quote", body: "You get a clear price and your options before any work starts. Repair or replace, the decision is yours." },
    { title: "Fix and test", body: "We make the repair, balance the door, test the safety reverse and run it with you before we go." },
  ],
  install: [
    { title: "Talk", body: "We go through style, windows, insulation and budget, and look at how you use the garage." },
    { title: "Measure", body: "We measure the opening, headroom and side room, and check the framing, so the door fits the first time." },
    { title: "Install", body: "The old door comes down and goes away with us. The new door, tracks and springs go up as a matched set." },
    { title: "Balance and hand over", body: "We balance the door, set the opener to it, test the safety features and show you how everything works." },
  ],
  opener: [
    { title: "Describe", body: "Give us the make and model if you can, and what happens when you press the button." },
    { title: "Diagnose", body: "We test the door by hand first. A door that is out of balance will wear out any opener you put on it." },
    { title: "Choose", body: "Repair the unit you have or fit a new one. We price both when both make sense." },
    { title: "Program and test", body: "We set the travel limits, pair your remotes and vehicles, and test the sensors and the reverse." },
  ],
  emergency: [
    { title: "Call any hour", body: "Ring 330-459-6522, day or night. Tell us if a car is stuck, or if the door is open and will not close." },
    { title: "Make it safe", body: "Keep people clear and leave the door alone. We secure it first, before anything else." },
    { title: "Repair", body: "You get the price up front, then we fix what failed." },
    { title: "Check the rest", body: "One broken part often strains another. We check springs, cables and opener so you are not calling again tomorrow." },
  ],
  care: [
    { title: "Look", body: "We watch and listen to the door through a full cycle and note what is worn, loose or out of line." },
    { title: "Tighten and lubricate", body: "Brackets, hinges and track bolts get tightened. Springs, rollers and bearings get lubricated." },
    { title: "Balance and test", body: "We test the spring balance, the photo-eye sensors and the safety reverse." },
    { title: "Report", body: "You hear what is fine, what is wearing and what can wait. No pressure to buy anything." },
  ],
} satisfies Record<string, Step[]>;

export type ProcessKey = keyof typeof PROCESSES;
