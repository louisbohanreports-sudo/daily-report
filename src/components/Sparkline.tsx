"use client";

import { useEffect, useRef } from "react";
import { useInView } from "motion/react";

interface SparklineProps {
  data: number[];
  color?: string;
  height?: number;
  width?: number;
}

export default function Sparkline({
  data,
  color = "#10b981",
  height = 32,
  width = 80,
}: SparklineProps) {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const padding = 2;

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
    const y = height - padding - ((d - min) / range) * (height - 2 * padding);
    return `${x},${y}`;
  });

  const pathD = `M${points.join(" L")}`;

  const gradientId = `sparkline-grad-${data.join("")}`.replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg
      ref={ref}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="flex-shrink-0"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="100%" stopColor={color} stopOpacity="1" />
        </linearGradient>
      </defs>
      {isInView && (
        <>
          {/* Area fill */}
          <path
            d={`${pathD} L${width - padding},${height - padding} L${padding},${height - padding} Z`}
            fill={`url(#${gradientId})`}
            opacity={0.1}
          />
          {/* Line */}
          <path
            d={pathD}
            fill="none"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="sparkline-path"
            style={{
              strokeDasharray: 200,
              strokeDashoffset: 0,
              transition: "stroke-dashoffset 1s ease-out",
            }}
          />
          {/* End dot */}
          <circle
            cx={points[points.length - 1].split(",")[0]}
            cy={points[points.length - 1].split(",")[1]}
            r="2"
            fill={color}
          />
        </>
      )}
    </svg>
  );
}
