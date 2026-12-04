"use client";

import { useRef, useState } from "react";
import { team } from "@/data/site";
import { btnGhost, btnPrimary, h2, sectionPad } from "@/lib/ui";
import Container from "./Container";
import FullTeam from "./FullTeam";
import TeamCard, { SliceClipDefs } from "./TeamCard";

export default function Team() {
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  function toggle() {
    setShowAll((value) => !value);
    // After the view changes, bring the top of the section back into view
    requestAnimationFrame(() => sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  return (
    <section id="team" ref={sectionRef} className={sectionPad}>
      <Container>
        <div className="mb-10 max-w-152 lg:mb-14">
          <h2 className={h2}>{showAll ? "Meet the full team" : "The people behind DevFox"}</h2>
          <p className="mt-4 text-[1.1rem]">
            {showAll
              ? "Developers, designers and engineers who treat every project as if it were their own."
              : "You will speak to the founders directly, from your first message to the final handover."}
          </p>
        </div>

        <div id="team-panel">
          {showAll ? (
            <FullTeam />
          ) : (
            <>
              <SliceClipDefs />
              <div className="grid gap-6 lg:grid-cols-2">
                {team.map((member) => (
                  <TeamCard key={member.name} member={member} />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={toggle}
            aria-expanded={showAll}
            aria-controls="team-panel"
            className={showAll ? btnGhost : btnPrimary}
          >
            {showAll ? "Back to founders" : "View full team"}
          </button>
        </div>
      </Container>
    </section>
  );
}
