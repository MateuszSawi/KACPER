"use client";

import clsx from "clsx";
import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Gwiazdki } from "@/components/ui/Gwiazdki";
import { nazwyZrodel, ocenaOpinii, type Opinia } from "@/data/opinie";
import styles from "./Opinie.module.scss";

/** Ile opinii widać od razu: na telefonie mniej, żeby sekcja nie była zbyt długa */
const NA_START = 6;
const NA_START_TELEFON = 3;

/** Kolory kółek z inicjałem - jak na wizytówce Google, każdy czytelny z białą literą */
const KOLORY = ["#1a73e8", "#188038", "#b06000", "#8430ce", "#c5221f", "#007b83", "#c2185b"];

const mniejRuchu = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Po zmianie wysokości sekcji animacje wejścia niżej na stronie muszą przeliczyć swoje pozycje */
const odswiezAnimacje = () => {
  if (mniejRuchu()) return;
  import("@/lib/gsap").then(({ ScrollTrigger }) => ScrollTrigger.refresh());
};

/**
 * Blok, który dostaje atrybut data-in, gdy wjedzie w ekran - style uruchamiają wtedy
 * jego animacje (np. gwiazdki zapalające się po kolei). Dzieje się to raz.
 */
export function Wejscie({ children, ...reszta }: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting) return;
        el.dataset.in = "";
        io.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} {...reszta}>
      {children}
    </div>
  );
}

/** Znak Google w czterech kolorach */
export function ZnakGoogle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

/**
 * Jedna opinia w układzie znanym z Google: kółko z inicjałem, imię, gwiazdki, treść.
 * Długa treść jest przycięta do kilku linii; „Więcej” rozwija ją w miejscu.
 * Cały tekst jest w kodzie HTML od początku - przycięcie jest tylko wizualne.
 */
function Karta({ opinia, nr, className }: { opinia: Opinia; nr: number; className?: string }) {
  const tekst = opinia.calosc ?? opinia.tresc;
  const imie = opinia.imie || "Klient";
  const [otwarta, setOtwarta] = useState(false);
  // przed pomiarem zgadujemy po długości, żeby przycisk nie mrugał po załadowaniu strony
  const [zaDluga, setZaDluga] = useState(tekst.length > 260);
  const p = useRef<HTMLParagraphElement>(null);
  const id = `opinia-${nr}`;
  // wysokości tekstu potrzebne do płynnego rozsuwania i zwijania
  const przed = useRef<number | null>(null);
  const zwinieta = useRef(0);
  const wRuchu = useRef(false);
  const zwijanie = useRef<Animation | null>(null);

  // Rozwijanie: tekst jest już cały, pole rozsuwa się od poprzedniej wysokości do pełnej
  useLayoutEffect(() => {
    const el = p.current;
    const od = przed.current;
    przed.current = null;
    // Zwijanie skończone: tekst jest już przycięty, więc można puścić wysokość trzymaną przez animację.
    // Dzieje się to przed odmalowaniem ekranu - karta ani na chwilę nie wraca do pełnej wysokości.
    if (!otwarta) {
      zwijanie.current?.cancel();
      zwijanie.current = null;
      return;
    }
    if (!el || od === null) return;
    if (mniejRuchu() || !el.animate) return odswiezAnimacje();
    const cel = el.getBoundingClientRect().height;
    el.animate([{ height: `${od}px` }, { height: `${cel}px` }], {
      duration: 600,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    }).onfinish = odswiezAnimacje;
  }, [otwarta]);

  const przelacz = () => {
    const el = p.current;
    if (!el || wRuchu.current) return;
    const h = el.getBoundingClientRect().height;
    if (!otwarta) {
      zwinieta.current = h;
      przed.current = h;
      setOtwarta(true);
      return;
    }
    const koniec = () => {
      wRuchu.current = false;
      setOtwarta(false);
      requestAnimationFrame(odswiezAnimacje);
    };
    if (mniejRuchu() || !el.animate || !zwinieta.current) return koniec();
    // Zwijanie: najpierw pole się zsuwa, dopiero na końcu tekst jest przycinany wielokropkiem
    wRuchu.current = true;
    // fill: "forwards" - po zakończeniu pole zostaje niskie, dopóki React nie przytnie tekstu
    zwijanie.current = el.animate([{ height: `${h}px` }, { height: `${zwinieta.current}px` }], {
      duration: 450,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      fill: "forwards",
    });
    zwijanie.current.onfinish = koniec;
  };

  // Czy tekst faktycznie nie mieści się w przyciętym polu - zależy od szerokości karty
  useEffect(() => {
    const el = p.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      // rozwinięta albo ukryta karta nie ma czego mierzyć
      if (!el.classList.contains(styles.clamp) || !el.clientHeight) return;
      setZaDluga(el.scrollHeight > el.clientHeight + 1);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <li className={clsx(styles.card, className)}>
      <figure>
        <figcaption className={styles.who}>
          <span className={styles.avatar} style={{ background: KOLORY[nr % KOLORY.length] }} aria-hidden="true">
            {imie.charAt(0).toUpperCase()}
          </span>
          <span className={styles.meta}>
            <span className={styles.name}>{imie}</span>
            <span className={styles.rate}>
              <Gwiazdki className={styles.stars} label={ocenaOpinii} />
              {opinia.przyklad && <span className="przyklad">Przykład</span>}
            </span>
          </span>
          {opinia.zrodlo === "google" && (
            <span className={styles.from}>
              <ZnakGoogle className={styles.g} />
              <span className="srOnly">{nazwyZrodel.google}</span>
            </span>
          )}
          {opinia.zrodlo === "booksy" && <span className={clsx(styles.from, styles.booksy)}>{nazwyZrodel.booksy}</span>}
        </figcaption>

        <blockquote>
          <p ref={p} id={id} className={clsx(styles.text, !otwarta && styles.clamp)}>
            {tekst}
          </p>
        </blockquote>

        {zaDluga && (
          <button
            type="button"
            className={styles.more}
            aria-expanded={otwarta}
            aria-controls={id}
            onClick={przelacz}
          >
            {otwarta ? "Mniej" : "Więcej"}
            <span className="srOnly"> - opinia: {imie}</span>
          </button>
        )}
      </figure>
    </li>
  );
}

/**
 * Lista opinii: siatka kart, na start kilka pierwszych, reszta po kliknięciu „Pokaż więcej opinii”;
 * ten sam przycisk („Pokaż mniej opinii”) zwija listę z powrotem.
 * `children` to dodatkowe przyciski obok (link do wszystkich opinii w Google).
 */
export function ListaOpinii({ opinie, children }: { opinie: Opinia[]; children?: ReactNode }) {
  const [wszystkie, setWszystkie] = useState(false);
  const n = opinie.length;
  const grid = useRef<HTMLUListElement>(null);
  const przycisk = useRef<HTMLButtonElement>(null);
  // gdzie na ekranie był przycisk tuż przed zwinięciem listy
  const miejsce = useRef<number | null>(null);

  // Po zwinięciu lista robi się dużo krótsza. Przewijamy stronę o tyle, żeby przycisk został
  // w tym samym miejscu ekranu - inaczej użytkownik wylądowałby kilka sekcji niżej.
  useLayoutEffect(() => {
    const bylo = miejsce.current;
    miejsce.current = null;
    if (bylo === null || !przycisk.current) return;
    const roznica = przycisk.current.getBoundingClientRect().top - bylo;
    if (roznica) window.scrollBy({ top: roznica, behavior: "instant" });
  }, [wszystkie]);

  // Karty wchodzą po kolei: każda, gdy wjedzie w ekran; te, które wjeżdżają razem
  // (jeden rząd, karty odsłonięte przyciskiem), dostają rosnące opóźnienie.
  useEffect(() => {
    const ul = grid.current;
    if (!ul) return;
    const io = new IntersectionObserver(
      (wpisy) => {
        let kolejna = 0;
        for (const w of wpisy) {
          if (!w.isIntersecting) continue;
          const el = w.target as HTMLElement;
          el.style.setProperty("--d", `${kolejna++ * 110}ms`);
          el.dataset.in = "";
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    ul.querySelectorAll(":scope > li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <div className={styles.list}>
      <ul ref={grid} className={styles.grid}>
        {opinie.map((o, k) => (
          <Karta
            key={k}
            opinia={o}
            nr={k}
            className={clsx(
              !wszystkie && k >= NA_START && styles.hidden,
              !wszystkie && k >= NA_START_TELEFON && k < NA_START && styles.hiddenMob,
            )}
          />
        ))}
      </ul>

      <div className={styles.actions} data-reveal>
        {n > NA_START_TELEFON && (
          <button
            ref={przycisk}
            type="button"
            aria-expanded={wszystkie}
            className={clsx("btn", "btn--ghost", styles.showAll, n <= NA_START && styles.showAllMob)}
            data-track={wszystkie ? "mniej-opinii" : "wiecej-opinii"}
            data-section="opinie"
            onClick={(e) => {
              if (wszystkie) miejsce.current = e.currentTarget.getBoundingClientRect().top;
              setWszystkie(!wszystkie);
              requestAnimationFrame(odswiezAnimacje);
            }}
          >
            <span>{wszystkie ? "Pokaż mniej opinii" : "Pokaż więcej opinii"}</span>
            <svg className={clsx(styles.chev, wszystkie && styles.chevUp)} viewBox="0 0 18 18" aria-hidden="true">
              <path d="m4 7 5 5 5-5" />
            </svg>
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
