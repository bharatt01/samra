"use client";

import { useState } from "react";
import { rooms, doors, windows, furniture } from "./plan-data";

// A window is drawn as a gap in the wall with three thin lines across it.
function Window({ coords }) {
  const [x1, y1, x2, y2] = coords;
  const horizontal = y1 === y2;
  const offsets = [-2.5, 0, 2.5];

  return (
    <g className="plan-appear pointer-events-none" style={{ animationDelay: "1.1s" }}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="7" className="stroke-black" />
      {offsets.map((o) =>
        horizontal ? (
          <line key={o} x1={x1} y1={y1 + o} x2={x2} y2={y2 + o} strokeWidth="1" className="stroke-cream/70" />
        ) : (
          <line key={o} x1={x1 + o} y1={y1} x2={x2 + o} y2={y2} strokeWidth="1" className="stroke-cream/70" />
        )
      )}
    </g>
  );
}

export default function HeroPlan() {
  const [activeId, setActiveId] = useState("living");
  const active = rooms.find((r) => r.id === activeId);

  return (
    <div>
      <p className="mb-4 text-sm text-cream/55">
        Pick a room to see what we do there.
      </p>

      <svg
        viewBox="0 0 520 412"
        role="group"
        aria-label="Floor plan of a two bedroom home. Each room is a button."
        className="h-auto w-full max-w-[640px]"
      >
        {/* Rooms: the interactive layer */}
        {rooms.map((room, i) => {
          const isActive = room.id === activeId;
          return (
            <rect
              key={room.id}
              x={room.x}
              y={room.y}
              width={room.w}
              height={room.h}
              pathLength={1}
              strokeWidth={isActive ? 2 : 1.5}
              role="button"
              tabIndex={0}
              aria-label={room.name}
              aria-pressed={isActive}
              onMouseEnter={() => setActiveId(room.id)}
              onFocus={() => setActiveId(room.id)}
              onClick={() => setActiveId(room.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveId(room.id);
                }
              }}
              style={{ animationDelay: `${i * 0.1}s` }}
              className={`plan-draw cursor-pointer outline-none transition-colors duration-200 ${
                isActive ? "fill-gold/15 stroke-gold" : "fill-transparent stroke-cream/45"
              }`}
            />
          );
        })}

        {/* Outer walls */}
        <rect
          x="20" y="20" width="480" height="360"
          pathLength={1}
          strokeWidth="5"
          className="plan-draw pointer-events-none fill-none stroke-cream/85"
          style={{ animationDelay: "0.2s" }}
        />

        {/* Door gaps and swings */}
        {doors.map((d, i) => (
          <g key={i} className="plan-appear pointer-events-none" style={{ animationDelay: "1s" }}>
            <line x1={d.gap[0]} y1={d.gap[1]} x2={d.gap[2]} y2={d.gap[3]} strokeWidth="7" className="stroke-black" />
            {d.leaf && (
              <>
                <line x1={d.leaf[0]} y1={d.leaf[1]} x2={d.leaf[2]} y2={d.leaf[3]} strokeWidth="1.5" className="stroke-cream/70" />
                <path d={d.arc} strokeWidth="1" className="fill-none stroke-cream/40" />
              </>
            )}
          </g>
        ))}

        {windows.map((w, i) => (
          <Window key={i} coords={w} />
        ))}

        {/* Furniture */}
        <g className="plan-appear pointer-events-none fill-none stroke-cream/30" style={{ animationDelay: "1.2s" }}>
          {furniture.map((f, i) => (
            <rect key={i} x={f.x} y={f.y} width={f.w} height={f.h} rx={f.rx} strokeWidth="1" />
          ))}
        </g>

        {/* Labels */}
        <g className="plan-appear pointer-events-none font-display" style={{ animationDelay: "1.3s" }}>
          {rooms.map((room) => (
            <text
              key={room.id}
              x={room.lx}
              y={room.ly}
              fontSize="12"
              className={`transition-colors duration-200 ${
                room.id === activeId ? "fill-gold" : "fill-cream/65"
              }`}
            >
              {room.label}
            </text>
          ))}
        </g>

        {/* Overall dimension line */}
        <g className="plan-appear pointer-events-none" style={{ animationDelay: "1.4s" }}>
          <line x1="20" y1="400" x2="500" y2="400" strokeWidth="1" className="stroke-cream/35" />
          <line x1="20" y1="394" x2="20" y2="406" strokeWidth="1" className="stroke-cream/35" />
          <line x1="500" y1="394" x2="500" y2="406" strokeWidth="1" className="stroke-cream/35" />
          <rect x="226" y="393" width="68" height="14" className="fill-black" />
          <text x="260" y="404" fontSize="11" textAnchor="middle" className="fill-cream/50 font-display">
            Sample plan
          </text>
        </g>
      </svg>

      <div className="mt-5 min-h-[5.5rem] border-t border-cream/15 pt-4" aria-live="polite">
        <p className="font-display text-xl font-medium text-gold">{active.name}</p>
        <p className="mt-1 max-w-md text-sm leading-relaxed text-cream/70">{active.note}</p>
      </div>
    </div>
  );
}
