'use client'
import React from 'react'

/**
 * Two-layer construct diagram: body ownership vs sense of agency.
 * EMS keeps ownership intact but collapses agency — and agency is an
 * attribution problem, which is social territory.
 * Minimal line-art SVG following the site's light/dark theme.
 */
export function AgencyLayersDiagram() {
  return (
    <svg
      viewBox="-40 0 860 250"
      className="text-muted-foreground h-auto w-full"
      role="img"
      aria-label="Body ownership survives EMS actuation; sense of agency does not. Ownership is a sensory problem, agency is an attribution problem."
    >
      {/* layer 1: ownership */}
      <rect
        x="0"
        y="14"
        width="390"
        height="170"
        rx="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <text
        x="24"
        y="52"
        fill="currentColor"
        fontSize="17"
        fontWeight="500"
        letterSpacing="1"
      >
        BODY OWNERSHIP
      </text>
      <text x="24" y="82" fill="currentColor" fontSize="14.5">
        &quot;this is my body&quot;
      </text>
      <text x="24" y="112" fill="currentColor" fontSize="14.5">
        preserved under EMS — the muscles,
      </text>
      <text x="24" y="132" fill="currentColor" fontSize="14.5">
        the skin, the proprioception all still
      </text>
      <text x="24" y="152" fill="currentColor" fontSize="14.5">
        report to you
      </text>

      {/* layer 2: agency */}
      <rect
        x="430"
        y="14"
        width="390"
        height="170"
        rx="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="6 4"
      />
      <text
        x="454"
        y="52"
        fill="currentColor"
        fontSize="17"
        fontWeight="500"
        letterSpacing="1"
      >
        SENSE OF AGENCY
      </text>
      <text x="454" y="82" fill="currentColor" fontSize="14.5">
        &quot;this is me acting&quot;
      </text>
      <text x="454" y="112" fill="currentColor" fontSize="14.5">
        collapses when the body moves without
      </text>
      <text x="454" y="132" fill="currentColor" fontSize="14.5">
        intention — the attribution &quot;who did
      </text>
      <text x="454" y="152" fill="currentColor" fontSize="14.5">
        that?&quot; has no answer
      </text>

      {/* punchline */}
      <text
        x="410"
        y="222"
        textAnchor="middle"
        fill="currentColor"
        fontSize="15"
        fontStyle="italic"
      >
        one is a sensory problem — the other is an attribution problem,
      </text>
      <text
        x="410"
        y="244"
        textAnchor="middle"
        fill="currentColor"
        fontSize="15"
        fontStyle="italic"
      >
        and attribution is social territory
      </text>
    </svg>
  )
}
