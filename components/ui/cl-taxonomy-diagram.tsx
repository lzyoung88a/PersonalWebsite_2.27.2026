'use client'
import React from 'react'

/**
 * Cognitive-load taxonomy diagram (intrinsic vs extraneous) for the
 * Theoretical Anchor section. Minimal line-art SVG following the
 * site's light/dark theme via currentColor.
 */
export function CLTaxonomyDiagram() {
  return (
    <svg
      viewBox="-70 0 900 260"
      className="text-muted-foreground h-auto w-full"
      role="img"
      aria-label="Cognitive load decomposes into intrinsic load from the task and extraneous load imposed by the environment"
    >
      {/* intrinsic */}
      <g>
        <rect
          x="220"
          y="28"
          width="320"
          height="54"
          rx="10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <text
          x="380"
          y="61"
          textAnchor="middle"
          fill="currentColor"
          fontSize="18"
          fontWeight="500"
          letterSpacing="0.5"
          className="text-foreground"
        >
          INTRINSIC COGNITIVE LOAD
        </text>
        <line
          x1="205"
          y1="55"
          x2="150"
          y2="55"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <text x="145" y="42" textAnchor="end" fill="currentColor" fontSize="19">
          inherent, unavoidable
        </text>
        <text x="145" y="60" textAnchor="end" fill="currentColor" fontSize="19">
          task load
        </text>
        <text x="145" y="78" textAnchor="end" fill="currentColor" fontSize="19">
          (e.g. task complexity)
        </text>
      </g>

      {/* extraneous */}
      <g>
        <rect
          x="220"
          y="112"
          width="320"
          height="54"
          rx="10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <text
          x="380"
          y="145"
          textAnchor="middle"
          fill="currentColor"
          fontSize="18"
          fontWeight="500"
          letterSpacing="0.5"
          className="text-foreground"
        >
          EXTRANEOUS COGNITIVE LOAD
        </text>
        <line
          x1="540"
          y1="139"
          x2="595"
          y2="139"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <text x="600" y="126" fill="currentColor" fontSize="19">
          additional load imposed
        </text>
        <text x="600" y="144" fill="currentColor" fontSize="19">
          by the environment
        </text>
        <text x="600" y="162" fill="currentColor" fontSize="19">
          (e.g. space design)
        </text>
      </g>

      {/* what the space can tune */}
      <text
        x="380"
        y="214"
        textAnchor="middle"
        fill="currentColor"
        fontSize="18"
        fontStyle="italic"
      >
        the latter is what a space can tune
      </text>
      <line
        x1="380"
        y1="180"
        x2="380"
        y2="196"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
    </svg>
  )
}
