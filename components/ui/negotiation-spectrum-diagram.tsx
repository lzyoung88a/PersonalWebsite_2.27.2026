'use client'
import React from 'react'

/**
 * Negotiation-intensity spectrum: notify → negotiate → bargain,
 * with example utterances and a marker showing where today's
 * AI assistants sit. Minimal line-art SVG, site theme aware.
 */
export function NegotiationSpectrumDiagram() {
  return (
    <svg
      viewBox="0 0 820 250"
      className="text-muted-foreground h-auto w-full"
      role="img"
      aria-label="A spectrum of negotiation intensity: notify, negotiate, bargain. Today's assistants sit at the notify end."
    >
      <defs>
        <marker
          id="ns-arrow"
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

      {/* axis */}
      <line
        x1="60"
        y1="70"
        x2="770"
        y2="70"
        stroke="currentColor"
        strokeWidth="1.4"
        markerEnd="url(#ns-arrow)"
      />
      <text x="700" y="52" textAnchor="end" fill="currentColor" fontSize="13.5">
        negotiation intensity →
      </text>

      {/* ticks */}
      <line
        x1="150"
        y1="62"
        x2="150"
        y2="78"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <line
        x1="410"
        y1="62"
        x2="410"
        y2="78"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <line
        x1="670"
        y1="62"
        x2="670"
        y2="78"
        stroke="currentColor"
        strokeWidth="1.4"
      />

      {/* labels */}
      <text
        x="150"
        y="108"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontWeight="500"
        letterSpacing="1.5"
      >
        NOTIFY
      </text>
      <text
        x="410"
        y="108"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontWeight="500"
        letterSpacing="1.5"
      >
        NEGOTIATE
      </text>
      <text
        x="670"
        y="108"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontWeight="500"
        letterSpacing="1.5"
      >
        BARGAIN
      </text>

      {/* utterances */}
      <text x="150" y="140" textAnchor="middle" fill="currentColor" fontSize="14">
        &quot;I&apos;ll raise your arm now.&quot;
      </text>
      <text
        x="150"
        y="160"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13"
      >
        refuse? no.
      </text>
      <text x="410" y="140" textAnchor="middle" fill="currentColor" fontSize="14">
        &quot;May I raise your arm?&quot;
      </text>
      <text
        x="410"
        y="160"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13"
      >
        refusal stops it
      </text>
      <text x="670" y="140" textAnchor="middle" fill="currentColor" fontSize="14">
        &quot;Just this once — please?&quot;
      </text>
      <text
        x="670"
        y="160"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13"
      >
        refusal re-opens the talk
      </text>

      {/* where assistants sit */}
      <path
        d="M 100 196 L 200 196"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeDasharray="4 4"
      />
      <text
        x="150"
        y="220"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13.5"
        fontStyle="italic"
      >
        where today&apos;s assistants sit —
      </text>
      <text
        x="150"
        y="239"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13.5"
        fontStyle="italic"
      >
        every one of them
      </text>
    </svg>
  )
}
