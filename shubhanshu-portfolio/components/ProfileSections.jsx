import Image from "next/image";
import { githubUrl, linkedinUrl } from "../lib/profile";
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
} from "lucide-react";
import "./profile-sections.css";

export function About() {
  return (
    <section id="about" className="wrap chapter" aria-labelledby="about-title">
      <div className="about-feature">
        <div className="about-copy">
          <h2 id="about-title">
            About <em>me.</em>
          </h2>
          <p className="about-statement">
            I turn ideas into working software,{" "}
            <em>from code to deployment.</em>
          </p>
          <p>
            I have practical experience with JavaScript, TypeScript, React,
            Node.js, Next.js and Python, and I specialize in building scalable,
            maintainable applications while emphasizing clean architecture,
            performance, and reliability.
          </p>
          <p className="about-profiles">
            Explore my code on <a href={githubUrl} rel="me">GitHub</a> or
            connect with me on <a href={linkedinUrl} rel="me">LinkedIn</a>.
          </p>
          <a className="text-link" href="#skills">
            Explore my toolkit <ArrowDownRight size={16} />
          </a>
        </div>
        <a
          className="studio-preview"
          href="#projects"
          aria-label="Explore my projects, including Dharitri and Sensei"
        >
          <div className="screen-stage">
            <div className="product-screen rear-screen">
              <Image
                src="/Sensei.png"
                alt="Sensei interview platform interface"
                width={800}
                height={450}
                sizes="(max-width:720px) 70vw, 400px"
              />
            </div>
            <div className="product-screen front-screen">
              <Image
                src="/Dharitri.png"
                alt="Dharitri land acquisition management interface"
                width={800}
                height={436}
                sizes="(max-width:720px) 75vw, 470px"
              />
            </div>
          </div>
          <div className="studio-caption">
            <span>Selected builds</span>
            <strong>Dharitri &amp; Sensei</strong>
            <ArrowUpRight size={20} />
          </div>
        </a>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap chapter" aria-labelledby="work-title">
      <h2 id="work-title">
        Work <em>experience.</em>
      </h2>
      <div className="profile-surface experience-panel">
        <div className="experience-copy">
          <span className="briefcase-mark" aria-hidden="true">
            <BriefcaseBusiness size={22} />
          </span>
          <p className="experience-eyebrow">Career journey</p>
          <h3>
            A new chapter is <em>taking shape.</em>
          </h3>
          <p className="experience-note">
            Professional highlights will be shared here soon.
          </p>
        </div>
        <Image
          className="calendar-art"
          src="/work-calendar.webp"
          alt=""
          width={720}
          height={480}
          sizes="(max-width: 650px) 80vw, 500px"
        />
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section
      id="education"
      className="wrap chapter"
      aria-labelledby="education-title"
    >
      <h2 id="education-title">
        Education<span>.</span>
      </h2>
      <article className="profile-surface education-feature">
        <div className="education-photo">
          <Image
            src="/rkgit.JPG"
            alt="Main building at Raj Kumar Goel Institute of Technology"
            fill
            sizes="(max-width: 720px) 96vw, 640px"
          />
        </div>
        <div className="education-copy">
          <a
            className="institute-link"
            href="https://www.rkgit.edu.in"
            target="_blank"
            rel="noreferrer"
          >
            <Image src="/Logo.png" alt="" width={44} height={44} />
            <span>
              Raj Kumar Goel
              <br />
              Institute of Technology
            </span>
            <ArrowUpRight size={19} />
          </a>
          <p className="degree-type">Bachelor of Technology</p>
          <h3>
            Computer Science
            <br />
            <em>and Engineering</em>
          </h3>
          <div className="enrollment">
            <span className="study-dates">
              <CalendarDays size={17} />
              <time dateTime="2024">2024</time>-
              <time dateTime="2028">2028</time>
            </span>
            <span className="study-state">
              <i />
              Degree in progress
            </span>
          </div>
        </div>
      </article>
    </section>
  );
}
