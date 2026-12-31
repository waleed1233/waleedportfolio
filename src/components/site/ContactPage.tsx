import { motion, MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/waleed";
import { EASE } from "./motion-kit";

// Paste your free key from https://web3forms.com here.
const ACCESS_KEY = "d2bdaefc-c009-4ea7-b81f-2388dd2b1e91";

const GRADIENT =
  "linear-gradient(120deg, var(--tone-cyan), var(--tone-electric), var(--tone-magenta), var(--tone-cyan))";

const LINKS = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: siteConfig.phoneDisplay,
    href: `tel:${siteConfig.phoneDial}`,
    icon: Phone,
  },
  {
    label: "WhatsApp",
    value: "Message me",
    href: siteConfig.whatsapp,
    icon: MessageCircle,
  },
  {
    label: "LinkedIn",
    value: "Let's connect",
    href: siteConfig.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "See my code",
    href: siteConfig.github,
    icon: Github,
  },
];

const FIELD =
  "peer w-full resize-none border-b-2 bg-transparent py-3 text-base outline-none placeholder:text-muted-foreground/60";

function Field({
  label,
  name,
  type = "text",
  hint,
  area,
}: {
  label: string;
  name: string;
  type?: string;
  hint: string;
  area?: boolean;
}) {
  const Tag = area ? "textarea" : "input";
  return (
    <label className="relative block">
      <span className="mono-label">{label}</span>
      <Tag
        name={name}
        required
        placeholder={hint}
        {...(area ? { rows: 4 } : { type, autoComplete: name })}
        className={FIELD}
      />
      {/* coloured line grows when the field is active */}
      <span
        className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 peer-focus:w-full"
        style={{ background: GRADIENT }}
      />
    </label>
  );
}

export function ContactPage() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "mail" | "error"
  >("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!ACCESS_KEY) {
      const body = encodeURIComponent(
        `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`,
      );
      window.location.href = `mailto:${siteConfig.email}?subject=Portfolio%20message&body=${body}`;
      setStatus("mail");
      return;
    }

    setStatus("sending");
    data.append("access_key", ACCESS_KEY);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      if (!(await res.json()).success) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className="grain relative overflow-hidden py-20 sm:py-28">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />

        {/* giant outline words scrolling behind */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 flex w-max animate-marquee whitespace-nowrap"
        >
          {[0, 1].map((n) => (
            <span
              key={n}
              className="display pr-10 text-[13rem] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.09)]"
            >
              Let’s talk • Hire me • Say hello •
            </span>
          ))}
        </div>

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="text-center">
            <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs">
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute h-full w-full animate-ping rounded-full"
                  style={{ background: "var(--tone-jade)" }}
                />
                <span
                  className="relative h-2 w-2 rounded-full"
                  style={{ background: "var(--tone-jade)" }}
                />
              </span>
              Available for work
            </p>
            <motion.h1
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: EASE }}
              className="display mt-6 pb-2 text-[clamp(3rem,9vw,7rem)] leading-[1.05]"
            >
              Got an idea? <span className="text-gradient">Let’s talk.</span>
            </motion.h1>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              {siteConfig.connectText}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-14 grid overflow-hidden rounded-[2rem] border lg:grid-cols-[0.9fr_1.1fr]"
            style={{
              background: "var(--surface)",
              boxShadow: "0 40px 120px -40px var(--tone-electric)",
            }}
          >
            {/* colour side */}
            <motion.div
              className="relative overflow-hidden p-7 text-black sm:p-10"
              style={{ background: GRADIENT, backgroundSize: "300% 300%" }}
              animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            >
              {[14, 22].map((size) => (
                <span
                  key={size}
                  className="absolute -right-24 -top-24 rounded-full border border-black/20 animate-spin-slow"
                  style={{
                    width: `${size}rem`,
                    height: `${size}rem`,
                    borderStyle: "dashed",
                  }}
                />
              ))}
              <h2 className="display relative text-4xl">Reach me directly</h2>
              <ul className="relative mt-8 space-y-3">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.label}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                  >
                    <a
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      data-cursor
                      className="group flex items-center gap-4 rounded-2xl bg-black/10 p-3 transition-all duration-300 hover:translate-x-2 hover:bg-black hover:text-white"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-black text-white transition-transform duration-300 group-hover:rotate-12 group-hover:bg-white group-hover:text-black">
                        <l.icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold">
                          {l.label}
                        </span>
                        <span className="block truncate text-xs opacity-70">
                          {l.value}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* form side */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col justify-center gap-7 p-7 sm:p-10"
            >
              <Field
                label="Your name"
                name="name"
                hint="What should I call you?"
              />
              <Field
                label="Your email"
                name="email"
                type="email"
                hint="you@example.com"
              />
              <Field
                label="Your message"
                name="message"
                hint="Tell me about your project…"
                area
              />
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="group flex items-center justify-center gap-3 rounded-full bg-white py-4 text-sm font-bold text-black disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-2" />
              </motion.button>
              <p
                aria-live="polite"
                className="min-h-5 text-center text-sm"
                style={{ color: "var(--tone-jade)" }}
              >
                {status === "sent" && "✓ Message sent. Thank you!"}
                {status === "mail" &&
                  "Your email app should open. Press send there."}
                {status === "error" &&
                  `It did not send. Please email ${siteConfig.email}.`}
              </p>
            </form>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
