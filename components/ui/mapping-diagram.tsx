'use client'
import React from 'react'

/**
 * Bidirectional-mapping diagram for the Mapping — Bidirectional Regulation
 * section: extraneous load decreases as openness rises; the system's job is
 * to pull the operating point back into the moderate zone.
 * Minimal line-art SVG following the site's light/dark theme.
 */
export function MappingDiagram() {
  return (
    <svg
      viewBox="0 0 760 480"
      className="text-muted-foreground h-auto w-full"
      role="img"
      aria-label="As openness rises, extraneous load falls; the system raises openness when load is elevated, lowers it when load is reduced, and holds within the moderate zone"
    >
      <defs>
        <marker
          id="md-arrow"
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

      {/* axes */}
      <line
        x1="70"
        y1="432"
        x2="70"
        y2="46"
        stroke="currentColor"
        strokeWidth="1.4"
        markerEnd="url(#md-arrow)"
      />
      <line
        x1="70"
        y1="432"
        x2="706"
        y2="432"
        stroke="currentColor"
        strokeWidth="1.4"
        markerEnd="url(#md-arrow)"
      />
      <text
        transform="translate(30 250) rotate(-90)"
        textAnchor="middle"
        fill="currentColor"
        fontSize="14"
      >
        extraneous load
      </text>
      <text x="690" y="462" textAnchor="end" fill="currentColor" fontSize="14">
        openness →
      </text>

      {/* moderate zone */}
      <rect
        x="70"
        y="182"
        width="630"
        height="66"
        fill="currentColor"
        fillOpacity="0.07"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="5 4"
      />
      <text x="688" y="200" textAnchor="end" fill="currentColor" fontSize="13.5">
        moderate zone
      </text>

      {/* load curve: symmetric sigmoid, inflection at the zone center */}
      <path
        d="M 95 50.1 C 105.0 50.3, 120.0 51.5, 125.0 51.8 C 135.0 52.6, 150.0 54.1, 155.0 54.6 C 165.0 55.8, 180.0 58.1, 185.0 58.9 C 195.0 60.7, 210.0 64.3, 215.0 65.4 C 225.0 68.2, 240.0 73.7, 245.0 75.3 C 255.0 79.4, 270.0 87.4, 275.0 89.8 C 285.0 95.7, 300.0 106.8, 305.0 110.2 C 315.0 118.2, 330.0 132.8, 335.0 137.4 C 345.0 147.5, 360.0 165.3, 365.0 170.8 C 375.0 182.7, 390.0 202.3, 395.0 208.5 C 405.0 221.2, 420.0 240.5, 425.0 246.9 C 435.0 259.2, 450.0 276.3, 455.0 282.1 C 465.0 292.9, 480.0 306.6, 485.0 311.5 C 495.0 320.1, 510.0 330.3, 515.0 334.1 C 525.0 340.6, 540.0 347.7, 545.0 350.4 C 555.0 355.0, 570.0 359.8, 575.0 361.7 C 585.0 364.8, 600.0 368.0, 605.0 369.2 C 615.0 371.3, 630.0 373.4, 635.0 374.2 C 645.0 375.6, 660.0 376.9, 665.0 377.4 L 688 378.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />

      {/* operating point 1: elevated → raise openness */}
      <circle cx="220" cy="67" r="5" fill="currentColor" />
      <line
        x1="238"
        y1="80"
        x2="368"
        y2="193"
        stroke="currentColor"
        strokeWidth="1.4"
        markerEnd="url(#md-arrow)"
      />
      <text x="88" y="44" fill="currentColor" fontSize="14">
        elevated → ↑ openness
      </text>
      <text x="88" y="62" fill="currentColor" fontSize="14">
        (simpler, brighter)
      </text>

      {/* operating point 2: within zone → hold */}
      <circle cx="400" cy="215" r="5" fill="currentColor" />
      <text x="400" y="286" textAnchor="middle" fill="currentColor" fontSize="14">
        within zone → hold
      </text>

      {/* operating point 3: reduced → lower openness */}
      <circle cx="580" cy="363" r="5" fill="currentColor" />
      <line
        x1="562"
        y1="352"
        x2="432"
        y2="238"
        stroke="currentColor"
        strokeWidth="1.4"
        markerEnd="url(#md-arrow)"
      />
      <text x="700" y="306" textAnchor="end" fill="currentColor" fontSize="14">
        reduced → ↓ openness
      </text>
      <text x="700" y="324" textAnchor="end" fill="currentColor" fontSize="14">
        (richer, more enclosed)
      </text>
    </svg>
  )
}
