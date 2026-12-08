"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, Menu, SunMoon, Volume2, VolumeX, X } from "lucide-react";
import Loader from "./Loader";
import CommandPalette from "./CommandPalette";
import {
  preloadKnightImages,
  preloadKnightAudio,
  triggerKnightThemeTransition,
} from "../lib/knightThemeTransition";

const links = [
  "Home",
  "About",
  "Skills",
  "Work",
  "Education",
  "Hackathons",
  "Projects",
  "GitHub",
  "Contact",
];
const socials = [
  ["GitHub", "github", "https://github.com/shubhanshu2006"],
  ["LeetCode", "leetcode", "https://leetcode.com/u/shubhanshu_18/"],
  [
    "LinkedIn",
    "linkedin",
    "https://www.linkedin.com/in/shubhanshu-singh-684131333/",
  ],
  ["X", "x", "https://x.com/Shubhanshu__10"],
  ["Email", "gmail", "mailto:shubhanshus450@gmail.com"],
];
const musicUrl = "/Time.mp3";

export default function Navigation() {
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState("");
  const musicRef = useRef(null);
  const finish = useCallback(() => setLoaded(true), []);
  useEffect(() => {
    preloadKnightImages();
    const sections = links.map((link) =>
      document.getElementById(link.toLowerCase()),
    );
    function track() {
      const current = sections.findLast(
        (section) => section && section.getBoundingClientRect().top <= 140,
      );
      setActive(current?.id || "home");
    }
    function close(event) {
      if (event.key === "Escape") setOpen(false);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("keydown", close);
    };
  }, []);
  function toggleTheme() {
    const dark = !document.documentElement.classList.contains("dark");
    triggerKnightThemeTransition(() => {
      document.documentElement.classList.toggle("dark", dark);
      localStorage.setItem("theme", dark ? "dark" : "light");
    }, dark);
  }
  async function toggleMusic() {
    const audio = musicRef.current;
    if (!audio) {
      const error = new Error("The background music player is unavailable.");
      setMusicError("Music player is unavailable.");
      console.error("Background music playback failed.", error);
      return;
    }

    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
      setMusicError("");
      return;
    }

    setMusicError("");
    try {
      await audio.play();
      setMusicPlaying(true);
    } catch (error) {
      setMusicPlaying(false);
      setMusicError("Time could not be played. Try again.");
      console.error("Background music playback failed.", error);
    }
  }
  function handleMusicError(event) {
    setMusicPlaying(false);
    setMusicError("Time could not be loaded.");
    console.error(
      "Background music failed to load.",
      event.currentTarget.error,
    );
  }
  return (
    <>
      {!loaded && <Loader onLoadComplete={finish} />}
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="masthead" data-ready={loaded}>
        <nav className="nav-shell" aria-label="Main navigation">
          <a href="#home" className="brand" aria-label="Shubhanshu Singh, home">
            <b>SS</b>
            <span>
              Shubhanshu Singh<span className="accent">.</span>
            </span>
          </a>
          <button
            className="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <div id="nav-links" className={open ? "nav-links open" : "nav-links"}>
            {links.map((name) => {
              const id = name.toLowerCase();
              return (
                <a
                  href={"#" + id}
                  key={name}
                  aria-current={id === active ? "location" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {name}
                </a>
              );
            })}
          </div>
        </nav>
      </header>
      <aside className="dock" aria-label="Social profiles and appearance">
        <audio
          ref={musicRef}
          src={musicUrl}
          loop
          preload="none"
          hidden
          onError={handleMusicError}
        />
        {socials.map(([label, icon, url]) => (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            data-label={label}
          >
            <img
              src={"/icons/" + icon + ".svg"}
              alt=""
              width="18"
              height="18"
            />
          </a>
        ))}
        <button
          aria-label="Switch color theme"
          data-label="Theme"
          onFocus={preloadKnightAudio}
          onMouseEnter={preloadKnightAudio}
          onClick={toggleTheme}
        >
          <SunMoon size={18} />
        </button>
        <button
          className="music-toggle"
          aria-label={
            musicPlaying ? "Turn music off" : "Turn music on"
          }
          aria-pressed={musicPlaying}
          data-label={musicPlaying ? "Music on" : "Play music"}
          onClick={toggleMusic}
        >
          {musicPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
        {musicError && (
          <span className="music-error" role="status">
            {musicError}
          </span>
        )}
      </aside>
      {active !== "home" && (
        <a className="to-top" href="#home" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      )}
      <CommandPalette />
    </>
  );
}
