import Image from "next/image";
import HandwrittenRole from "../components/HandwrittenRole";
import { FluidGradientText } from "../components/fluid-gradient-text";
import { ArrowDownRight, FileText, MapPin } from "lucide-react";
import { About, Work, Education } from "../components/ProfileSections";
import Navigation from "../components/Navigation";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Activity from "../components/Activity";
import Gallery from "../components/Gallery";
import Skills from "../components/Skills";
import SkillMark from "../components/SkillMark";
import MotionDetails from "../components/MotionDetails";

const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Python",
  "JavaScript",
  "TailwindCSS",
  "MongoDB",
  "Docker",
  "Redis",
  "Git",
];

export default function Home() {
  return (
    <>
      <Navigation />
      <MotionDetails />
      <main id="main">
        <section id="home" className="hero wrap">
          <div className="hero-main">
            <div className="intro">
              <div className="availability">
                <i />
                Open to opportunities
              </div>
              <h1>
                <span className="name-write">Shubhanshu</span>
                <br />
                <em className="name-write name-write-second">Singh.</em>
              </h1>
              <HandwrittenRole />
              <p className="summary">
                I turn ideas into scalable digital products, combining
                thoughtful engineering, and seamless user
                experiences.
              </p>
              <div className="actions">
                <a className="action-link action-main" href="#projects">
                  View projects <span className="action-arrow"><ArrowDownRight size={16}/></span>
                </a>
                <a
                  className="action-link action-secondary"
                  href="https://drive.google.com/file/d/1lqPbRnRvGQ8IQYlbkQ_nmmKDTqdiauti/view?usp=drive_link"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FileText size={16} aria-hidden="true"/> View resume
                </a>
              </div>
            </div>
            <figure className="portrait">
              <div className="portrait-art">
                <div className="orbit" aria-hidden="true" />
                <div className="photo">
                  <Image
                    src="/Shubhanshu Singh.png"
                    alt="Portrait of Shubhanshu Singh"
                    width={640}
                    height={640}
                    priority
                    sizes="(max-width: 720px) 78vw, 340px"
                  />
                </div>
                <span className="registration tl" />
                <span className="registration br" />
              </div>
              <figcaption>
                <span>
                  <MapPin size={13} /> Based in India
                </span>
                <b aria-hidden="true">
                  SS<span>.</span>
                </b>
              </figcaption>
            </figure>
          </div>
          <div className="stack-strip">
            <div className="stack-track">
              {[false, true].map((duplicate) => (
                <div
                  className="stack-group"
                  key={duplicate ? "duplicate" : "primary"}
                  role={duplicate ? "presentation" : "list"}
                  aria-label={duplicate ? undefined : "Technology stack"}
                  aria-hidden={duplicate || undefined}
                >
                  {stack.map((name) => (
                    <span
                      className="stack-item"
                      key={name}
                      role={duplicate ? undefined : "listitem"}
                    >
                      <SkillMark name={name} size={20} />
                      {name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
        <About />
        <Skills />
        <Work />
        <Education />
        <Gallery />
        <Projects />
        <Activity />
        <Contact />
      </main>
      <footer className="wrap signature-footer" id="footer">
        <FluidGradientText text="Shubhanshu Singh" />
        <span>© {new Date().getFullYear()} · Full-Stack Developer</span>
      </footer>
    </>
  );
}
