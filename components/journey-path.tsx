"use client";

import { useEffect, useRef } from "react";

interface JourneyPathProps {
  d: string;
  today: number;
  doneTo?: number;
  miss?: number[];
  width: number;
  height: number;
  sw?: number;
  reviewLabels?: boolean;
  labels?: number[];
  labelDy?: Record<number, number>;
  finished?: boolean;
  className?: string;
}

export function JourneyPath({
  d,
  today,
  doneTo,
  miss = [],
  width,
  height,
  sw = 1,
  reviewLabels = false,
  labels,
  labelDy = {},
  finished = false,
  className,
}: JourneyPathProps) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    svg.replaceChildren();
    const ns = "http://www.w3.org/2000/svg";
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    svg.appendChild(path);
    const length = path.getTotalLength();
    const at = (day: number) => path.getPointAtLength((length * (day - 1)) / 29);
    const end = at(30);
    const before = path.getPointAtLength(length - 1);
    const angle = Math.atan2(end.y - before.y, end.x - before.x) + Math.PI / 2;
    const reach = (day: number) => {
      if (finished) return 1;
      return Math.max(0, (day - 1) / 29);
    };

    const add = (node: SVGElement) => svg.appendChild(node);
    const stroke = (node: SVGPathElement, color: string, widthPx: number, dash?: string) => {
      node.setAttribute("fill", "none");
      node.setAttribute("stroke", color);
      node.setAttribute("stroke-width", String(widthPx * sw));
      node.setAttribute("stroke-linecap", "round");
      if (dash) node.setAttribute("stroke-dasharray", dash);
    };

    const base = path.cloneNode() as SVGPathElement;
    stroke(base, "#E4E1F2", 16);
    add(base);
    const future = path.cloneNode() as SVGPathElement;
    stroke(future, "#C9C3E8", 3, `${5 * sw} ${7 * sw}`);
    add(future);
    const progress = path.cloneNode() as SVGPathElement;
    stroke(progress, "#6D4AFF", 4);
    progress.setAttribute("stroke-dasharray", `${length * reach(doneTo ?? today)} ${length}`);
    add(progress);

    const line = document.createElementNS(ns, "line");
    const reachLine = 18 * sw;
    line.setAttribute("x1", String(end.x - Math.cos(angle) * reachLine));
    line.setAttribute("y1", String(end.y - Math.sin(angle) * reachLine));
    line.setAttribute("x2", String(end.x + Math.cos(angle) * reachLine));
    line.setAttribute("y2", String(end.y + Math.sin(angle) * reachLine));
    line.setAttribute("stroke", "#FFC53D");
    line.setAttribute("stroke-width", String(5 * sw));
    line.setAttribute("stroke-linecap", "round");
    add(line);

    const markerDay = finished ? 30 : today;
    if (markerDay >= 1 && markerDay <= 30) {
      const point = at(markerDay);
      const halo = document.createElementNS(ns, "circle");
      halo.setAttribute("cx", String(point.x));
      halo.setAttribute("cy", String(point.y));
      halo.setAttribute("r", String(22 * sw));
      halo.setAttribute("fill", "rgba(109,74,255,.12)");
      add(halo);
      const ring = document.createElementNS(ns, "circle");
      ring.setAttribute("cx", String(point.x));
      ring.setAttribute("cy", String(point.y));
      ring.setAttribute("r", String(9 * sw));
      ring.setAttribute("fill", "#fff");
      ring.setAttribute("stroke", "#6D4AFF");
      ring.setAttribute("stroke-width", String(4 * sw));
      add(ring);
    }

    for (let day = 1; day <= 30; day += 1) {
      if (day === markerDay) continue;
      const point = at(day);
      if (day % 7 === 0) {
        const diamond = document.createElementNS(ns, "rect");
        const size = 8 * sw;
        diamond.setAttribute("x", String(point.x - size / 2));
        diamond.setAttribute("y", String(point.y - size / 2));
        diamond.setAttribute("width", String(size));
        diamond.setAttribute("height", String(size));
        diamond.setAttribute("rx", "2");
        diamond.setAttribute("transform", `rotate(45 ${point.x} ${point.y})`);
        diamond.setAttribute("fill", day < markerDay ? "#6D4AFF" : "#fff");
        diamond.setAttribute("stroke", day < markerDay ? "#6D4AFF" : "#B9B1E0");
        diamond.setAttribute("stroke-width", String(2 * sw));
        add(diamond);
        if (reviewLabels && (!labels || labels.includes(day / 7))) {
          const text = document.createElementNS(ns, "text");
          text.setAttribute("x", String(point.x));
          text.setAttribute("y", String(point.y + (labelDy[day] ?? 22)));
          text.setAttribute("text-anchor", "middle");
          text.setAttribute("font-size", String(10 * sw));
          text.setAttribute("letter-spacing", "0.8");
          text.setAttribute("fill", day < markerDay ? "#6D4AFF" : "#8A8B99");
          text.setAttribute("font-family", "var(--font-jetbrains), ui-monospace, monospace");
          text.textContent = `WEEK ${day / 7} REVIEW`;
          add(text);
        }
        continue;
      }
      const circle = document.createElementNS(ns, "circle");
      circle.setAttribute("cx", String(point.x));
      circle.setAttribute("cy", String(point.y));
      if (miss.includes(day)) {
        circle.setAttribute("r", String(6 * sw));
        circle.setAttribute("fill", "#fff");
        circle.setAttribute("stroke", "#C4281C");
        circle.setAttribute("stroke-width", String(2 * sw));
        circle.setAttribute("stroke-dasharray", `${2 * sw} ${2 * sw}`);
      } else if (day < markerDay) {
        circle.setAttribute("r", String((day === 1 ? 6 : 4.5) * sw));
        circle.setAttribute("fill", "#6D4AFF");
      } else {
        circle.setAttribute("r", String(4 * sw));
        circle.setAttribute("fill", "#fff");
        circle.setAttribute("stroke", "#C9C3E8");
        circle.setAttribute("stroke-width", String(2 * sw));
      }
      add(circle);
    }
  }, [d, doneTo, finished, height, labelDy, labels, miss, reviewLabels, sw, today, width]);

  return (
    <svg
      ref={ref}
      className={className}
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={finished ? "Finished the 30 days" : `Day ${today} of 30`}
    />
  );
}
