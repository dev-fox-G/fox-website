import Image from "next/image";
import { team } from "@/data/site";
import { founderNotes, moreTeam, type Person } from "@/data/moreTeam";
import SocialLinks from "./SocialLinks";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

/** Founders first (taken from site.ts), then everyone from moreTeam.ts. */
const everyone: Person[] = [
  ...team.map((member) => ({
    name: member.name,
    role: member.role,
    note: founderNotes[member.name],
    photo: member.photo,
    social: member.social,
  })),
  ...moreTeam,
];

export default function FullTeam() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {everyone.map((person, index) => (
        <li
          key={`${person.name}-${index}`}
          className="flex flex-col items-center rounded-[20px] border border-line bg-white p-7 text-center shadow-[0_1px_2px_rgba(21,25,52,0.04),0_14px_34px_-18px_rgba(21,25,52,0.14)] motion-safe:animate-rise"
          style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
        >
          {/* Round photo with a brand-colour ring */}
          <div className="size-[156px] rounded-full bg-[linear-gradient(135deg,#2D6CF6,#9440E8)] p-[3px]">
            <div className="size-full overflow-hidden rounded-full bg-white p-1">
              {person.photo ? (
                <Image
                  src={person.photo}
                  alt={person.name}
                  sizes="156px"
                  className="size-full rounded-full object-cover object-[50%_22%]"
                />
              ) : (
                <div
                  className="grid size-full place-items-center rounded-full bg-[#ECEDFD] font-head text-[2.6rem] font-bold text-brand"
                  aria-hidden="true"
                >
                  {initials(person.name)}
                </div>
              )}
            </div>
          </div>

          <h3 className="mt-5 text-[1.3rem] font-semibold">{person.name}</h3>
          <p className="mt-1 font-semibold text-brand">{person.role}</p>
          {person.note && <p className="mt-3 text-[0.97rem]">{person.note}</p>}

          /* {person.social && (
            <div className="mt-3">
              <SocialLinks links={person.social} who={person.name} plain className="mt-0! justify-center" />
            </div>
          )} */
        </li>
      ))}
    </ul>
  );
}
