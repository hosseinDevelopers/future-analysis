import React from "react";

type Point = { year: number; value: number };

type Props = {
  data: Point[];
  width?: number;
  height?: number;
};

export default function LineChart({ data, width = 520, height = 180 }: Props) {
  const padding = 24;
  const xs = data.map((d) => d.year);
  const ys = data.map((d) => d.value);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const yRange = Math.max(1, maxY - minY);

  const xScale = (x: number) =>
    padding + ((x - xs[0]) / (xs[xs.length - 1] - xs[0])) * (width - 2 * padding);
  const yScale = (y: number) =>
    height - padding - ((y - minY) / yRange) * (height - 2 * padding);

  const path = data
    .map((d, i) => `${i === 0 ? "M" : "L"} ${xScale(d.year)} ${yScale(d.value)}`)
    .join(" ");

  return (
    <svg width={width} height={height} className="block max-w-full">
      <defs>
        <linearGradient id="stroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
        <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(34,211,238,0.25)" />
          <stop offset="100%" stopColor="rgba(17,24,39,0)" />
        </linearGradient>
      </defs>
      <path
        d={`${path} L ${xScale(xs[xs.length - 1])} ${height - padding} L ${xScale(
          xs[0]
        )} ${height - padding} Z`}
        fill="url(#fill)"
      />
      <path d={path} fill="none" stroke="url(#stroke)" strokeWidth={2.5} />
      {data.map((d, i) => (
        <circle
          key={i}
          cx={xScale(d.year)}
          cy={yScale(d.value)}
          r={3}
          className="fill-cyan-300"
        />
      ))}
    </svg>
  );
}
