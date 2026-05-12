"use client";

import { useEffect, useState } from "react";

type Leaf = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  scale: number;
  rotation: number;
};

const LEAF_PATHS = [
  // simple leaf
  "M12 2 C8 6 4 10 4 16 C4 20 7 22 12 22 C17 22 20 20 20 16 C20 10 16 6 12 2 Z M12 5 L12 22",
  // pointed leaf
  "M12 2 C6 8 4 14 12 22 C20 14 18 8 12 2 Z M12 4 L12 20",
  // round leaf
  "M12 3 C5 4 3 10 5 15 C7 20 14 22 18 19 C22 16 22 9 18 5 C16 3 14 3 12 3 Z",
];

export function Leaves({ count = 14 }: { count?: number }) {
  const [leaves, setLeaves] = useState<Leaf[]>([]);

  useEffect(() => {
    const generated: Leaf[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 18,
      duration: 14 + Math.random() * 12,
      scale: 0.4 + Math.random() * 0.9,
      rotation: Math.random() * 360,
    }));
    setLeaves(generated);
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {leaves.map((leaf) => {
        const path = LEAF_PATHS[leaf.id % LEAF_PATHS.length];
        return (
          <svg
            key={leaf.id}
            viewBox="0 0 24 24"
            className="absolute -top-10 text-moss-light/40"
            style={{
              left: `${leaf.left}%`,
              width: `${leaf.scale * 28}px`,
              height: `${leaf.scale * 28}px`,
              animation: `leaf-fall ${leaf.duration}s linear ${leaf.delay}s infinite`,
              transform: `rotate(${leaf.rotation}deg)`,
            }}
          >
            <path d={path} fill="currentColor" />
          </svg>
        );
      })}
    </div>
  );
}
