import {
  siBrevo,
  siClerk,
  siExpress,
  siJavascript,
  siLangchain,
  siLanggraph,
  siMaplibre,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siRazorpay,
  siReact,
  siRedis,
  siSupabase,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import SkillMark from "./SkillMark";

const brandLogos = {
  "Next.js": siNextdotjs,
  NextJs: siNextdotjs,
  React: siReact,
  TypeScript: siTypescript,
  "Node.js": siNodedotjs,
  NodeJs: siNodedotjs,
  Express: siExpress,
  "Express.js": siExpress,
  PostgreSQL: siPostgresql,
  PostGIS: siPostgresql,
  Redis: siRedis,
  Clerk: siClerk,
  Brevo: siBrevo,
  LangGraph: siLanggraph,
  LangChain: siLangchain,
  Razorpay: siRazorpay,
  "TailwindCSS": siTailwindcss,
  Prisma: siPrisma,
  MapLibre: siMaplibre,
  Supabase: siSupabase,
  MongoDB: siMongodb,
  JavaScript: siJavascript,
};

const localLogos = {
  BullMQ: "BullMQ",
  Groq: "Groq",
  "AWS S3": "AWS",
};

export default function TechnologyLogo({ name }) {
  const brand = brandLogos[name];
  if (brand) {
    return (
      <svg
        className="technology-logo"
        aria-hidden="true"
        viewBox="0 0 24 24"
        style={{ color: `#${brand.hex}` }}
      >
        <path d={brand.path} />
      </svg>
    );
  }

  const localName = localLogos[name];
  if (localName) {
    return <SkillMark name={localName} size={14} />;
  }

  return (
    <span className="technology-logo technology-logo-fallback" aria-hidden="true">
      {name.charAt(0)}
    </span>
  );
}
