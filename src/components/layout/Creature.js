"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { createCreature } from "@/lib/creature";

export default function Creature() {
  const canvasRef = useRef(null);
  const creatureRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = () => {
      creatureRef.current?.destroy();
      creatureRef.current = createCreature(canvasRef.current, { still: reduced.matches });
    };
    start();
    reduced.addEventListener("change", start);
    const introWatcher = new MutationObserver(() => creatureRef.current?.refresh());
    introWatcher.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-intro"],
    });

    return () => {
      reduced.removeEventListener("change", start);
      introWatcher.disconnect();
      creatureRef.current?.destroy();
      creatureRef.current = null;
    };
  }, []);

  useEffect(() => {
    creatureRef.current?.refresh();
  }, [pathname]);

  return <canvas ref={canvasRef} className="creature" aria-hidden="true" />;
}
