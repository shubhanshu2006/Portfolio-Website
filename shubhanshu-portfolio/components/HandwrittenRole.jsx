import "./handwritten-role.css";

// Single-line pen paths share a baseline at y=29 and connect at x=advance.
const letters = {
  F: [20, "M1 29 Q5 32 8 21 L14 4 M3 9 Q6 3 15 4 Q22 6 25 2 M4 18 Q12 14 19 16"],
  u: [17, "M0 24 Q4 21 7 17 C5 22 1 30 6 29 Q11 28 15 17 C12 25 10 33 17 24"],
  l: [10, "M0 24 C8 17 15 2 10 3 C5 5 0 23 3 28 Q5 32 10 24"],
  "-": [16, "M3 22 Q8 21 13 21"],
  S: [22, "M19 12 C29 0 13 0 8 8 C1 17 23 15 17 25 C12 34 -2 31 1 25 Q3 22 7 22"],
  t: [12, "M0 24 Q7 16 12 7 C7 16 0 31 6 29 Q9 28 12 24 M3 15 Q9 14 15 14"],
  a: [16, "M0 24 C4 17 9 15 12 19 C8 15 2 21 2 27 C2 32 9 29 14 17 C11 24 9 32 16 24"],
  c: [13, "M0 24 C5 16 12 15 11 20 C10 16 4 18 3 25 C2 32 9 29 13 24"],
  k: [17, "M0 24 C8 17 15 2 11 3 C7 4 3 18 1 29 M3 25 C10 14 18 15 12 21 Q9 24 5 24 C11 24 9 36 17 24"],
  D: [25, "M1 29 C6 30 8 20 14 5 M3 10 C7 1 25 0 24 13 C24 24 11 34 3 28 Q1 25 6 23"],
  e: [12, "M0 24 C8 24 12 17 8 17 C3 17 0 26 4 29 Q8 31 12 24"],
  v: [15, "M0 24 Q4 18 6 17 C5 22 1 33 7 29 C13 25 17 15 13 17 Q10 22 15 24"],
  o: [15, "M0 24 C5 16 11 16 12 20 C11 15 4 18 3 24 C1 32 9 31 12 24 Q15 17 11 18 C8 21 11 26 15 24"],
  p: [16, "M0 24 Q5 19 8 15 L0 39 M5 25 C11 14 18 15 14 23 Q10 32 6 28 Q10 32 16 24"],
  r: [13, "M0 24 C6 19 8 13 5 15 C2 18 6 20 10 18 C7 23 5 32 13 24"],
};

const title = "Full-Stack Developer";
let width = 0;
const strokes = Array.from(title).flatMap((letter) => {
  const x = width;
  if (letter === " ") {
    width += 10;
    return [];
  }
  const [advance, path] = letters[letter];
  width += advance;
  return [{ x, path }];
});

export default function HandwrittenRole() {
  return (
    <p className="role handwritten-role">
      <span className="sr-only">{title}</span>
      <svg aria-hidden="true" viewBox={`-2 0 ${width + 5} 43`} fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {strokes.map(({ x, path }, index) => (
          <path key={x} d={path} transform={`translate(${x})`} pathLength="1"
            style={{ "--pen-delay": `${160 + index * 105}ms` }} />
        ))}
      </svg>
    </p>
  );
}
