/**
 * HISTORIE KLIENTÓW (studia przypadku)
 *
 * Wpisy z `przyklad: true` to teksty robocze - obowiązują te same zasady
 * co w opinie.ts (etykieta „Przykład” + noindex całej strony).
 */

/**
 * Film do porównania „przed / po”.
 * Surowe nagrania wrzuć do folderu wideo-zrodla/ i uruchom `npm run wideo` -
 * skrypt przygotuje plik MP4 i klatkę-poster w public/video/. Potem wpisz tu ścieżki,
 * np. src: "/video/historia-1-przed.mp4", poster: "/video/historia-1-przed.webp".
 * Bez `src` na stronie jest placeholder z opisem kadru.
 */
export type Klip = { opis: string; src?: string; poster?: string };

export type Historia = {
  kto: string;
  zCzym: string;
  coZrobilismy: string;
  coSieZmienilo: string;
  /** Np. „4 sesje · 5 tygodni” - puste, jeśli nieznane */
  sesje?: string;
  /** Dwa krótkie filmy 9:16 w pętli, pokazywane obok siebie */
  wideo: { przed: Klip; po: Klip };
  przyklad?: boolean;
};

// Teksty robocze: ułożone pod to, co widać na nagraniach. Do zastąpienia prawdziwymi historiami klientów.
export const historie: Historia[] = [
  {
    kto: "Senior ze sztywnymi barkami",
    zCzym: "Ręce zatrzymywały się na wysokości barków. Sięgnięcie do górnej szafki czy założenie kurtki wymagało kombinowania.",
    coZrobilismy: "Praca z obręczą barkową, klatką piersiową i górą pleców oraz dwa proste ruchy do powtarzania rano.",
    coSieZmienilo: "Unosi obie ręce bokiem aż nad głowę - płynnie i bez pomagania sobie tułowiem.",
    wideo: {
      przed: { opis: "uniesienie rąk bokiem nad głowę, widok z przodu - przed wizytą", src: "/video/przed-1.mp4", poster: "/video/przed-1.webp" },
      po: { opis: "uniesienie rąk bokiem nad głowę, widok z przodu - po wizycie", src: "/video/po-1.mp4", poster: "/video/po-1.webp" },
    },
    przyklad: true,
  },
  {
    kto: "Klientka ze sztywnym, ostrożnym chodem",
    zCzym: "Chodziła krótkim, niepewnym krokiem, ze sztywnymi biodrami i wzrokiem wbitym w podłogę.",
    coZrobilismy: "Praca z biodrami, pośladkami i dolną częścią pleców, a potem nauka swobodniejszego kroku.",
    coSieZmienilo: "Idzie pewniej i dłuższym krokiem, z uniesioną głową i luźno pracującymi rękami.",
    wideo: {
      przed: { opis: "chód w stronę kamery - przed wizytą", src: "/video/przed-2.mp4", poster: "/video/przed-2.webp" },
      po: { opis: "chód w stronę kamery - po wizycie", src: "/video/po-2.mp4", poster: "/video/po-2.webp" },
    },
    przyklad: true,
  },
  {
    kto: "Klient z zablokowanym skłonem",
    zCzym: "W skłonie dłonie zatrzymywały się na wysokości kolan. Plecy i tył ud nie puszczały dalej.",
    coZrobilismy: "Praca z dolną częścią pleców, pośladkami i tyłem nóg oraz krótkie rozciąganie na co dzień.",
    coSieZmienilo: "Przy prostych kolanach sięga dłońmi do stóp.",
    wideo: {
      przed: { opis: "skłon w przód, widok z boku - przed wizytą", src: "/video/przed-3.mp4", poster: "/video/przed-3.webp" },
      po: { opis: "skłon w przód, widok z boku - po wizycie", src: "/video/po-3.mp4", poster: "/video/po-3.webp" },
    },
    przyklad: true,
  },
  {
    kto: "Klientka z ograniczonym ruchem w biodrze",
    zCzym: "Trudność z uniesieniem nogi w staniu. Kolano szło nisko, a tułów uciekał na bok, żeby pomóc.",
    coZrobilismy: "Praca z tkankami bioder, pośladków i ud oraz proste ćwiczenie do powtarzania w domu.",
    coSieZmienilo: "Noga idzie wyraźnie wyżej i swobodniej, bez przechylania całego ciała.",
    wideo: {
      przed: { opis: "uniesienie nogi w staniu - przed wizytą", src: "/video/przed-4.mp4", poster: "/video/przed-4.webp" },
      po: { opis: "uniesienie nogi w staniu - po wizycie", src: "/video/po-4.mp4", poster: "/video/po-4.webp" },
    },
    przyklad: true,
  },
];
