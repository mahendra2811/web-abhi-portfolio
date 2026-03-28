"use client";

import { useEffect, useState } from "react";
import { ROLES } from "@/lib/data";

const TYPING_SPEED  = 90;
const DELETING_SPEED = 50;
const PAUSE_AFTER   = 1800;

export default function TypingText() {
  const [text, setText]         = useState("");
  const [roleIdx, setRoleIdx]   = useState(0);
  const [charIdx, setCharIdx]   = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [pausing, setPausing]   = useState(false);

  useEffect(() => {
    if (pausing) return;

    const current = ROLES[roleIdx];

    if (!deleting && charIdx === current.length) {
      setPausing(true);
      const t = setTimeout(() => { setPausing(false); setDeleting(true); }, PAUSE_AFTER);
      return () => clearTimeout(t);
    }

    if (deleting && charIdx === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
      return;
    }

    const speed = deleting ? DELETING_SPEED : TYPING_SPEED;
    const t = setTimeout(() => {
      setText(current.slice(0, deleting ? charIdx - 1 : charIdx + 1));
      setCharIdx((c) => (deleting ? c - 1 : c + 1));
    }, speed);

    return () => clearTimeout(t);
  }, [charIdx, deleting, pausing, roleIdx]);

  return (
    <span className="text-neon-blue font-semibold">
      {text}
      <span className="animate-blink ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-neon-blue" />
    </span>
  );
}
