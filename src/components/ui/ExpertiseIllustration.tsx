import React from "react";

export type IllustrationVariant = "analysis" | "data-ai" | "software";

interface ExpertiseIllustrationProps {
  variant: IllustrationVariant;
  index: string;
}

export const ExpertiseIllustration: React.FC<ExpertiseIllustrationProps> = ({
  variant,
  index,
}) => {
  if (variant === "analysis") {
    return (
      <div className="relative rounded-xl border-2 border-foreground/75 dark:border-primary/45 bg-[#d6e8ff] dark:bg-[#0f2342] overflow-hidden p-3">
        <span className="absolute top-2 left-2 z-10 px-2 py-0.5 text-[11px] font-mono font-bold bg-[#fff3a8] text-[#2a2620] border-[1.5px] border-[#2a2620] rounded-md shadow-[2px_2px_0px_#2a2620] -rotate-2">
          {index}
        </span>
        <svg
          viewBox="0 0 320 138"
          className="w-full h-32 select-none"
          aria-hidden="true"
        >
          {/* Graph grid inside frame */}
          <defs>
            <pattern id="grid-a" width="16" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M 16 0 L 0 0 0 16"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="320" height="138" fill="url(#grid-a)" />

          {/* Handwritten callout */}
          <text
            x="212"
            y="22"
            className="fill-[#d9472f] dark:fill-[#ff8a75]"
            style={{ fontFamily: "Caveat, cursive", fontSize: "16px", fontWeight: 700 }}
            transform="rotate(-3 212 22)"
          >
            3NF verified!
          </text>

          {/* Dashed workflow connectors */}
          <path
            d="M 88 68 L 122 68"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeOpacity="0.7"
          />
          <path
            d="M 176 68 L 210 68"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeOpacity="0.7"
          />
          <polygon points="122,64 129,68 122,72" fill="currentColor" fillOpacity="0.8" />
          <polygon points="210,64 217,68 210,72" fill="currentColor" fillOpacity="0.8" />

          {/* Node 1: SRS */}
          <rect
            x="18"
            y="45"
            width="70"
            height="46"
            rx="7"
            className="fill-white dark:fill-slate-900 stroke-foreground"
            strokeWidth="2"
          />
          <text
            x="53"
            y="65"
            textAnchor="middle"
            className="fill-foreground"
            style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "10px", fontWeight: 700 }}
          >
            SRS/PRD
          </text>
          <line x1="28" y1="75" x2="78" y2="75" stroke="#2f5bd3" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="28" y1="82" x2="64" y2="82" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />

          {/* Node 2: BPMN Gateway */}
          <polygon
            points="152,42 178,68 152,94 126,68"
            className="fill-[#fff3a8] dark:fill-[#5c4d14] stroke-foreground"
            strokeWidth="2"
          />
          <text
            x="152"
            y="71"
            textAnchor="middle"
            className="fill-[#2a2620] dark:fill-[#fff3a8]"
            style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "9px", fontWeight: 700 }}
          >
            BPMN
          </text>

          {/* Node 3: 3NF Table */}
          <rect
            x="217"
            y="38"
            width="86"
            height="62"
            rx="7"
            className="fill-white dark:fill-slate-900 stroke-foreground"
            strokeWidth="2"
          />
          <rect
            x="217"
            y="38"
            width="86"
            height="19"
            rx="5"
            className="fill-[#8ce296] dark:fill-[#1d5c2b]"
          />
          <text
            x="260"
            y="51"
            textAnchor="middle"
            className="fill-[#14532d] dark:fill-[#d7f5d9]"
            style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "9.5px", fontWeight: 700 }}
          >
            ERD_3NF
          </text>
          <text
            x="225"
            y="70"
            className="fill-foreground"
            style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "8.5px" }}
          >
            PK id_entity
          </text>
          <text
            x="225"
            y="83"
            className="fill-muted-foreground"
            style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "8.5px" }}
          >
            FK rule_id
          </text>
        </svg>
      </div>
    );
  }

  if (variant === "data-ai") {
    return (
      <div className="relative rounded-xl border-2 border-foreground/75 dark:border-primary/45 bg-[#fff3a8] dark:bg-[#2b2410] overflow-hidden p-3">
        <span className="absolute top-2 left-2 z-10 px-2 py-0.5 text-[11px] font-mono font-bold bg-[#d6e8ff] text-[#2a2620] border-[1.5px] border-[#2a2620] rounded-md shadow-[2px_2px_0px_#2a2620] rotate-2">
          {index}
        </span>
        <svg
          viewBox="0 0 320 138"
          className="w-full h-32 select-none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="grid-b" width="16" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M 16 0 L 0 0 0 16"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="320" height="138" fill="url(#grid-b)" />

          {/* Handwritten DM test callout */}
          <text
            x="206"
            y="24"
            className="fill-[#d9472f] dark:fill-[#ff8a75]"
            style={{ fontFamily: "Caveat, cursive", fontSize: "16px", fontWeight: 700 }}
            transform="rotate(-2 206 24)"
          >
            DM p &lt; 0.05!
          </text>

          {/* Left: ML Model neural architecture block */}
          <rect
            x="16"
            y="38"
            width="86"
            height="74"
            rx="8"
            className="fill-white dark:fill-slate-900 stroke-foreground"
            strokeWidth="2"
          />
          <rect
            x="16"
            y="38"
            width="86"
            height="19"
            rx="6"
            className="fill-[#8cbeff] dark:fill-[#1e3a6d]"
          />
          <text
            x="59"
            y="51"
            textAnchor="middle"
            className="fill-[#1e293b] dark:fill-[#d6e8ff]"
            style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "9.5px", fontWeight: 700 }}
          >
            ML MODEL
          </text>
          {/* Neural network connections */}
          <g stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2">
            <line x1="32" y1="70" x2="59" y2="70" />
            <line x1="32" y1="70" x2="59" y2="85" />
            <line x1="32" y1="85" x2="59" y2="70" />
            <line x1="32" y1="85" x2="59" y2="85" />
            <line x1="32" y1="85" x2="59" y2="100" />
            <line x1="32" y1="100" x2="59" y2="85" />
            <line x1="32" y1="100" x2="59" y2="100" />
            <line x1="59" y1="70" x2="86" y2="77" />
            <line x1="59" y1="85" x2="86" y2="77" />
            <line x1="59" y1="85" x2="86" y2="93" />
            <line x1="59" y1="100" x2="86" y2="93" />
          </g>
          {/* Input layer */}
          <circle cx="32" cy="70" r="4.5" className="fill-[#8cbeff] stroke-foreground" strokeWidth="1.3" />
          <circle cx="32" cy="85" r="4.5" className="fill-[#8cbeff] stroke-foreground" strokeWidth="1.3" />
          <circle cx="32" cy="100" r="4.5" className="fill-[#8cbeff] stroke-foreground" strokeWidth="1.3" />
          {/* Hidden layer */}
          <circle cx="59" cy="70" r="4.5" className="fill-[#8ce296] stroke-foreground" strokeWidth="1.3" />
          <circle cx="59" cy="85" r="4.5" className="fill-[#8ce296] stroke-foreground" strokeWidth="1.3" />
          <circle cx="59" cy="100" r="4.5" className="fill-[#8ce296] stroke-foreground" strokeWidth="1.3" />
          {/* Output layer */}
          <circle cx="86" cy="77" r="4.8" className="fill-[#ff92ba] stroke-foreground" strokeWidth="1.3" />
          <circle cx="86" cy="93" r="4.8" className="fill-[#ff92ba] stroke-foreground" strokeWidth="1.3" />

          {/* Connector */}
          <path
            d="M 102 74 L 126 74"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <polygon points="125,70 132,74 125,78" fill="currentColor" />

          {/* Right: Forecast Chart Card */}
          <rect
            x="132"
            y="34"
            width="172"
            height="82"
            rx="8"
            className="fill-white dark:fill-slate-900 stroke-foreground"
            strokeWidth="2"
          />
          {/* Axes */}
          <path d="M 148 46 L 148 102 L 290 102" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
          {/* Split line (anti-leakage boundary) */}
          <line x1="226" y1="45" x2="226" y2="102" stroke="#d9472f" strokeWidth="1.5" strokeDasharray="3 3" />
          <text
            x="230"
            y="57"
            className="fill-[#d9472f] dark:fill-[#ff8a75]"
            style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "7.5px", fontWeight: 700 }}
          >
            SPLIT
          </text>
          {/* Baseline gray dashed */}
          <path
            d="M 152 88 Q 182 72, 206 82 T 254 66 T 286 72"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
          {/* CEEMDAN-LSTM solid curve */}
          <path
            d="M 152 92 Q 178 65, 204 75 T 252 56 T 286 48"
            fill="none"
            stroke="#2f5bd3"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="286" cy="48" r="3.5" fill="#2f5bd3" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative rounded-xl border-2 border-foreground/75 dark:border-primary/45 bg-[#d7f5d9] dark:bg-[#10291b] overflow-hidden p-3">
      <span className="absolute top-2 left-2 z-10 px-2 py-0.5 text-[11px] font-mono font-bold bg-[#ffd3e2] text-[#2a2620] border-[1.5px] border-[#2a2620] rounded-md shadow-[2px_2px_0px_#2a2620] -rotate-2">
        {index}
      </span>
      <svg
        viewBox="0 0 320 138"
        className="w-full h-32 select-none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="grid-c" width="16" height="16" patternUnits="userSpaceOnUse">
            <path
              d="M 16 0 L 0 0 0 16"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="320" height="138" fill="url(#grid-c)" />

        <text
          x="208"
          y="22"
          className="fill-[#2f5bd3] dark:fill-[#90CAF9]"
          style={{ fontFamily: "Caveat, cursive", fontSize: "16px", fontWeight: 700 }}
          transform="rotate(2 208 22)"
        >
          Auth + Export
        </text>

        {/* Browser Window */}
        <rect
          x="16"
          y="38"
          width="90"
          height="68"
          rx="7"
          className="fill-white dark:fill-slate-900 stroke-foreground"
          strokeWidth="2"
        />
        <line x1="16" y1="53" x2="106" y2="53" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        <circle cx="26" cy="45.5" r="2.5" fill="#d9472f" />
        <circle cx="34" cy="45.5" r="2.5" fill="#ffde59" />
        <circle cx="42" cy="45.5" r="2.5" fill="#2f9e5b" />
        <rect x="25" y="61" width="72" height="10" rx="3" className="fill-[#8cbeff]/70" />
        <rect x="25" y="77" width="46" height="8" rx="2" className="fill-muted" />
        <rect x="25" y="90" width="60" height="8" rx="2" className="fill-muted" />

        {/* Arrow 1 */}
        <path d="M 106 72 L 130 72" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
        <polygon points="129,68 136,72 129,76" fill="currentColor" />

        {/* API / RBAC Gate */}
        <rect
          x="136"
          y="46"
          width="74"
          height="52"
          rx="7"
          className="fill-[#ffde59] dark:fill-[#544611] stroke-foreground"
          strokeWidth="2"
        />
        <text
          x="173"
          y="69"
          textAnchor="middle"
          className="fill-[#2a2620] dark:fill-[#fff3a8]"
          style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "9.5px", fontWeight: 700 }}
        >
          REST API
        </text>
        <text
          x="173"
          y="84"
          textAnchor="middle"
          className="fill-[#2a2620] dark:fill-[#ffe066]"
          style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "8px" }}
        >
          Auth / Roles
        </text>

        {/* Arrow 2 */}
        <path d="M 210 72 L 234 72" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
        <polygon points="233,68 240,72 233,76" fill="currentColor" />

        {/* Postgres + PDF/XLSX */}
        <rect
          x="240"
          y="36"
          width="64"
          height="32"
          rx="6"
          className="fill-white dark:fill-slate-900 stroke-foreground"
          strokeWidth="2"
        />
        <text
          x="272"
          y="55"
          textAnchor="middle"
          className="fill-foreground"
          style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "8.5px", fontWeight: 700 }}
        >
          PostgreSQL
        </text>

        <rect
          x="240"
          y="76"
          width="64"
          height="32"
          rx="6"
          className="fill-[#ffd3e2] dark:fill-[#4a1c2f] stroke-foreground"
          strokeWidth="2"
        />
        <text
          x="272"
          y="95"
          textAnchor="middle"
          className="fill-[#2a2620] dark:fill-[#ffd3e2]"
          style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "8.5px", fontWeight: 700 }}
        >
          PDF / XLSX
        </text>
      </svg>
    </div>
  );
};
