const colors = {
  React: "#31adc9",
  TypeScript: "#458ace",
  "Node.js": "#69a957",
  PostgreSQL: "#6795b4",
  Python: "#6298c2",
  TailwindCSS: "#25aacf",
  "Redux Toolkit": "#a17ad6",
  MongoDB: "#55a96b",
  Git: "#e56d50",
  JavaScript: "#d4ae32",
  Docker: "#359dd6",
  RabbitMQ: "#e37b35",
  Redis: "#d95b50",
  "VS Code": "#449dd0",
  Postman: "#ef7950",
};

export function skillColor(name) {
  return colors[name] || "currentColor";
}

export default function SkillMark({ name, size = 32 }) {
  const id = name
    .toLowerCase()
    .replace(/\+\+/g, "pp")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      style={{ color: skillColor(name) }}
    >
      <use href={"/icons/skills.svg#" + id} />
    </svg>
  );
}
