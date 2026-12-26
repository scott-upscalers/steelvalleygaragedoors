import type { PhotoKey } from "./photos";

/** One text-and-photo row on a service or area page. */
export type DetailSection = { title: string; body: string; points: string[]; photo: PhotoKey };

export type Faq = { question: string; answer: string };

export type Step = { title: string; body: string };
