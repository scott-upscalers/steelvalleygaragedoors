import { Fragment } from "react";
import BusinessName from "./BusinessName";

const NAME_PATTERN = /(steel valley(?: garage doors?(?: services?(?: llc)?)?)?)/i;

/** Plain content text, with each mention of the business linked to its Google profile. */
export default function LinkedText({ children }: { children: string }) {
  // Splitting on a pattern with one capture group puts the matches at odd positions.
  return children
    .split(NAME_PATTERN)
    .map((part, i) => (i % 2 ? <BusinessName key={i}>{part}</BusinessName> : <Fragment key={i}>{part}</Fragment>));
}
