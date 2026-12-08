"use client";
import { useState } from "react";
import { Mail, ArrowUpRight, LoaderCircle, Check } from "lucide-react";

const email = "shubhanshus450@gmail.com";
export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [draft, setDraft] = useState("");
  async function submit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const subject = "Portfolio message from " + values.name;
    setStatus("sending");
    try {
      const response = await fetch("https://formsubmit.co/ajax/" + email, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...values, _subject: subject }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok || String((await response.json()).success) !== "true")
        throw new Error();
      form.reset();
      setStatus("success");
    } catch {
      setDraft(
        "mailto:" +
          email +
          "?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(
            values.message + "\n\n" + values.name + " · " + values.email,
          ),
      );
      setStatus("error");
    }
  }
  return (
    <section
      id="contact"
      className="wrap chapter"
      aria-labelledby="contact-title"
    >
      <h2 id="contact-title">
        Get in <em>touch.</em>
      </h2>
      <div className="profile-surface contact-layout">
        <div className="contact-letter">
          <span className="contact-kicker">
            <i aria-hidden="true" />
            Open to opportunities
          </span>
          <span className="contact-icon">
            <Mail size={27} strokeWidth={1.4} aria-hidden="true" />
          </span>
          <p>Have a project in mind or an opportunity to share?</p>
          <div className="contact-direct">
            <span>Prefer email?</span>
            <a className="text-link" href={"mailto:" + email}>
              {email} <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <form onSubmit={submit} aria-busy={status === "sending"}>
          <div className="contact-form-heading">
            <div>
              <span>Start a conversation</span>
              <h3>Send me a message</h3>
            </div>
          </div>
          <div className="fields">
            <label>
              Name
              <input
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </label>
          </div>
          <label>
            Message
            <textarea
              rows={4}
              name="message"
              placeholder="Tell me a little about what you have in mind..."
              required
            />
          </label>
          <button className="button primary" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}{" "}
            {status === "sending" ? (
              <LoaderCircle
                className="send-spinner"
                size={16}
                aria-hidden="true"
              />
            ) : (
              <ArrowUpRight size={16} />
            )}
          </button>
          <p role="status">
            {status === "success" && (
              <span className="sent-feedback">
                <Check size={16} aria-hidden="true" />
                Message sent. Thank you for reaching out.
              </span>
            )}
            {status === "error" && (
              <>
                Delivery failed.{" "}
                <a className="text-link" href={draft}>
                  Open your email draft
                </a>
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
