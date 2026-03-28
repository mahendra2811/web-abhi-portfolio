"use client";

import dynamic from "next/dynamic";

const AnimatedCursor = dynamic(
  () => import("@/components/layout/AnimatedCursor"),
  { ssr: false }
);

export default function CursorWrapper() {
  return <AnimatedCursor />;
}
