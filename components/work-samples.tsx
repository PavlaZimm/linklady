"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
const credits: Record<string, string> = Object.fromEntries(
  ["space", "autoschool", "traseto", "lake", "fly"].map((key, i) => [
    key,
    [
      "Osvětlená část Měsíce ve 12 UTC · Astronomy Engine",
      "Příprava na řidičák · Mapa autoškol",
      "Aplikace pro dopravce · Přepravy a doklady",
      "Obsahový web · Cestování",
      "Webová aplikace · Letecká data",
    ][i],
  ]),
);
export default function WorkSamples() {
  const [tab, setTab] = useState("space");
  useEffect(() => {
    function fromHash() {
      const id = location.hash.slice(1);
      if (Object.hasOwn(credits, id)) {
        setTab(id);
        document.getElementById("vlastni")?.scrollIntoView();
      }
    }
    window.addEventListener("hashchange", fromHash);
    fromHash();
    let disposed = false;
    const day = document.querySelector<HTMLInputElement>("#day")!,
      slide = document.querySelector<HTMLInputElement>("#slide")!,
      output = document.querySelector<HTMLOutputElement>("#space output")!;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        import("astronomy-engine")
          .then((Astronomy) => {
            if (disposed) return;
            const ctx = document
              .querySelector<HTMLCanvasElement>("#space canvas")!
              .getContext("2d")!;

            let seed = 99;
            function rnd() {
              seed = (seed * 16807) % 2147483647;
              return seed / 2147483647;
            }
            const dots: number[][] = [];
            for (let y = -275; y <= 275; y += 6)
              for (let x = -275; x <= 275; x += 6) {
                const z = 275 * 275 - x * x - y * y;
                if (z > 0)
                  dots.push([
                    x,
                    y,
                    Math.sqrt(z),
                    1.85 + rnd() * 1.45 + 0.32 * Math.sin((x + y) / 25),
                  ]);
              }
            const now = new Date();
            day.value = new Date(
              now.getTime() - now.getTimezoneOffset() * 60000,
            )
              .toISOString()
              .slice(0, 10);
            let base = day.valueAsNumber;
            function showMoon() {
              const date = new Date(day.value + "T12:00:00Z"),
                a = Astronomy.MoonPhase(date),
                p = Astronomy.Illumination(
                  Astronomy.Body.Moon,
                  date,
                ).phase_fraction;
              const name =
                a < 5 || a >= 355
                  ? "Nov"
                  : a < 85
                    ? "Dorůstající srpek"
                    : a < 95
                      ? "První čtvrť"
                      : a < 175
                        ? "Dorůstající Měsíc"
                        : a < 185
                          ? "Úplněk"
                          : a < 265
                            ? "Ubývající Měsíc"
                            : a < 275
                              ? "Poslední čtvrť"
                              : "Ubývající srpek";
              output.textContent = name + " · " + Math.round(p * 100) + " %";
              slide.setAttribute(
                "aria-valuetext",
                date.toLocaleDateString("cs-CZ", { timeZone: "UTC" }),
              );
              ctx.setTransform(1, 0, 0, 1, 648, 350);
              ctx.clearRect(-650, -350, 1300, 700);
              seed = 551;
              function dot(x: number, y: number, r: number, color: string) {
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, 2 * Math.PI);
                ctx.fill();
              }
              for (let i = 0; i < 180; i++)
                dot(
                  rnd() * 1250 - 625,
                  rnd() * 680 - 340,
                  rnd() * 2.2 + 0.65,
                  "#dedcd0",
                );
              function orbit(from: number, to: number) {
                ctx.beginPath();
                ctx.strokeStyle = "#ff5a30";
                ctx.lineWidth = 3;
                ctx.ellipse(0, 0, 562, 123, -0.42, from, to);
                ctx.stroke();
              }
              orbit(Math.PI, 2 * Math.PI);
              dot(0, 0, 278, "#343432");
              const cos = 1 - 2 * p,
                sin =
                  Math.sqrt(Math.max(0, 1 - cos * cos)) * (a < 180 ? 1 : -1);
              for (const [x, y, z, r] of dots) {
                const lit = x * sin - z * cos > 0;
                dot(x, y, lit ? r : 1.4, lit ? "#fff5dc" : "#56544e");
              }
              orbit(0, Math.PI);
              const t = (a * Math.PI) / 180,
                u = 562 * Math.cos(t),
                v = 123 * Math.sin(t);
              const x = u * Math.cos(0.42) + v * Math.sin(0.42),
                y = v * Math.cos(0.42) - u * Math.sin(0.42);
              if (v > 0 || Math.hypot(x, y) > 280) dot(x, y, 14, "#ff5429");
            }
            function limits() {
              slide.min =
                "" + Math.max(-15, (Date.parse(day.min) - base) / 86400000);
              slide.max =
                "" + Math.min(15, (Date.parse(day.max) - base) / 86400000);
            }
            day.onchange = () => {
              if (day.value && day.validity.valid) {
                base = day.valueAsNumber;
                slide.value = "0";
                limits();
                showMoon();
              } else day.valueAsNumber = base + slide.valueAsNumber * 86400000;
            };
            slide.oninput = () => {
              day.valueAsNumber = base + slide.valueAsNumber * 86400000;
              showMoon();
            };
            limits();
            showMoon();
          })
          .catch(() => {
            output.textContent = "Výpočet se nepodařilo načíst.";
          });
      },
      { rootMargin: "450px" },
    );
    observer.observe(document.getElementById("vlastni")!);
    return () => {
      observer.disconnect();
      disposed = true;
      day.onchange = null;
      slide.oninput = null;
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);
  return (
    <section className="show" id="vlastni">
      <div className="tabs">
        <h2>Vlastní projekty</h2>
        <div>
          <button
            aria-pressed={tab === "space"}
            onClick={() => setTab("space")}
            aria-controls="space"
          >
            SpaceLady
          </button>
          <button
            aria-pressed={tab === "autoschool"}
            onClick={() => setTab("autoschool")}
            aria-controls="autoschool"
          >
            Autoschool
          </button>
          <button
            aria-pressed={tab === "traseto"}
            onClick={() => setTab("traseto")}
            aria-controls="traseto"
          >
            Traseto
          </button>
          <button
            aria-pressed={tab === "lake"}
            onClick={() => setTab("lake")}
            aria-controls="lake"
          >
            Attersee
          </button>
          <button
            aria-pressed={tab === "fly"}
            onClick={() => setTab("fly")}
            aria-controls="fly"
          >
            FlyQueens
          </button>
        </div>
      </div>
      <article className="demo" id="space" hidden={tab !== "space"}>
        <div className="desc">
          <h3>SpaceLady</h3>
          <p>
            Jak bude vypadat Měsíc v den vašich narozenin? Vyberte si datum a
            zkuste kousek mého průvodce noční oblohou.
          </p>
          <Link className="line" href="/projekty/spacelady">
            O projektu
          </Link>
        </div>
        <div className="visual">
          <canvas width="1295" height="700" aria-hidden="true"></canvas>
          <input
            type="range"
            min="-15"
            max="15"
            defaultValue="0"
            id="slide"
            aria-label="Posunout datum o počet dní"
          />
          <div className="dates">
            <input
              type="date"
              id="day"
              min="1900-01-01"
              max="2100-12-31"
              aria-label="Datum fáze Měsíce"
            />
            <output htmlFor="day slide" aria-live="polite"></output>
          </div>
        </div>
      </article>
      <article className="demo" id="autoschool" hidden={tab !== "autoschool"}>
        <div className="desc">
          <h3>Autoschool</h3>
          <p>
            Kdo má na křižovatce přednost? Vyzkoušejte si otázky k řidičáku,
            přečtěte si vysvětlení a najděte autoškolu poblíž.
          </p>
          <Link className="line" href="/projekty/autoschool">
            O projektu
          </Link>
        </div>
        <a
          className="visual"
          href="https://autoschool.cz/"
          target="_blank"
          rel="noopener"
        >
          <Image
            width={1250}
            height={660}
            sizes="(max-width:760px) 90vw, 44vw"
            loading="lazy"
            src="/showcase/autoschool.cz.webp"
            alt="Autoschool s ukázkovou otázkou o přednosti na křižovatce"
          />
        </a>
      </article>
      <article className="demo" id="traseto" hidden={tab !== "traseto"}>
        <div className="desc">
          <h3>Traseto</h3>
          <p>
            Řidič po předání nákladu vyfotí doklady telefonem. V kanceláři hned
            vidí, kde doklady chybí a které přepravy už můžou fakturovat.
          </p>
          <Link className="line" href="/projekty/traseto">
            O projektu
          </Link>
        </div>
        <a
          className="visual"
          href="https://traseto.cz/"
          target="_blank"
          rel="noopener"
        >
          <Image
            width={1250}
            height={660}
            sizes="(max-width:760px) 90vw, 44vw"
            loading="lazy"
            src="/showcase/traseto.cz.webp"
            alt="Traseto s přehledem přeprav a stavem dokladů"
          />
        </a>
      </article>
      <article className="demo" id="lake" hidden={tab !== "lake"}>
        <div className="desc">
          <h3>Attersee</h3>
          <p>
            Kam k vodě a odkud vyrazit do hor? V průvodci po rakouských jezerech
            propojuju výlety s tipy na koupání a ubytování.
          </p>
          <Link className="line" href="/projekty/attersee">
            O projektu
          </Link>
        </div>
        <a
          className="visual"
          href="https://attersee.cz/"
          target="_blank"
          rel="noopener"
        >
          <Image
            width={1250}
            height={660}
            sizes="(max-width:760px) 90vw, 44vw"
            loading="lazy"
            src="/showcase/attersee.webp"
            alt="Otevřít průvodce Attersee"
          />
        </a>
      </article>
      <article className="demo" id="fly" hidden={tab !== "fly"}>
        <div className="desc">
          <h3>FlyQueens</h3>
          <p>
            Stačí znát číslo letu a datum. Aplikace načte letecká data a ukáže
            dostupné časy i stav spoje.
          </p>
          <Link className="line" href="/projekty/flyqueens">
            O projektu
          </Link>
        </div>
        <a
          className="visual"
          href="https://www.flyqueens.cz/"
          target="_blank"
          rel="noopener"
        >
          <Image
            width={1250}
            height={660}
            sizes="(max-width:760px) 90vw, 44vw"
            loading="lazy"
            src="/showcase/www.flyqueens.webp"
            alt="Otevřít vyhledávání letů"
          />
        </a>
      </article>
      <div className="credit">
        <span id="source">{credits[tab]}</span>
        <Link href="/projekty">Všechny projekty</Link>
      </div>
    </section>
  );
}
