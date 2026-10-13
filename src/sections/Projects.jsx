import React, { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { FolderGit2, Rocket, Sparkles } from "lucide-react";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const [activeTab, setActiveTab] = useState("featured");

  const projects = [
    {
      title: "CareerForge",
      year: "2026",
      desc: "CareerForge is a Career Operating System built for students and early-career professionals. While traditional job boards surface opportunities after they've already accumulated hundreds of applicants, CareerForge continuously monitors company career pages and exclusive hiring sources to surface jobs the moment they go live.",
      tech: [
        "Next.js",
        "React ",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Redis",
        "Clerk",
        "Playwright",
        "Brevo",
      ],
      site: "https://career-forge-gamma.vercel.app",
      repo: "https://github.com/shubhanshu2006/CareerForge",
      img: "/CareerForge.jpeg",
      featured: true,
    },
    {
      title: "Sensei",
      year: "2026",
      desc: "SENSEI is an AI-powered technical interview and screening platform featuring real-time multimodal voice and text interviews, adaptive follow-ups, automated resume screening, AI-driven evaluation, and recruiter-focused analytics.",
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Redis",
        "BullMQ",
        "LangGraph",
        "LangChain",
        "Groq",
        "Razorpay",
        "AWS S3",
      ],
      site: "https://sensei-ecru.vercel.app/",
      repo: "https://github.com/shubhanshu2006/Sensei",
      img: "/Sensei.png",
      featured: true,
    },
    {
      title: "Dharitri",
      year: "2026",
      desc: "DHARITRI is a GIS-enabled land acquisition management platform that digitizes the complete acquisition lifecycle from project proposal to final possession, enabling standardized workflows, geospatial parcel tracking, real-time monitoring, and data-driven decision support.",
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "TailwindCSS",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "PostGIS",
        "MapLibre",
        "Clerk",
        "AWS S3",
      ],
      site: "https://dharitri-ruddy.vercel.app/",
      repo: "https://github.com/shubhanshu2006/Dharitri",
      img: "/Dharitri.png",
      featured: true,
    },
    {
      title: "BharatSetu",
      year: "2026",
      desc: "BharatSetu is a scalable civic-tech platform that bridges citizens and authorities through AI-assisted complaint triage, real-time tracking, SLA enforcement, and data-driven administrative insights to ensure transparent and accountable governance.",
      tech: [
        "NextJs",
        "TypeScript",
        "JavaScript",
        "TailwindCSS",
        "NodeJs",
        "Express",
        "PostgreSQL",
        "Supabase",
        "Redis",
      ],
      site: "https://p-crm-platform.vercel.app/",
      repo: "https://github.com/shubhanshu2006/P-CRM-Platform",
      img: "/Project_BharatSetu.jpeg",
      featured: true,
    },
    {
      title: "LinkDrop",
      year: "2026",
      desc: "LinkDrop is a secure file sharing platform designed to provide controlled access through expiring links, access restrictions, and storage management, ensuring privacy, reliability, and a seamless file distribution experience.",
      tech: [
        "NodeJs",
        "React",
        "Express",
        "MongoDB",
        "TypeScript",
        "TailwindCSS",
        "Supabase",
      ],
      site: "https://link-drop-delta.vercel.app/",
      repo: "https://github.com/shubhanshu2006/LinkDrop",
      img: "Project_LinkDrop.png",
      featured: false,
    },
    {
      title: "VideoTube",
      year: "2025",
      desc: "VideoTube is a full-stack video sharing platform built to replicate real-world streaming systems, featuring secure authentication, JWT-based sessions, protected routes, and a scalable backend for efficient content management and user interaction.",
      tech: [
        "NodeJs",
        "React",
        "Express",
        "MongoDB",
        "TypeScript",
        "TailwindCSS",
      ],
      site: "https://video-tube-self.vercel.app/",
      repo: "https://github.com/shubhanshu2006/Video_Tube",
      img: "Project_VideoTube.png",
      featured: false,
    },
  ];

  const featuredProjects = projects.filter((p) => p.featured);
  const displayedProjects =
    activeTab === "featured" ? featuredProjects : projects;

  return (
    <section
      id="projects"
      className="section-container px-4 py-32 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/10 shadow-sm mb-8 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span className="text-xs font-bold text-black/70 dark:text-white/70 uppercase tracking-widest">
              Select Works
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter text-black dark:text-white">
            {activeTab === "featured" ? "Featured" : "All"}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600 dark:from-orange-400 dark:to-amber-400">
              Projects.
            </span>
          </h2>
          <p className="text-lg md:text-xl text-black/60 dark:text-white/60 max-w-2xl mx-auto font-medium leading-relaxed">
            {activeTab === "featured"
              ? "A curated showcase of flagship platforms, high-performance systems, and scalable architectures designed for production."
              : "A comprehensive archive of all my full-stack applications, developer tools, and technical experiments."}
          </p>
        </Motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-14">
          <div
            role="tablist"
            aria-label="Project filter"
            className="inline-flex p-1.5 rounded-full bg-zinc-100/90 dark:bg-zinc-900/90 border border-black/5 dark:border-white/10 shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.25)] backdrop-blur-xl"
          >
            <button
              type="button"
              role="tab"
              id="tab-featured"
              aria-selected={activeTab === "featured"}
              onClick={() => setActiveTab("featured")}
              className={`relative flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                activeTab === "featured"
                  ? "text-black dark:text-white"
                  : "text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white"
              }`}
            >
              {activeTab === "featured" && (
                <Motion.div
                  layoutId="activeProjectTab"
                  className="absolute inset-0 rounded-full bg-white dark:bg-zinc-800 shadow-md border border-black/5 dark:border-white/10 -z-10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Sparkles
                className={`w-4 h-4 transition-colors ${
                  activeTab === "featured"
                    ? "text-orange-500 fill-orange-500/20"
                    : "text-black/40 dark:text-white/40"
                }`}
              />
              <span>Featured</span>
              <span
                className={`px-2 py-0.5 text-[11px] font-extrabold rounded-full transition-all ${
                  activeTab === "featured"
                    ? "bg-orange-500 text-white shadow-xs"
                    : "bg-black/5 dark:bg-white/5 text-black/50 dark:text-white/50"
                }`}
              >
                {featuredProjects.length}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-all"
              aria-selected={activeTab === "all"}
              onClick={() => setActiveTab("all")}
              className={`relative flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                activeTab === "all"
                  ? "text-black dark:text-white"
                  : "text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white"
              }`}
            >
              {activeTab === "all" && (
                <Motion.div
                  layoutId="activeProjectTab"
                  className="absolute inset-0 rounded-full bg-white dark:bg-zinc-800 shadow-md border border-black/5 dark:border-white/10 -z-10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <FolderGit2
                className={`w-4 h-4 transition-colors ${
                  activeTab === "all"
                    ? "text-orange-500"
                    : "text-black/40 dark:text-white/40"
                }`}
              />
              <span>All Projects</span>
              <span
                className={`px-2 py-0.5 text-[11px] font-extrabold rounded-full transition-all ${
                  activeTab === "all"
                    ? "bg-orange-500 text-white shadow-xs"
                    : "bg-black/5 dark:bg-white/5 text-black/50 dark:text-white/50"
                }`}
              >
                {projects.length}
              </span>
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <Motion.div
          layout
          className="flex flex-wrap justify-center gap-8 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((p) => (
              <Motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="w-full lg:w-[calc(50%-1.25rem)]"
              >
                <ProjectCard {...p} />
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mt-20"
        >
          <Motion.a
            href="https://github.com/shubhanshu2006"
            target="_blank"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="btn-shine group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.12)] overflow-hidden transition-all duration-300 hover:shadow-[0_20px_40px_rgb(0,0,0,0.2)] dark:hover:shadow-[0_20px_40px_rgb(255,255,255,0.2)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-600 opacity-0 group-hover:opacity-10 dark:group-hover:opacity-100 transition-opacity duration-500" />
            <Rocket className="w-5 h-5 relative z-10 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black dark:group-hover:text-white transition-all duration-300" />
            <span className="relative z-10 group-hover:text-black dark:group-hover:text-white transition-colors duration-300">
              View More on GitHub
            </span>
          </Motion.a>
        </Motion.div>
      </div>
    </section>
  );
}
