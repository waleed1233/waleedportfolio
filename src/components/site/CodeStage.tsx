import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "./motion-kit";

const FILES = [
  {
    name: "Waleed.tsx",
    code: `const Waleed = () => {
  const stack = [
    "React Native",
    "TypeScript",
    "FastAPI",
  ];

  return <Developer
    skills={stack}
    openToWork
  />;
};`,
  },
  {
    name: "students.py",
    code: `@router.post("/students")
def register(
    data: StudentCreate,
    service: StudentService
      = Depends(),
):
    student = service.create(data)
    service.send_verification(
        student.email
    )
    return student`,
  },
  {
    name: "detect.ts",
    code: `async function detect(uri: string) {
  const body = new FormData();
  body.append("leaf", {
    uri,
    name: "leaf.jpg",
    type: "image/jpeg",
  } as any);

  const res = await fetch(
    API_URL, { method: "POST", body }
  );
  return res.json();
}`,
  },
];

const CHIPS = [
  { text: "git push origin main", tone: "jade", pos: "-top-2 right-0" },
  { text: "SELECT * FROM students;", tone: "gold", pos: "bottom-6 left-0" },
  { text: "npx expo start", tone: "magenta", pos: "bottom-0 right-4" },
];

export function CodeStage({ px, py }: { px: number; py: number }) {
  const reduced = useReducedMotion();
  const [file, setFile] = useState(0);
  const [count, setCount] = useState(0);
  const { name, code } = FILES[file]!;

  // Type the file out, pause, then move to the next one.
  useEffect(() => {
    if (reduced) return;
    const done = count >= code.length;
    const t = setTimeout(
      () => {
        if (done) {
          setFile((f) => (f + 1) % FILES.length);
          setCount(0);
        } else setCount((c) => c + 1);
      },
      done ? 2400 : 28,
    );
    return () => clearTimeout(t);
  }, [count, code, reduced]);

  return (
    <div className="relative mx-auto flex h-[440px] w-full max-w-lg items-center" aria-hidden="true">
      <motion.div className="w-full" style={{ x: px * 0.6, y: py * 0.6 }}>
        <div className="animate-float glass overflow-hidden rounded-2xl">
          <div className="flex items-center gap-2 border-b px-4 py-3">
            {["magenta", "gold", "jade"].map((c) => (
              <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: `var(--tone-${c})` }} />
            ))}
            <span className="ml-3 font-mono text-[11px] text-muted-foreground">{name}</span>
          </div>
          <pre className="h-[300px] overflow-hidden p-5 font-mono text-[11px] leading-[1.75] text-foreground/85 sm:text-[13px]">
            {reduced ? code : code.slice(0, count)}
            <span className="animate-pulse" style={{ color: "var(--tone-cyan)" }}>▍</span>
          </pre>
        </div>
      </motion.div>

      {CHIPS.map((c, i) => (
        <motion.div
          key={c.text}
          className={`absolute ${c.pos}`}
          style={{ x: px * (i % 2 ? -1.8 : 1.8), y: py * 1.4 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 + i * 0.25, ease: EASE }}
        >
          <div className="animate-float glass rounded-lg px-3 py-2 font-mono text-[11px]" style={{ animationDelay: `${i * 1.7}s` }}>
            <span style={{ color: `var(--tone-${c.tone})` }}>›</span> {c.text}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
