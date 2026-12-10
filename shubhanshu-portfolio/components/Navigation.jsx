"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Menu,
  SunMoon,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import Loader from "./Loader";
import { profileLinks } from "../lib/profile";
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
  ...profileLinks,
  ["Email", "gmail", "mailto:shubhanshus450@gmail.com"],
];
const musicTracks = [
  { label: "Music 1", title: "Time", src: "/Time.mp3" },
  {
    label: "Music 2",
    title: "Iktara",
    src: "/Iktara%20Instrumental%20Wake%20Up%20Sid%20Calming%20Work%20BGM%20Soothing%20After%20Work%20Relief%20Amit%20Trivedi.mp3",
  },
];

export default function Navigation() {
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState("");
  const [selectedTrack, setSelectedTrack] = useState(0);
  const [musicPickerOpen, setMusicPickerOpen] = useState(false);
  const musicRef = useRef(null);
  const musicPickerRef = useRef(null);
  const resumeMusicAfterTrackChangeRef = useRef(false);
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
      if (event.key === "Escape") {
        setOpen(false);
        setMusicPickerOpen(false);
      }
    }
    function closeMusicPicker(event) {
      if (
        !musicPickerRef.current?.contains(event.target) &&
        !event.target.closest(".music-control-toggle")
      ) {
        setMusicPickerOpen(false);
      }
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("keydown", close);
    document.addEventListener("pointerdown", closeMusicPicker);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", closeMusicPicker);
    };
  }, []);
  useEffect(() => {
    if (!resumeMusicAfterTrackChangeRef.current) return;
    resumeMusicAfterTrackChangeRef.current = false;

    const audio = musicRef.current;
    if (!audio) return;

    audio.play().then(
      () => setMusicPlaying(true),
      (error) => {
        setMusicPlaying(false);
        setMusicError(
          `${musicTracks[selectedTrack].title} could not be played. Try again.`,
        );
        console.error("Background music playback failed.", error);
      },
    );
  }, [selectedTrack]);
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
      setMusicError(
        `${musicTracks[selectedTrack].title} could not be played. Try again.`,
      );
      console.error("Background music playback failed.", error);
    }
  }
  function selectMusicTrack(trackIndex) {
    const audio = musicRef.current;
    const wasPlaying = musicPlaying;
    setSelectedTrack(trackIndex);
    setMusicError("");

    if (!audio || trackIndex === selectedTrack) return;

    audio.pause();
    setMusicPlaying(false);
    resumeMusicAfterTrackChangeRef.current = wasPlaying;
  }
  function handleMusicError(event) {
    setMusicPlaying(false);
    setMusicError(`${musicTracks[selectedTrack].title} could not be loaded.`);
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
      <aside
        className="dock"
        aria-label="Social profiles and appearance"
        onPointerEnter={({ currentTarget, clientX, pointerType }) => {
          if (pointerType === "touch") {
            delete currentTarget.dataset.entrySide;
            return;
          }
          const { left, width } = currentTarget.getBoundingClientRect();
          currentTarget.dataset.entrySide = clientX < left + width / 2 ? "left" : "right";
        }}
      >
        <audio
          ref={musicRef}
          src={musicTracks[selectedTrack].src}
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
          className="music-control-toggle"
          aria-label="Music controls"
          aria-expanded={musicPickerOpen}
          aria-controls="music-picker"
          data-playing={musicPlaying}
          data-label="Choose or play music"
          onClick={() => setMusicPickerOpen((isOpen) => !isOpen)}
        >
          {musicPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
        {musicPickerOpen && (
          <div
            className="music-picker"
            id="music-picker"
            ref={musicPickerRef}
            role="group"
            aria-label="Music controls"
          >
            {musicTracks.map((track, index) => (
              <button
                className="music-choice"
                key={track.label}
                type="button"
                aria-pressed={selectedTrack === index}
                onClick={() => selectMusicTrack(index)}
              >
                <span>{track.label}</span>
                <small>{track.title}</small>
              </button>
            ))}
            <button
              className="music-playback-toggle"
              type="button"
              aria-pressed={musicPlaying}
              onClick={toggleMusic}
            >
              {musicPlaying ? <VolumeX size={16} /> : <Volume2 size={16} />}
              {musicPlaying ? "Turn music off" : "Play music"}
            </button>
          </div>
        )}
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
