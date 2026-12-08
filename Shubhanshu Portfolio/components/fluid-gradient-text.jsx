"use client";

import "./fluid-gradient-text.css";

function followPointer(event) {
  const wordmark = event.currentTarget;
  const bounds = wordmark.getBoundingClientRect();
  wordmark.style.setProperty("--fluid-x", ((event.clientX - bounds.left) / bounds.width) * 100 + "%");
  wordmark.style.setProperty("--fluid-y", ((event.clientY - bounds.top) / bounds.height) * 100 + "%");
}

function settle(event) {
  event.currentTarget.style.removeProperty("--fluid-x");
  event.currentTarget.style.removeProperty("--fluid-y");
}

export function FluidGradientText({ text }) {
  return (
    <p
      className="fluid-wordmark"
      onPointerMove={followPointer}
      onPointerDown={followPointer}
      onPointerLeave={settle}
      onPointerCancel={settle}
      onPointerUp={(event) => { if (event.pointerType !== "mouse") settle(event); }}
    >
      {text}
    </p>
  );
}
