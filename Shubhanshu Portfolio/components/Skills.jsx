"use client";
import { useState } from "react";
import {
  ArrowRight,
  Layers,
  Server,
  Database,
  Bot,
  Terminal,
  Cloud,
  Network,
  Users,
} from "lucide-react";
import { skills } from "../lib/content";
import SkillMark, { skillColor } from "./SkillMark";

const groups = Object.keys(skills);
const icons = [Layers, Server, Database, Bot, Terminal, Cloud, Network, Users];
const descriptions = {
  "Frontend Development":
    "Building fast, accessible interfaces with modern frontend tools.",
  "Backend Development":
    "Designing reliable APIs and services that scale with the product.",
  "Databases & Tools":
    "Working with data stores and tools that keep development moving.",
  "Gen AI & Agentic AI":
    "Connecting language models, retrieval, and useful agent workflows.",
  "Programming Languages":
    "The languages I use to solve problems and build applications.",
  "DevOps and Cloud":
    "Automating delivery and running dependable cloud infrastructure.",
  "Distributed Systems":
    "Building event-driven systems for real-time, resilient applications.",
  "Soft Skills":
    "Bringing clear communication and thoughtful collaboration to every team.",
};

// Each tool has a short role for its tile and a concrete example for its detail view.
const uses = {
  React: [
    "UI components",
    "Compose interactive screens from reusable components and local state.",
  ],
  "Next.js": [
    "Application framework",
    "Render pages on the server and stream content as it becomes ready.",
  ],
  TailwindCSS: [
    "Interface styling",
    "Build responsive layouts with utility classes and shared design tokens.",
  ],
  "shadcn/ui": [
    "Component primitives",
    "Adapt accessible form controls and dialogs to a product?s visual language.",
  ],
  "Framer Motion": [
    "Interface motion",
    "Coordinate transitions between interface states and layouts.",
  ],
  "Redux Toolkit": [
    "Shared state",
    "Keep application state predictable with slices and explicit actions.",
  ],
  "Node.js": [
    "Server runtime",
    "Run asynchronous application logic and handle concurrent requests.",
  ],
  "Express.js": [
    "HTTP routing",
    "Organize API endpoints, validation, and middleware.",
  ],
  "REST API": [
    "Resource endpoints",
    "Model resources with clear request methods and response codes.",
  ],
  "JWT Authentication": [
    "Access control",
    "Verify signed tokens before handling protected requests.",
  ],
  "Web Sockets": [
    "Live connections",
    "Push updates over an open connection as events occur.",
  ],
  "Socket.io": [
    "Realtime events",
    "Route messages to connected clients through named events and rooms.",
  ],
  SQL: [
    "Data queries",
    "Join, aggregate, and filter records to answer application queries.",
  ],
  PostgreSQL: [
    "Relational storage",
    "Keep related records consistent with transactions and constraints.",
  ],
  MongoDB: [
    "Document storage",
    "Model related data together in documents that suit the read pattern.",
  ],
  "VS Code": [
    "Development editor",
    "Trace a request through source files, breakpoints, and the debugger.",
  ],
  Git: [
    "Version control",
    "Keep changes reviewable with focused commits and feature branches.",
  ],
  GitHub: [
    "Code collaboration",
    "Review changes in pull requests before merging them.",
  ],
  Postman: [
    "API testing",
    "Exercise endpoints with saved requests and inspect their responses.",
  ],
  LangChain: [
    "Model integration",
    "Connect a language model to prompts, retrieval, and tools.",
  ],
  LangGraph: [
    "Agent workflows",
    "Represent a stateful workflow as steps with explicit transitions.",
  ],
  OpenAI: [
    "Model APIs",
    "Connect language and reasoning capabilities to application features.",
  ],
  Groq: [
    "Model inference",
    "Stream model responses into latency-sensitive interfaces.",
  ],
  "AI Agents": [
    "Tool use",
    "Let a model choose among bounded tools to complete a task.",
  ],
  "RAG & Workflows": [
    "Grounded answers",
    "Retrieve relevant passages before generating a response.",
  ],
  "Hugging Face": [
    "Model tooling",
    "Explore pretrained models and evaluate them for a specific task.",
  ],
  JavaScript: [
    "Web development",
    "Connect browser interactions to application state and network requests.",
  ],
  TypeScript: [
    "Type safety",
    "Capture API contracts in types and catch incompatible changes during development.",
  ],
  Python: [
    "Scripting",
    "Transform data and automate repeatable tasks with small scripts.",
  ],
  "C++": [
    "Algorithms",
    "Implement data structures with explicit control over memory and performance.",
  ],
  Docker: [
    "Containers",
    "Package an application and its dependencies into one reproducible image.",
  ],
  "GitHub Actions": [
    "Delivery automation",
    "Run checks on pull requests and automate builds when code changes.",
  ],
  AWS: [
    "Cloud infrastructure",
    "Connect application services to managed cloud compute and storage.",
  ],
  RabbitMQ: [
    "Message delivery",
    "Decouple producers and consumers with queues and acknowledgements.",
  ],
  BullMQ: [
    "Background jobs",
    "Move slow tasks out of the request path and retry failed jobs.",
  ],
  Redis: [
    "In-memory data",
    "Serve frequently requested values from a low-latency cache.",
  ],
  WebRTC: [
    "Peer connections",
    "Exchange audio, video, or application data directly between peers.",
  ],
  "Team Leadership": [
    "Coordination",
    "Break a shared goal into clear responsibilities and next steps.",
  ],
  Communication: [
    "Technical clarity",
    "Explain decisions and trade-offs in terms the team can act on.",
  ],
  Teamwork: [
    "Collaboration",
    "Share context, review changes, and resolve blockers together.",
  ],
};

export default function Skills() {
  const [active, setActive] = useState(groups[0]);
  const [selected, setSelected] = useState(skills[groups[0]][0]);
  const ActiveIcon = icons[groups.indexOf(active)];
  const [titleLead, ...titleRest] = active.split(" ");

  return (
    <section className="wrap chapter" id="skills">
      <div className="section-head">
        <h2>
          Technical <em>skills.</em>
        </h2>
      </div>
      <div className="toolkit">
        <div className="skill-menu" role="group" aria-label="Skill categories">
          {groups.map((name, index) => {
            const Icon = icons[index];
            return (
              <button
                key={name}
                aria-controls="skill-panel"
                aria-pressed={active === name}
                onClick={() => {
                  if (name !== active) {
                    setActive(name);
                    setSelected(skills[name][0]);
                  }
                }}
              >
                <Icon size={16} />
                {name}
                <ArrowRight size={14} />
              </button>
            );
          })}
        </div>
        <div className="skill-panel" id="skill-panel" aria-live="polite">
          <div className="skill-panel-content" key={active}>
            <span className="skill-category-mark" aria-hidden="true">
              <ActiveIcon size={22} />
            </span>
            <h3>
              <span>{titleLead}</span> <em>{titleRest.join(" ")}</em>
            </h3>
            <p className="skill-description">{descriptions[active]}</p>
          </div>
          <div className="skill-spotlight" id="skill-detail" key={selected}>
            <div className="spotlight-heading">
              <span className="spotlight-logo">
                <SkillMark name={selected} size={34} />
              </span>
              <div>
                <span className="spotlight-role">{uses[selected][0]}</span>
                <h4>{selected}</h4>
              </div>
            </div>
            <p>{uses[selected][1]}</p>
          </div>
          <ul
            className="skill-tiles"
            key={active + "-tiles"}
            aria-label={active + " skills"}
          >
            {skills[active].map((name, index) => (
              <li
                key={name}
                style={{ "--order": index, "--brand-ink": skillColor(name) }}
              >
                <button
                  aria-pressed={selected === name}
                  aria-controls="skill-detail"
                  onClick={() => setSelected(name)}
                >
                  <span className="skill-logo-stage">
                    <span className="skill-logo">
                      <SkillMark name={name} size={52} />
                    </span>
                  </span>
                  <span className="tile-caption">
                    <span className="tile-label">{name}</span>
                    <span className="tile-purpose">{uses[name][0]}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
