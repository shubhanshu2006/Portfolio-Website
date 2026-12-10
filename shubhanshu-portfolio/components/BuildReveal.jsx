import { useId, useRef, useState } from "react";
import { ArrowDownLeft, Layers2, Undo2 } from "lucide-react";
import "./build-reveal.css";

const levels = [8, 14, 22, 12, 36, 62, 41, 19, 34, 75, 51, 27, 16, 38, 59, 28, 14, 8];

function Diagram({ kind }) {
  let drawing;
  switch (kind) {
    case "radar":
      drawing = <>
        <g className="diagram-guide">
          {[20, 40, 60].map(r => <circle key={r} cx="90" cy="76" r={r} />)}
          <path d="M18 76h144M90 6v140" />
        </g>
        <path className="radar-sector" d="M90 76 90 16A60 60 0 0 1 138 40Z" />
        <path className="ink-line" pathLength="1" d="m90 76 48-36" />
        <circle className="diagram-dot" cx="122" cy="52" r="4" />
        <circle cx="122" cy="52" r="9" />
      </>;
      break;
    case "wave":
      drawing = <>
        <path className="diagram-guide" d="M8 46h165M8 76h165M8 106h165" />
        {levels.map((height, i) => <path key={i} className="wave-bar"
          style={{ animationDelay: (100 + i * 18) + "ms" }}
          d={`M${14 + i * 9} ${76 - height / 2}v${height}`} />)}
      </>;
      break;
    case "parcel":
      drawing = <>
        <path className="diagram-guide" d="m0 24 42 18 23-33 53 9 62-12M42 42 18 81 0 70m18 11 28 28-21 41m21-41 50 12 17 29m-17-29 21-34 63 24m-63-24 16-39 47 18m-47-18-15-30M65 9l-3-9" />
        <path className="ink-line parcel-shape" pathLength="1" d="m42 42 42-13 30 18-10 35-32 14-33-20Z" />
        <circle className="diagram-dot" cx="76" cy="62" r="4" />
      </>;
      break;
    case "route":
      drawing = <>
        <path className="diagram-guide" d="M28 74h43q12 0 12-12V39q0-12 12-12h49M83 74v36q0 12 12 12h49" />
        <path className="ink-line" pathLength="1" d="M28 74h119" />
        {[27, 74, 122].map(y => <rect key={y} x="144" y={y-7} width="14" height="14" rx="3" />)}
        <path className="route-junction" d="m83 63 11 11-11 11-11-11Z" />
        <circle className="diagram-dot" cx="28" cy="74" r="5" />
      </>;
  }
  return <svg viewBox="0 0 180 150" aria-hidden="true" focusable="false">{drawing}</svg>;
}

export default function BuildReveal({ project, children }) {
  const { diagram, heading, description } = project.build;
  const [open, setOpen] = useState(false);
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
      <div className="build-sheet" id={noteId} aria-hidden={!open}>
        <div className="build-plate"><Diagram kind={diagram} /></div>
        <div className="build-note">
          <strong>{heading}</strong>
          <p>{description}</p>
        </div>
      </div>
      <button className="build-toggle" type="button" ref={toggle}
        aria-label={(open ? "Back to preview" : "Behind the build") + " — " + project.title}
        aria-expanded={open} aria-controls={noteId} onClick={() => setOpen(!open)}>
        {open ? <Undo2 size={15} /> : <Layers2 size={15} />}
        {open ? "Back to preview" : "Behind the build"}
        <ArrowDownLeft size={13} className="build-arrow" />
      </button>
    </div>
  );
}
