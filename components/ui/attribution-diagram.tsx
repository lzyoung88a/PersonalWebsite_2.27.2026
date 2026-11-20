'use client'
import React from 'react'

/**
 * Attribution-flow diagram: my arm moved — who did that?
 * Three candidate answers: "I did" (unavailable under unintended EMS),
 * "no one" (uncanny), "we did" (joint agency — the proposed target).
 * Minimal line-art SVG following the site's light/dark theme.
 */
export function AttributionDiagram() {
  return (
    <svg
      viewBox="0 0 820 360"
      className="text-muted-foreground h-auto w-full"
      role="img"
      aria-label="When the arm moves without intention, the question who did that has three possible answers: I did, no one, or we did. The proposal targets the third."
    >
      <defs>
        <marker
          id="att-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path
            d="M 0 1 L 9 5 L 0 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </marker>
      </defs>

      {/* source question */}
      <rect
        x="250"
        y="16"
        width="320"
        height="58"
        rx="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <text
        x="410"
        y="41"
        textAnchor="middle"
        fill="currentColor"
        fontSize="15"
      >
        my arm moved — and I didn&apos;t
      </text>
      <text
        x="410"
        y="61"
        textAnchor="middle"
        fill="currentColor"
        fontSize="15"
      >
        intend it. who did that?
      </text>

      {/* branches */}
      <line
        x1="330"
        y1="74"
        x2="140"
        y2="136"
        stroke="currentColor"
        strokeWidth="1.3"
        markerEnd="url(#att-arrow)"
      />
      <line
        x1="410"
        y1="74"
        x2="410"
        y2="136"
        stroke="currentColor"
        strokeWidth="1.3"
        markerEnd="url(#att-arrow)"
      />
      <line
        x1="490"
        y1="74"
        x2="680"
        y2="136"
        stroke="currentColor"
        strokeWidth="1.3"
        markerEnd="url(#att-arrow)"
      />

      {/* answer 1: I did — unavailable */}
      <text
        x="110"
        y="166"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
      >
        &quot;I did&quot;
      </text>
      <text
        x="110"
        y="190"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13.5"
      >
        self-agency — the
      </text>
      <text
        x="110"
        y="208"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13.5"
      >
        physics says no
      </text>
      <line
        x1="58"
        y1="150"
        x2="162"
        y2="216"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeDasharray="4 4"
      />

      {/* answer 2: no one — uncanny */}
      <text
        x="410"
        y="166"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
      >
        &quot;no one&quot;
      </text>
      <text
        x="410"
        y="190"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13.5"
      >
        a nameless force moved
      </text>
      <text
        x="410"
        y="208"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13.5"
      >
        my body — uncanny valley
      </text>

      {/* answer 3: we did — target */}
      <rect
        x="580"
        y="140"
        width="200"
        height="84"
        rx="10"
        fill="currentColor"
        fillOpacity="0.07"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <text
        x="680"
        y="172"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontWeight="500"
      >
        &quot;we did&quot;
      </text>
      <text
        x="680"
        y="196"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13.5"
      >
        joint agency — a shared
      </text>
      <text
        x="680"
        y="214"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13.5"
      >
        attribution, by design
      </text>

      {/* explanation line */}
      <text
        x="410"
        y="282"
        textAnchor="middle"
        fill="currentColor"
        fontSize="15"
        fontStyle="italic"
      >
        give the involuntary movement an attributable, negotiable subject —
      </text>
      <text
        x="410"
        y="306"
        textAnchor="middle"
        fill="currentColor"
        fontSize="15"
        fontStyle="italic"
      >
        and &quot;my body, out of control&quot; can become &quot;something we did together&quot;
      </text>
    </svg>
  )
}
