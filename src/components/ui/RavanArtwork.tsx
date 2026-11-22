"use client";

import { useId, useRef } from "react";
import { useArtworkPause, type ArtworkProps } from "./artwork-pause";
import "./ravan-artwork.css";

function FilmReel({ x, y, brass }: { x: number; y: number; brass: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="35" fill="#292334" stroke="#8f665f" strokeWidth="2" />
      <g className="ravan-reel">
        <circle r="31" fill={brass} stroke="#f0cfa2" />
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={angle}
            transform={`rotate(${angle})`}
            cy="-18"
            rx="8"
            ry="9"
            fill="#282433"
            stroke="#93695c"
          />
        ))}
        <circle r="6" fill="#493846" stroke="#fae7c3" strokeWidth="2" />
      </g>
    </g>
  );
}

/** A twin-reel projector with a threaded film loop and a warm lens beam. */
export function RavanArtwork({
  active = true,
  preview = false,
}: ArtworkProps = {}) {
  const host = useRef<HTMLDivElement>(null);
  const id = useId();
  const brass = `url(#${id}-brass)`;
  useArtworkPause(host, active && !preview);
  return (
    <div ref={host} className="ui-art ravan-artwork" aria-hidden="true">
      <div className="ravan-projector">
        <svg viewBox="0 0 300 300" focusable="false">
          <defs>
            <linearGradient id={`${id}-brass`} x2=".35" y2="1">
              <stop stopColor="#fff0cb" />
              <stop offset=".48" stopColor="#dfb784" />
              <stop offset="1" stopColor="#aa7565" />
            </linearGradient>
            <linearGradient id={`${id}-enamel`} x2=".15" y2="1">
              <stop stopColor="#7d6370" />
              <stop offset=".3" stopColor="#5d495a" />
              <stop offset="1" stopColor="#322a3b" />
            </linearGradient>
            <linearGradient id={`${id}-beam`}>
              <stop stopColor="#fff4ca" stopOpacity=".94" />
              <stop offset=".45" stopColor="#ffc78c" stopOpacity=".5" />
              <stop offset="1" stopColor="#ed9987" stopOpacity=".06" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="#6d5360" strokeWidth=".9">
            <circle cx="150" cy="150" r="125" />
            <circle cx="150" cy="150" r="118" strokeDasharray="1 8" />
          </g>
          <ellipse cx="136" cy="231" rx="92" ry="6" fill="#100f1b" />
          <path
            className="ravan-beam"
            d="M193 153L279 112V210L193 168Z"
            fill={`url(#${id}-beam)`}
          />
          <g strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M92 98L114 147M164 89L140 146"
              fill="none"
              stroke="#ad8579"
              strokeWidth="9"
            />
            <path
              d="M64 110Q65 132 82 143L89 159M185 102Q201 131 168 144"
              fill="none"
              stroke="#e5b789"
              strokeWidth="2"
            />
            <FilmReel x={94} y={100} brass={brass} />
            <FilmReel x={165} y={88} brass={brass} />
            <path
              d="M109 193L98 226H85L99 191M146 190L169 226H156L131 193"
              fill={brass}
              stroke="#88695e"
            />
            <rect
              x="72"
              y="137"
              width="100"
              height="61"
              rx="10"
              fill={`url(#${id}-enamel)`}
              stroke="#d9ae90"
              strokeWidth="2"
            />
            <path d="M79 148H164M79 185H164" stroke="#a18589" />
            <g stroke="#d0aa90" strokeWidth="2.5">
              <path d="M84 156H105M84 162H105M84 168H105M84 174H105" />
            </g>
            <circle cx="145" cy="167" r="9" fill="#292535" stroke="#bca193" />
            <path d="M145 167L149 163" stroke="#f2ce9f" strokeWidth="2" />
            <path
              d="M172 154L191 149V173L172 169Z"
              fill={brass}
              stroke="#9f796d"
            />
            <rect x="189" y="148" width="7" height="26" rx="3" fill="#fbe7be" />
            <path
              d="M82 228H102M155 228H173"
              stroke="#bd9986"
              strokeWidth="4"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
