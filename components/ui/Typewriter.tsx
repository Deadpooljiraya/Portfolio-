"use client";

import { useEffect, useState } from "react";
import { ROLES } from "@/lib/data";

export default function Typewriter() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    } else {
      timeout = setTimeout(
        () => setText(current.substring(0, text.length + (isDeleting ? -1 : 1))),
        isDeleting ? 40 : 80
      );
    }

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [text, isDeleting, roleIndex]);

  return (
    <span className="font-mono text-sm text-violet-300 sm:text-xl">
      {text}
      <span className="ml-1 inline-block h-5 w-2 animate-pulse bg-violet-400 align-middle" />
    </span>
  );
}