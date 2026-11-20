'use client'
import React from 'react'

/**
 * Closed-loop diagram for the redesigned Mind-Adaptive Space pipeline.
 * Minimal line-art SVG that follows the site's light/dark theme via
 * currentColor and tailwind text color classes.
 */
export function AdaptiveLoopDiagram() {
  const nodes = [
    {
      x: 360,
      y: 74,
      title: '1 · Sense',
      sub: 'Muse 2 EEG + Quest 2',
    },
    {
      x: 588,
      y: 300,
      title: '2 · Estimate',
      sub: 'frontal θ/α · baseline-corrected',
    },
    {
      x: 360,
      y: 526,
      title: '3 · Map',
      sub: 'zone-based · bidirectional · rate-limited',
    },
    {
      x: 132,
      y: 300,
      title: '4 · Re-render',
      sub: 'Grasshopper × Unity · openness ±',
    },
  ]

  // Clockwise arc arrows between the four nodes (radius ~168 around center 360,300)
  // arcs: top->right, right->bottom, bottom->left, left->top
  const arcs = [
    'M 470 120 A 175 175 0 0 1 540 210', // top -> right
    'M 540 390 A 175 175 0 0 1 470 480', // right -> bottom
    'M 250 480 A 175 175 0 0 1 180 390', // bottom -> left
    'M 180 210 A 175 175 0 0 1 250 120', // left -> top
  ]

  return (
    <svg
      viewBox="0 0 720 600"
      className="text-muted-foreground h-auto w-full"
      role="img"
      aria-label="Closed loop: Sense, Estimate, Map, Re-render, with N-back calibration feeding estimation"
    >
      <defs>
        <marker
          id="ald-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 9 5 L 0 9" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </marker>
      </defs>

      {/* loop arcs */}
      {arcs.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          markerEnd="url(#ald-arrow)"
        />
      ))}

      {/* center user */}
      <g className="text-foreground" transform="translate(360 300)">
        <circle cx="0" cy="-16" r="11" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M -20 26 C -20 6, 20 6, 20 26"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <text
          y="48"
          textAnchor="middle"
          fill="currentColor"
          fontSize="13"
          className="text-foreground"
        >
          User
        </text>
      </g>

      {/* nodes */}
      {nodes.map((n) => (
        <g key={n.title} transform={`translate(${n.x} ${n.y})`}>
          <rect
            x="-108"
            y="-30"
            width="216"
            height="60"
            rx="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <text
            y="-6"
            textAnchor="middle"
            fill="currentColor"
            fontSize="15"
            fontWeight="500"
            className="text-foreground"
          >
            {n.title}
          </text>
          <text y="16" textAnchor="middle" fill="currentColor" fontSize="11.5">
            {n.sub}
          </text>
        </g>
      ))}

      {/* one-time calibration (dashed) */}
      <g transform="translate(600 74)" strokeDasharray="5 4">
        <rect
          x="-104"
          y="-30"
          width="208"
          height="60"
          rx="10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <text
          y="-6"
          textAnchor="middle"
          fill="currentColor"
          fontSize="14"
          fontWeight="500"
          className="text-foreground"
          strokeDasharray="0"
        >
          0 · Calibration
        </text>
        <text y="16" textAnchor="middle" fill="currentColor" fontSize="11.5" strokeDasharray="0">
          N-back · one-time, per user
        </text>
      </g>
      <path
        d="M 600 108 C 600 170, 596 200, 592 236"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="5 4"
        markerEnd="url(#ald-arrow)"
      />
      <text x="616" y="180" fill="currentColor" fontSize="11">
        validates metric &amp;
      </text>
      <text x="616" y="196" fill="currentColor" fontSize="11">
        sets baseline
      </text>
    </svg>
  )
}
