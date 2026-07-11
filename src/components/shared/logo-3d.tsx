"use client";

import * as React from "react";

/**
 * 3D-rendered Suchona Labs mark.
 *
 * The logo is three slanted parallelogram slabs (rhombus-shaped bars)
 * stacked diagonally to read as the Suchona "S" mark — each slab is its
 * own extruded 3D bar. The shape was derived from /public/logo.svg.
 *
 * Depth is faked with stacked offset copies of the front polygon along
 * the light direction (upper-left → lower-right). The front face uses a
 * bright orange gradient; the side layers graduate from deep maroon (back)
 * to burnt orange (mid), mimicking a hard light from above-left. A soft
 * drop shadow sits beneath the form.
 *
 * Coordinates live on a 200×200 viewBox. `depth` controls the number of
 * extruded layers, `step` the per-layer offset.
 */

type Props = {
  className?: string;
  /** Number of stacked layers used to fake extrusion depth. */
  depth?: number;
  /** Pixel offset per layer along the light axis. */
  step?: number;
  /** Inline styles passthrough. */
  style?: React.CSSProperties;
};

// One slanted parallelogram slab — a "rhombus bar".
// Width along the bar axis (left-to-right diagonally), thickness perpendicular.
// Designed to span ~180 of the 200-unit viewBox.
const SLAB_HEIGHT = 32; // vertical thickness
const SLAB_WIDTH = 180; // horizontal length along the diagonal
const SLOPE = -0.55; // negative slope: top-left → bottom-right slant

/**
 * Build the 4-corner points of one parallelogram slab.
 * Anchor = top-left corner of the slab.
 */
function slab(
  ax: number,
  ay: number,
  width = SLAB_WIDTH,
  height = SLAB_HEIGHT,
  slope = SLOPE,
) {
  // Top-left, Top-right (width to the right and down by slope),
  // Bottom-right (drop straight down by height),
  // Bottom-left (drop straight down by height)
  const dx = width;
  const dy = width * slope; // negative because slope < 0
  return [
    [ax, ay],
    [ax + dx, ay + dy],
    [ax + dx, ay + dy + height],
    [ax, ay + height],
  ] as const;
}

function poly(points: ReadonlyArray<readonly [number, number]>) {
  return points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
}

// Three slabs, stacked diagonally with a small gap so the "S" reads.
// Anchors chosen so the full mark sits centered in the 200×200 viewBox.
const SLABS = [
  slab(8, 28), // top slab
  slab(28, 78), // middle slab
  slab(48, 128), // bottom slab
];

export function Logo3D({ className, depth = 30, step = 1.3, style }: Props) {
  // Unique gradient ids so multiple instances don't clash.
  const uid = React.useId().replace(/:/g, "");
  const topGradId = `l3d-top-${uid}`;
  const sideGradId = `l3d-side-${uid}`;
  const shadowId = `l3d-shadow-${uid}`;
  const rimId = `l3d-rim-${uid}`;

  const slabs = SLABS.map((p) => poly(p));

  // Light vector: light comes from upper-left → shadow falls to lower-right.
  // So we offset each back layer UP-LEFT of the front (front-most layer is at +dx,+dy).
  const lx = step;
  const ly = step * 0.55;

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Suchona Labs 3D mark"
      role="img"
    >
      <defs>
        {/* Front face: bright orange highlight from upper-left */}
        <linearGradient
          id={topGradId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#ffc28a" />
          <stop offset="35%" stopColor="#ff8a3d" />
          <stop offset="100%" stopColor="#ff5a00" />
        </linearGradient>

        {/* Side-face palette per layer (used as fill on the back-to-front stack) */}
        <linearGradient
          id={sideGradId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#c44400" />
          <stop offset="100%" stopColor="#5a1a00" />
        </linearGradient>

        {/* Soft drop shadow */}
        <radialGradient id={shadowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>

        {/* Specular rim highlight along the upper-left edge */}
        <linearGradient id={rimId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Drop shadow under the mark */}
      <ellipse cx="100" cy="186" rx="78" ry="9" fill={`url(#${shadowId})`} />

      {/* Extrusion stack: back → front.
          Each layer is the full logo shape, offset along (-lx, -ly)
          (i.e. front-most layer is shifted to lower-right by depth*lx). */}
      <g>
        {Array.from({ length: depth }).map((_, i) => {
          const t = i / (depth - 1); // 0 = back, 1 = front
          const dx = (depth - 1 - i) * lx;
          const dy = (depth - 1 - i) * ly;
          // Blend side color: very dark back → mid burnt-orange front
          const r = Math.round(0x5a + (0xc4 - 0x5a) * t);
          const g = Math.round(0x1a + (0x44 - 0x1a) * t);
          const b = Math.round(0x00 + (0x00 - 0x00) * t);
          const fill = `rgb(${r}, ${g}, ${b})`;
          return (
            <g key={i} transform={`translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`}>
              {slabs.map((pts, j) => (
                <polygon key={j} points={pts} fill={fill} />
              ))}
            </g>
          );
        })}
      </g>

      {/* Front face: bright gradient on top of the stack */}
      <g transform={`translate(${((depth - 1) * lx).toFixed(2)}, ${((depth - 1) * ly).toFixed(2)})`}>
        {slabs.map((pts, j) => (
          <polygon key={j} points={pts} fill={`url(#${topGradId})`} />
        ))}

        {/* Specular highlight strip on upper-left of each slab */}
        {SLABS.map((corners) => {
          const [tl, tr, , bl] = corners;
          // Thin strip along top edge, ~6 units thick perpendicular to top
          const stripPts = poly([
            tl,
            tr,
            [tr[0] - 4, tr[1] + 6],
            [tl[0] - 4, tl[1] + 6],
          ]);
          return (
            <polygon
              key={`hl-${corners[0][0]}`}
              points={stripPts}
              fill={`url(#${rimId})`}
              opacity="0.7"
            />
          );
        })}

        {/* Subtle outer rim on the front face for crispness */}
        {slabs.map((pts, j) => (
          <polygon
            key={`rim-${j}`}
            points={pts}
            fill="none"
            stroke="#fff"
            strokeOpacity="0.35"
            strokeWidth="0.6"
          />
        ))}
      </g>
    </svg>
  );
}
