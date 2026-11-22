"use client";

import { useEffect } from "react";

export function LandingEffects() {
  useEffect(() => {
    const root = document.querySelector(".fl-land");
    if (!root || root.getAttribute("data-ready") === "1") return;
    root.setAttribute("data-ready", "1");
    root.querySelectorAll<HTMLElement>(".qa .q").forEach((question) => {
      question.setAttribute("role", "button");
      question.tabIndex = 0;
      const toggle = () => {
        const item = question.parentElement;
        if (!item) return;
        const wasOpen = item.classList.contains("open");
        root.querySelectorAll(".qa").forEach((other) => {
          other.classList.remove("open");
          const mark = other.querySelector(".pm");
          if (mark) mark.textContent = "+";
        });
        if (!wasOpen) {
          item.classList.add("open");
          const mark = item.querySelector(".pm");
          if (mark) mark.textContent = "−";
        }
      };
      question.addEventListener("click", toggle);
      question.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      });
    });

    const trail = root.querySelector("#trail");
    const done = root.querySelector("#done");
    const dots = root.querySelector("#daydots");
    const here = root.querySelector("#here") as HTMLElement | null;
    if (!(trail instanceof SVGPathElement) || !done || !dots) return;
    const length = trail.getTotalLength();
    const at = (day: number) => trail.getPointAtLength((length * (day - 1)) / 29);
    done.setAttribute("stroke-dasharray", `${length * (11 / 29)} ${length}`);
    const ns = "http://www.w3.org/2000/svg";
    for (let day = 1; day <= 30; day += 1) {
      const point = at(day);
      const circle = document.createElementNS(ns, "circle");
      circle.setAttribute("cx", String(point.x));
      circle.setAttribute("cy", String(point.y));
      if (day < 12) {
        circle.setAttribute("r", day === 1 ? "7" : "4.5");
        circle.setAttribute("fill", "#6D4AFF");
        circle.setAttribute("stroke", "#fff");
        circle.setAttribute("stroke-width", "2");
      } else if (day === 12) {
        circle.setAttribute("r", "13");
        circle.setAttribute("fill", "#fff");
        circle.setAttribute("stroke", "#6D4AFF");
        circle.setAttribute("stroke-width", "5");
        const halo = document.createElementNS(ns, "circle");
        halo.setAttribute("cx", String(point.x));
        halo.setAttribute("cy", String(point.y));
        halo.setAttribute("r", "26");
        halo.setAttribute("fill", "rgba(109,74,255,.14)");
        dots.appendChild(halo);
        if (here) {
          const width = 250;
          const left = Math.min(Math.max(8, point.x - 220), 600 - width - 8);
          here.style.left = `${left}px`;
          here.style.top = `${Math.max(8, point.y - 118)}px`;
        }
      } else if (day < 30) {
        circle.setAttribute("r", "4");
        circle.setAttribute("fill", "#fff");
        circle.setAttribute("stroke", "#B9B1E0");
        circle.setAttribute("stroke-width", "2");
      } else {
        continue;
      }
      dots.appendChild(circle);
      if (day === 7 || day === 21) {
        const label = document.createElementNS(ns, "text");
        const right = day !== 21;
        label.setAttribute("x", String(point.x + (right ? 14 : -14)));
        label.setAttribute("y", String(point.y + (day === 7 ? 22 : -6)));
        label.setAttribute("text-anchor", right ? "start" : "end");
        label.setAttribute("font-size", "10");
        label.setAttribute("letter-spacing", ".8");
        label.setAttribute("fill", day < 12 ? "#6D4AFF" : "#8A8B99");
        label.textContent = `WEEK ${day / 7} REVIEW`;
        dots.appendChild(label);
      }
    }
  }, []);
  return null;
}
