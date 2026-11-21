/**
 * JEDNO ŹRÓDŁO PRAWDY - wszystkie dane firmy.
 * Niczego stąd nie hardkoduj w komponentach.
 * Pola „[UZUPEŁNIJ: ...]” trzeba wypełnić przed publikacją (lista w README.md).
 */

export const site = {
  nazwa: "Gabinet Terapii Manualnej Kacper Łapiński",
  /** Krótka forma do logotypu w nagłówku */
  nazwaKrotka: "Kacper Łapiński",
  terapeuta: "Kacper Łapiński",
  /** Pełny adres strony, bez końcowego ukośnika */
  url: "https://example.pl", // [UZUPEŁNIJ: domena]
  jezyk: "pl-PL",

  kontakt: {
    telefon: "+48 726 400 409",
    /** Numer w formacie do linku tel: (np. +48500600700) */
    telefonHref: "+48726400409",
    email: "naturopatakacperlapinski@gmail.com",
    emailHref: "naturopatakacperlapinski@gmail.com",
  },

  adres: {
    ulica: "ul. Lotników 4",
    kod: "84-230",
    miasto: "Rumia",
    region: "pomorskie",
    kraj: "PL",
    /** Współrzędne gabinetu z wizytówki Google Maps - do danych strukturalnych */
    geo: { lat: 54.5780302, lng: 18.3887459 },
  },

  godziny: [
    // [UZUPEŁNIJ: godziny otwarcia]
    { dni: "Poniedziałek – piątek", od: "09:00", do: "20:00", schema: ["Mo", "Tu", "We", "Th", "Fr"] },
    { dni: "Sobota", od: "09:00", do: "14:00", schema: ["Sa"] },
  ],

  linki: {
    /** Profil Booksy - tu prowadzi każde „Zarezerwuj” */
    booksy: "https://booksy.com/pl-pl/instant-experiences/widget/252373?instant_experiences_enabled=true",
    /** Wizytówka gabinetu w Google Maps, otwarta na zakładce z opiniami */
    opinieGoogle:
      "https://www.google.com/maps/place/Gabinet+Terapii+Manualnej+Kacper+%C5%81api%C5%84ski/@54.5780302,18.386171,1156m/data=!3m1!1e3!4m8!3m7!1s0x46fda5fbb3df0ac3:0xcf97335decf7c6b7!8m2!3d54.5780302!4d18.3887459!9m1!1b1!16s%2Fg%2F11vzdwjm1n",
    /** Przycisk „Zobacz wszystkie opinie w Google” pod księgą opinii */
    wszystkieOpinie:
      "https://www.google.com/maps/place/Gabinet+Terapii+Manualnej+Kacper+%C5%81api%C5%84ski/@54.5780302,18.386171,1156m/data=!3m1!1e3!4m8!3m7!1s0x46fda5fbb3df0ac3:0xcf97335decf7c6b7!8m2!3d54.5780302!4d18.3887459!9m1!1b1!16s%2Fg%2F11vzdwjm1n",
    instagram: "", // [UZUPEŁNIJ] - puste = nie pokazuj
    facebook: "", // [UZUPEŁNIJ]
  },

  dojazd: {
    /** Orientacyjne czasy dojazdu autem - [UZUPEŁNIJ po ustaleniu adresu] */
    czasy: [
      { miasto: "Reda", minuty: 10 },
      { miasto: "Wejherowo", minuty: 20 },
      { miasto: "Gdynia", minuty: 25 },
    ],
  },

  terapeutaInfo: {
    kwalifikacje: [
      "Technik masażysta (NPWZ 2100200559)",
      "Naturoterapeuta",
    ],
  },

  /** Badge w hero - bez liczby opinii, żeby nie trzeba było go aktualizować */
  ocena: { wartosc: "5,0", zrodlo: "ocena klientów w Booksy i Google", przyklad: true },

  hero: {
    /** Zdjęcie w tle - slug z scripts/obrazy.mjs ("" = nastrojowy placeholder) */
    obraz: "hero",
    /** Opcjonalne wideo w tle (ścieżka w /public); zdjęcie służy wtedy jako poster */
    wideo: "", // np. "/video/hero.mp4"
  },

  analityka: {
    /** Plausible (bez cookies). Puste = analityka wyłączona. Podaj samą domenę. */
    plausibleDomena: "",
  },
} as const;

export const telHref = `tel:${site.kontakt.telefonHref}`;
export const mailHref = `mailto:${site.kontakt.emailHref}`;
export const adresLinia = `${site.adres.ulica}, ${site.adres.kod} ${site.adres.miasto}`;
