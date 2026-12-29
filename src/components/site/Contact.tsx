import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { siteConfig } from "@/data/waleed";
import { Magnetic, Reveal, SplitText } from "./motion-kit";

// Free key from https://web3forms.com (sent to your email). It is safe to keep in frontend code.
const ACCESS_KEY = "d2bdaefc-c009-4ea7-b81f-2388dd2b1e91";

const LINKS = [
  { label: "GitHub", href: siteConfig.github, tone: "cyan" },
  { label: "LinkedIn", href: siteConfig.linkedin, tone: "electric" },
  { label: "WhatsApp", href: siteConfig.whatsapp, tone: "jade" },
  {
    label: siteConfig.phoneDisplay,
    href: `tel:${siteConfig.phoneDial}`,
    tone: "gold",
  },
  { label: "Email", href: `mailto:${siteConfig.email}`, tone: "magenta" },
];

const FIELD =
  "mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-sm outline-none focus:border-primary";

function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "mail" | "error"
  >("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Without a key, open the visitor's email app with the message filled in.
    if (!ACCESS_KEY) {
      const subject = encodeURIComponent(
        `Portfolio message from ${data.get("name")}`,
      );
      const body = encodeURIComponent(
        `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`,
      );
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      setStatus("mail");
      return;
    }

    setStatus("sending");
    data.append("access_key", ACCESS_KEY);
    data.append("subject", "New message from your portfolio");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 sm:p-8">
      <label className="block text-sm">
        Name
        <input name="name" required autoComplete="name" className={FIELD} />
      </label>
      <label className="mt-5 block text-sm">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className={FIELD}
        />
      </label>
      <label className="mt-5 block text-sm">
        Message
        <textarea
          name="message"
          required
          rows={5}
          className={`${FIELD} resize-none`}
        />
      </label>
      {/* spam trap: people never see it, bots tick it */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-full px-8 py-4 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60"
        style={{
          background:
            "linear-gradient(100deg, var(--tone-cyan), var(--tone-electric))",
        }}
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      <p
        aria-live="polite"
        className="mt-4 text-center text-sm text-muted-foreground"
      >
        {status === "sent" && "Thank you! Your message has been sent."}
        {status === "mail" &&
          "Your email app should open. Press send there to finish."}
        {status === "error" &&
          `Sorry, it did not send. Please email ${siteConfig.email}.`}
      </p>
    </form>
  );
}

export function Contact() {
  const { pathname } = useLocation();
  const withForm = pathname === "/contact";
  // the contact page is left aligned next to the form, other pages stay centred
  const row = `flex flex-wrap items-center gap-3 ${withForm ? "justify-start" : "justify-center"}`;

  return (
    <section
      id="contact"
      className="grain relative overflow-hidden py-28 sm:py-40"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl animate-pulse-glow"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--tone-electric) 40%, transparent), transparent 65%)",
        }}
      />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />

      <div
        className={`relative z-10 mx-auto px-5 sm:px-8 ${
          withForm
            ? "grid max-w-6xl items-center gap-12 lg:grid-cols-2"
            : "max-w-4xl text-center"
        }`}
      >
        <div>
          <Reveal>
            <p className="mono-label">Contact</p>
          </Reveal>
          <SplitText
            as="h2"
            text="Let's build something that matters."
            className={`display mt-6 ${withForm ? "text-[clamp(2.4rem,5vw,4.2rem)]" : "text-[clamp(2.4rem,7vw,5.5rem)]"}`}
          />
          <Reveal delay={0.15}>
            <p
              className={`mt-6 max-w-xl leading-relaxed text-muted-foreground ${withForm ? "" : "mx-auto"}`}
            >
              {siteConfig.connectText}
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className={`mt-12 ${row}`}>
              <Magnetic>
                <a
                  href={`mailto:${siteConfig.email}`}
                  data-cursor="Email me"
                  className="inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
                  style={{
                    background:
                      "linear-gradient(100deg, var(--tone-cyan), var(--tone-electric))",
                    boxShadow:
                      "0 20px 60px -22px color-mix(in oklab, var(--tone-electric) 90%, transparent)",
                  }}
                >
                  Get in touch →
                </a>
              </Magnetic>
              {pathname !== "/portfolio" && (
                <Magnetic strength={0.25}>
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center rounded-full border px-8 py-4 text-sm font-medium transition-colors hover:bg-secondary"
                    style={{ borderColor: "var(--hairline)" }}
                  >
                    Browse projects
                  </Link>
                </Magnetic>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <div className={`mt-14 ${row}`}>
              {LINKS.map((l) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  data-cursor
                  whileHover={{ y: -3 }}
                  className="glass rounded-full px-5 py-2.5 text-sm"
                  style={{ color: `var(--tone-${l.tone})` }}
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </Reveal>
        </div>

        {withForm && (
          <Reveal delay={0.2}>
            <div className="text-left">
              <ContactForm />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
