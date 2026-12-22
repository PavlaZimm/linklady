"use client";
import { useState, useRef, type PointerEvent } from "react";
import Link from "next/link";
export default function InteractiveHero() {
  const start = useRef<number | null>(null);
  const [{ mode, offset }, update] = useState({ mode: "", offset: 0 });
  function set(mode: string, offset = 0) {
    update({ mode, offset });
  }
  function reset() {
    set("");
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.target instanceof Element && e.target.closest(".extra"))
      return set("ai");
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.max(
      -140,
      Math.min(
        140,
        (e.pointerType === "touch" ? 1 : -1) *
          ((e.clientX - r.left) / r.width - 0.5) *
          410,
      ),
    );
    set(x > 40 ? "web" : x < -40 ? "seo" : "", x);
  }
  return (
    <div
      className="hero"
      data-mode={mode}
      onPointerMove={move}
      onPointerDown={(e) => {
        start.current = e.pointerType === "touch" ? e.clientX : null;
      }}
      onClickCapture={(e) => {
        if (
          e.detail &&
          start.current !== null &&
          Math.abs(start.current - e.clientX) > 10
        )
          e.preventDefault();
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onBlur={reset}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) {
          const i = Array.from(e.currentTarget.querySelectorAll("a")).findIndex(
            (a) => a.isSameNode(e.target),
          );
          set(["web", "seo", "ai"][i], [140, -140, 0][i]);
        }
      }}
    >
      <svg
        className="overlay"
        viewBox="19 63 320 340"
        preserveAspectRatio="xMidYMax meet"
        role="img"
        aria-label="Pavla Zimmermannová, portrét napůl jako červený sítotisk a napůl jako fotografie"
      >
        <defs>
          <clipPath id="profile">
            <path d="M102 290L117 224 Q118 219 131 214L143 209Q145 197 145 185L146 156Q145 139 150 126Q153 115 162 108Q168 101 179 101Q194 99 205 111Q216 120 220 145L224 169L229 192Q234 207 245 211Q257 216 261 229L279 299L265 303Q268 348 245 403H109Q105 396 100 380Q94 351 104 293Z" />
          </clipPath>
          <clipPath id="split">
            <rect
              id="cut"
              style={{ transform: "translateX(" + offset + "px)" }}
              x="-200"
              y="0"
              width="379"
              height="480"
            />
          </clipPath>
          <pattern
            id="dots"
            width="1.25"
            height="1.25"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(30)"
          >
            <circle cx=".6" cy=".6" r=".29" fill="#14100e" />
          </pattern>
          <filter id="soft">
            <feGaussianBlur stdDeviation="2" />
          </filter>
          <mask
            id="tips"
            maskUnits="userSpaceOnUse"
            x="110"
            y="208"
            width="145"
            height="65"
          >
            <path
              fill="white"
              filter="url(#soft)"
              d="M119 230L158 223L156 259L117 262Z M189 223H243L242 254L179 255Z"
            />
          </mask>
          <g id="p">
            <image href="/showcase/pavla.webp" width="319.2" height="480" />
            <image
              href="/showcase/prameny.webp"
              x="-4"
              y="-3"
              width="319.2"
              height="480"
              mask="url(#tips)"
            />
          </g>
          <filter id="print" colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.07 .07 .12 .92 1 1 1" />
              <feFuncG
                type="table"
                tableValues="0.06 .06 .08 .19 .27 .55 .92"
              />
              <feFuncB type="table" tableValues="0.05 .05 .07 .07 .1 .35 .79" />
            </feComponentTransfer>
          </filter>
        </defs>
        <circle cx="180" cy="247" r="134" fill="#e7e5df" />
        <g clipPath="url(#split)">
          <circle cx="180" cy="247" r="134" fill="#ff4925" />
        </g>
        <g
          className="ink web"
          transform="translate(43 144) rotate(-10) scale(.8)"
        >
          <path
            className="trace"
            pathLength="1"
            fill="#faf8ef"
            d="M0 0H107V85H0ZM0 16H107M10 28H54V73H10ZM65 31H95M65 39H90M65 47H94M65 62H80"
          />
          <path strokeWidth="4" strokeDasharray=".1 7" d="M9 8h19" />
          <path fill="#fff" d="M63 51l27 17-11 2 6 13-7 3-6-13-8 9Z" />
        </g>
        <g
          className="ink seo"
          transform="translate(246 146) rotate(7) scale(.77)"
        >
          <path
            fill="#faf8ef"
            d="M0 0H101A11 11 0 0 1 101 22H0A11 11 0 0 1 0 0Z"
          />
          <circle cx="2" cy="10" r="4" />
          <path d="M5 13l4 4M19 11h34" />
          <path
            stroke="#e83a16"
            strokeWidth="3"
            className="trace"
            pathLength="1"
            d="M0 100L23 80L40 86L65 56L75 63L108 30M94 30H108V44"
          />
          <path d="M5 112h106" />
        </g>
        <g className="ink ai">
          <path
            className="trace"
            pathLength="1"
            d="M68 178V144Q68 124 88 124H270Q290 124 290 144V178M68 215V280Q68 304 92 304H266Q290 304 290 280V215"
          />
          <path
            className="flow"
            d="M68 178V144Q68 124 88 124H270Q290 124 290 144V178M68 215V280Q68 304 92 304H266Q290 304 290 280V215"
            stroke="white"
            strokeWidth="3"
          />
          <g fill="#faf8ef">
            <circle cx="68" cy="196" r="27" />
            <circle cx="290" cy="196" r="27" />
            <circle cx="107" cy="304" r="13" />
            <circle cx="251" cy="304" r="13" />
          </g>
          <path
            d="M53 186H83V206H53ZM53 186L68 198L83 186M278 195L287 204L302 188M102 304h10m-5-5v10M247 300l8 8m-8 0 8-8"
            strokeWidth="2.4"
          />
        </g>
        <g clipPath="url(#profile)">
          <use href="#p" />
          <g clipPath="url(#split)">
            <use href="#p" filter="url(#print)" />
            <rect
              x="0"
              y="0"
              width="320"
              height="480"
              fill="url(#dots)"
              opacity=".55"
            />
          </g>
        </g>
      </svg>
      <h1 aria-label="Weby, SEO a AI aplikace pro firmy od Pavly Zimmermannové">
        <Link className="side" href="/sluzby/tvorba-webu">
          <span className="label">weby</span>
          <span className="note">
            Od první skici po
            <br />
            spuštění webu.
          </span>
        </Link>
        <Link className="side" href="/sluzby/seo">
          <span className="label">SEO</span>
          <span className="note">
            Audit, obsah a lepší
            <br />
            pozice ve vyhledávání.
          </span>
        </Link>
      </h1>
      <Link className="extra ai-link" href="/sluzby/ai-automatizace">
        <svg
          width="28"
          height="22"
          viewBox="0 0 28 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M6 11H14V4H21M14 11V18H21" />
          <circle cx="4" cy="11" r="3" />
          <circle cx="24" cy="4" r="3" />
          <circle cx="24" cy="18" r="3" />
        </svg>
        AI aplikace
      </Link>
    </div>
  );
}
