import type { StaticImageData } from "next/image";
// import type { SocialLinks } from "@/data/site";

/* ==========================================================
   "View full team" content.
   The two founders (from site.ts) are shown first, then everyone listed here.
   ========================================================== */

export type Person = {
  name: string;
  role: string;
  /** One short line under the role (optional) */
  note?: string;
  /** Photo (optional). Without a photo, a circle with initials is shown. */
  photo?: StaticImageData;
  /** Social links (optional). Any missing link is simply not shown. */
  // social?: SocialLinks;
};

/** Short line shown under each founder in the full-team view (key = the founder's name). */
export const founderNotes: Record<string, string> = {
  "SM Assam": "Leads strategy and client relationships.",
  "Izrar Shahzad": "Designs how your product is built and scaled.",
};

/**
 * TO ADD A TEAM MEMBER: copy one block below and edit it.
 * To use a photo:
 *   1. put the image in  src/assets/  (for example ali.jpg)
 *   2. add at the top of this file:   import ali from "@/assets/ali.jpg";
 *   3. add inside the member:         photo: ali,
 *
 * These four are placeholders. Replace them with your real team.
 */
export const moreTeam: Person[] = [
  { name: "Muhammad Ali", role: "Frontend Developer", note: "Builds fast, accessible interfaces." },
  // { name: "Team Member 2", role: "UI/UX Designer", note: "Designs clear, friendly products." },
  // { name: "Team Member 3", role: "Mobile App Developer", note: "Ships apps for iOS and Android." },
  // { name: "Team Member 4", role: "AI Engineer", note: "Adds smart features and automation." },
];
