import { useState } from "react";

type CatMood = "awake" | "purr" | "nap";

const MOOD_MESSAGES: Record<CatMood, string> = {
  awake: "meow! click me",
  purr: "purr... 100% ready",
  nap: "zZz... napping",
};

export function FooterCat() {
  const [mood, setMood] = useState<CatMood>("awake");

  const cycleMood = () => {
    setMood((prev) => (prev === "awake" ? "purr" : prev === "purr" ? "nap" : "awake"));
  };

  return (
    <div className="pt-2 flex items-end gap-3 select-none">
      <button
        type="button"
        onClick={cycleMood}
        aria-label={`Interactive footer cat (${mood}). Click to switch mood.`}
        className="group relative inline-flex items-end cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
      >
        <svg
          viewBox="0 0 120 88"
          className="w-24 h-[70px] overflow-visible -ml-2"
          aria-hidden="true"
        >
          {/* Cozy cushion mat */}
          <ellipse
            cx="54"
            cy="78"
            rx="42"
            ry="7"
            className="fill-[#d6e8ff] dark:fill-slate-800 stroke-[#2a2620] dark:stroke-primary/80"
            strokeWidth="2"
          />
          <ellipse
            cx="54"
            cy="78"
            rx="34"
            ry="4"
            fill="none"
            className="stroke-[#2a2620]/30 dark:stroke-primary/35"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Animated wagging tail */}
          <g className="cat-tail-anim" style={{ transformOrigin: "74px 68px" }}>
            <path
              d="M 74 68 C 94 68, 106 54, 100 39 C 97 32, 88 33, 89 41 C 90 49, 86 58, 74 61"
              className="fill-[#fff3a8] dark:fill-amber-200 stroke-[#2a2620] dark:stroke-slate-900"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Sitting cat body (breathing) */}
          <g className="cat-breathe-anim" style={{ transformOrigin: "54px 74px" }}>
            <path
              d="M 33 74 C 31 53, 39 41, 54 41 C 69 41, 77 53, 75 74 Z"
              className="fill-[#fff3a8] dark:fill-amber-200 stroke-[#2a2620] dark:stroke-slate-900"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Cream tummy patch */}
            <ellipse
              cx="54"
              cy="63"
              rx="10"
              ry="9"
              className="fill-white/85 dark:fill-amber-50"
            />
            {/* Front paws */}
            <ellipse
              cx="45"
              cy="74"
              rx="6"
              ry="3.8"
              className="fill-white stroke-[#2a2620] dark:stroke-slate-900"
              strokeWidth="2"
            />
            <ellipse
              cx="63"
              cy="74"
              rx="6"
              ry="3.8"
              className="fill-white stroke-[#2a2620] dark:stroke-slate-900"
              strokeWidth="2"
            />
            {/* Collar & bell */}
            <path
              d="M 41 44 Q 54 49 67 44"
              fill="none"
              stroke="#d9472f"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="54"
              cy="48"
              r="3"
              fill="#ffde59"
              stroke="#2a2620"
              strokeWidth="1.5"
            />
          </g>

          {/* Head + Ears */}
          <g>
            {/* Left ear (twitches) */}
            <g className="cat-ear-anim" style={{ transformOrigin: "39px 22px" }}>
              <path
                d="M 35 25 L 33 8 L 47 17 Z"
                className="fill-[#fff3a8] dark:fill-amber-200 stroke-[#2a2620] dark:stroke-slate-900"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path d="M 36.5 21 L 35.5 12.5 L 43 17.5 Z" fill="#ff92ba" />
            </g>

            {/* Right ear */}
            <path
              d="M 73 25 L 75 8 L 61 17 Z"
              className="fill-[#fff3a8] dark:fill-amber-200 stroke-[#2a2620] dark:stroke-slate-900"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 71.5 21 L 72.5 12.5 L 65 17.5 Z" fill="#ff92ba" />

            {/* Head */}
            <ellipse
              cx="54"
              cy="29"
              rx="21"
              ry="16.5"
              className="fill-[#fff3a8] dark:fill-amber-200 stroke-[#2a2620] dark:stroke-slate-900"
              strokeWidth="2.4"
            />

            {/* Forehead stripes */}
            <path
              d="M 54 13.5 V 18 M 49 14.5 L 50 18.5 M 59 14.5 L 58 18.5"
              stroke="#d97706"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Eyes based on mood */}
            {mood === "awake" && (
              <g className="cat-blink-anim" style={{ transformOrigin: "54px 28px" }}>
                <circle cx="45" cy="28" r="2.6" fill="#2a2620" />
                <circle cx="63" cy="28" r="2.6" fill="#2a2620" />
                <circle cx="44.2" cy="27" r="0.9" fill="#ffffff" />
                <circle cx="62.2" cy="27" r="0.9" fill="#ffffff" />
              </g>
            )}
            {mood === "purr" && (
              <g stroke="#2a2620" strokeWidth="2.2" fill="none" strokeLinecap="round">
                <path d="M 41.5 29 Q 45 25 48.5 29" />
                <path d="M 59.5 29 Q 63 25 66.5 29" />
              </g>
            )}
            {mood === "nap" && (
              <g stroke="#2a2620" strokeWidth="2.1" fill="none" strokeLinecap="round">
                <path d="M 41.5 28.5 Q 45 31 48.5 28.5" />
                <path d="M 59.5 28.5 Q 63 31 66.5 28.5" />
              </g>
            )}

            {/* Nose & mouth */}
            <polygon points="54,33.5 51.8,31.2 56.2,31.2" fill="#ff6b9d" />
            <path
              d="M 50.5 35.5 Q 52.5 37 54 34.5 Q 55.5 37 57.5 35.5"
              fill="none"
              stroke="#2a2620"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Blush cheeks */}
            <ellipse cx="39.5" cy="32.5" rx="3" ry="1.7" fill="#ff92ba" fillOpacity="0.6" />
            <ellipse cx="68.5" cy="32.5" rx="3" ry="1.7" fill="#ff92ba" fillOpacity="0.6" />

            {/* Whiskers */}
            <g stroke="#2a2620" strokeOpacity="0.7" strokeWidth="1.3" strokeLinecap="round">
              <line x1="27" y1="29" x2="36" y2="30.5" />
              <line x1="26" y1="33.5" x2="36" y2="33" />
              <line x1="81" y1="29" x2="72" y2="30.5" />
              <line x1="82" y1="33.5" x2="72" y2="33" />
            </g>

            {/* Purr floating heart */}
            {mood === "purr" && (
              <path
                d="M 88 15 C 88 12, 84 11, 83 14 C 82 11, 78 12, 78 15 C 78 18.5, 83 21.5, 83 21.5 C 83 21.5, 88 18.5, 88 15 Z"
                fill="#ff6b9d"
                stroke="#2a2620"
                strokeWidth="1.4"
              />
            )}
            {mood === "nap" && (
              <text
                x="80"
                y="16"
                className="fill-primary font-hand text-[14px] font-bold"
              >
                zZz
              </text>
            )}
          </g>
        </svg>
      </button>

      {/* Handwritten speech tag */}
      <button
        type="button"
        onClick={cycleMood}
        className="twin-pill bg-card px-2.5 py-1 mb-7 inline-flex items-center gap-1.5 cursor-pointer"
        aria-label="Toggle cat status"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
        <span className="font-hand text-base leading-none font-bold text-foreground">
          {MOOD_MESSAGES[mood]}
        </span>
      </button>
    </div>
  );
}
