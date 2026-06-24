import { PARTNERS_SECTIONS } from "./partners.content";

export const RESELLERS_SECTIONS = PARTNERS_SECTIONS.filter(
  (section) => section.id === "resellers"
);
