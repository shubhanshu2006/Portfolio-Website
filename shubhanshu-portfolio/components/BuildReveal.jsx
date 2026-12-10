import { useId, useRef, useState } from "react";
import { ArrowUpRight, CornerDownLeft, BriefcaseBusiness, Lightbulb } from "lucide-react";
import "./build-reveal.css";

function ProductExample({ kind, stage }) {
  switch (kind) {
    case "radar":
      return <>
        <small>Company careers page</small>
        <div className="mini-listing"><BriefcaseBusiness size={18} /><b>Frontend Engineer</b></div>
        <span className="mini-detail">Engineering - Full time</span>
        <span className="mini-status">{["Source connected", "New opening detected", "Added to the job feed"][stage]}</span>
      </>;
    case "wave": {
      const lines = [
        ["Interviewer", "How would you speed up a slow API?"],
        ["Candidate", "I'd measure database query time first."],
        ["Interviewer", "Which query would you investigate?"],
      ];
      return <>
        <small>Technical interview</small>
        <div className="mini-chat" data-speaker={stage === 1 ? "candidate" : "interviewer"}>
          <b>{lines[stage][0]}</b><span>{lines[stage][1]}</span>
        </div>
      </>;
    }
    case "parcel":
      return <>
        <small>Land acquisition map</small>
        <svg className="mini-map" viewBox="0 0 160 76" aria-label="Parcel 12 on a land map" role="img">
          <path className="map-road" d="M-8 71Q39 36 77 46T171 5" />
          <path className="map-lots" d="M0 17 32 23 49 0M32 23 46 41 20 64M66 76 76 48M104 0l-6 14 20 18 42-8M117 76l-4-28 47 5" />
          <path className="map-parcel" data-selected={stage > 0} d="m43 23 19-16 34 8 9 19-25 10-26-5Z" />
          <text x="74" y="30" textAnchor="middle">12</text>
        </svg>
        <span className="mini-status">{["Parcel 12 located", "Boundary selected", "Acquisition stage - Proposal"][stage]}</span>
      </>;
    case "route":
      return <>
        <small>Citizen complaint</small>
        <div className="mini-listing"><Lightbulb size={18} /><b>Broken streetlight</b></div>
        <dl className="mini-ticket">
          <dt>{["Location", "Assigned to", "Case status"][stage]}</dt>
          <dd>{["Market Road", "Street lighting team", "Repair in progress"][stage]}</dd>
        </dl>
      </>;
  }
}

export default function BuildReveal({ project, children }) {
  const { diagram, heading, steps } = project.build;
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState(0);
  const noteId = useId();
  const toggle = useRef(null);
  return (
    <div className="build-preview" data-diagram={diagram} data-open={open}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current.focus();
        }
      }}>
      <div className="build-shot" inert={open}>{children}</div>
      <button className="build-toggle" type="button" ref={toggle}
        aria-label={(open ? "Back to preview" : "Behind the build") + " — " + project.title}
        aria-expanded={open} aria-controls={noteId} onClick={() => {
          if (!open) setStage(0);
          setOpen(!open);
        }}>
        <span className="build-stack" aria-hidden="true"><i /><i /><i /></span>
        <span className="build-toggle-label">{open ? "Back to preview" : "Behind the build"}</span>
        {open ? <CornerDownLeft size={14} /> : <ArrowUpRight size={15} />}
      </button>
      <section className="build-sheet" id={noteId} aria-label={project.title + " workflow"} inert={!open}>
        <div className="build-plate"><ProductExample kind={diagram} stage={stage} /></div>
        <div className="build-note">
          <span className="build-context">{heading}</span>
          <div aria-live="polite" aria-atomic="true">
            <strong>{steps[stage][1]}</strong>
            <p>{steps[stage][2]}</p>
          </div>
        </div>
        <div className="build-steps" role="group" aria-label="Explore workflow stages">
          {steps.map(([label], i) => (
            <button type="button" key={label} aria-pressed={stage === i} onClick={() => setStage(i)}>
              {label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
