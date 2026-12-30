/**
 * OPINIE KLIENTÓW - prawdziwe, z Booksy i Google, każda z oceną 5 gwiazdek.
 *
 * Zasady (decyzja właściciela):
 * - treść zostaje taka, jak napisał klient - niczego nie wycinamy ani nie dopisujemy
 * - poprawiamy wyłącznie zapis: interpunkcję, wielkość liter, literówki; bez emotikonów
 * - na karcie widać kilka pierwszych linii opinii, przycisk „Więcej” rozwija cały tekst;
 *   przy najdłuższych opiniach cały tekst jest w polu `calosc`, a `tresc` to wersja skrócona („...”)
 * - wpis z `przyklad: true` byłby treścią roboczą: dostaje etykietę „Przykład”
 *   i wyłącza indeksowanie całej strony (patrz README)
 *
 * Kolejność na liście = kolejność kart w sekcji Opinie (pierwsze 6 widać od razu, na telefonie 3).
 */

export type Opinia = {
  tresc: string;
  /** Pełna treść opinii, jeśli `tresc` jest skrócona (kończy się „...”) - to ona trafia na kartę */
  calosc?: string;
  /** Imię klienta - puste, jeśli nieznane */
  imie?: string;
  /** Skąd jest opinia - na karcie pojawia się wtedy znak Google albo Booksy. Puste = bez znaku. */
  zrodlo?: "google" | "booksy";
  przyklad?: boolean;
};

/** Nazwy serwisów, z których pochodzą opinie */
export const nazwyZrodel = { google: "Google", booksy: "Booksy" } as const;

/** Opis pięciu gwiazdek obok imienia - czytany przez czytniki ekranu zamiast ikon */
export const ocenaOpinii = "Ocena: 5 na 5 gwiazdek";

/** Podpis pod średnią oceną w sekcji Opinie */
export const opisOpinii = "Średnia ocena klientów w Google i Booksy";

export const opinie: Opinia[] = [
  {
    imie: "Jakub",
    tresc:
      "Korzystam z usług Kacpra już od jakiegoś czasu. Wcześniej miałem do czynienia z innymi osobami z jego branży. Zmagałem się z bólem pleców (prawa łopatka). Podczas wizyty Kacper sprawdził mi całe ciało i już po pierwszym spotkaniu poczułem dużą różnicę. Dużo siedzę i wiem, że to niekorzystnie wpływa na mój kręgosłup i spięcia w nogach (również od biegania), dlatego spotykam się z Kacprem regularnie...",
    calosc:
      "Korzystam z usług Kacpra już od jakiegoś czasu. Wcześniej miałem do czynienia z innymi osobami z jego branży. Zmagałem się z bólem pleców (prawa łopatka). Podczas wizyty Kacper sprawdził mi całe ciało i już po pierwszym spotkaniu poczułem dużą różnicę. Dużo siedzę i wiem, że to niekorzystnie wpływa na mój kręgosłup i spięcia w nogach (również od biegania), dlatego spotykam się z Kacprem regularnie. Najbardziej zależało mi na skuteczności, bo to jedyna miara, jaką się kierowałem w wyborze tego specjalisty. Osobiście polecam Kacpra Łapińskiego jako skutecznego specjalistę w swoim fachu.",
  },
  {
    imie: "Agnieszka",
    tresc:
      "Powodem mojego zgłoszenia się do p. Kacpra była silna rwa kulszowa, a ponadto RZS - czyli ciągłe bóle stawów. Najbardziej dokuczliwy był ból stawu biodrowego - w tej samej okolicy co rwa. Muszę się tu przyznać, że moje nastawienie do fizjoterapii było negatywne - te próby, które wcześniej podjęłam, zakończyły się tylko chwilowym zmniejszeniem bólu, a po kilku dniach wszystkie dolegliwości wracały. Natomiast już pierwsza wizyta u p. Kacpra przyniosła natychmiastowy efekt - rwa kulszowa wyciszyła się zupełnie...",
    calosc:
      "Powodem mojego zgłoszenia się do p. Kacpra była silna rwa kulszowa, a ponadto RZS - czyli ciągłe bóle stawów. Najbardziej dokuczliwy był ból stawu biodrowego - w tej samej okolicy co rwa. Muszę się tu przyznać, że moje nastawienie do fizjoterapii było negatywne - te próby, które wcześniej podjęłam, zakończyły się tylko chwilowym zmniejszeniem bólu, a po kilku dniach wszystkie dolegliwości wracały. Natomiast już pierwsza wizyta u p. Kacpra przyniosła natychmiastowy efekt - rwa kulszowa wyciszyła się zupełnie. Pozostał tylko ból stawu biodrowego, nad którym p. Kacper pracuje, doradzając mi także różne ćwiczenia, które staram się wykonywać. Bardzo pomocne są też przekazywane mi podczas zabiegu wiadomości dotyczące działania mięśni, stawów itp. Jestem wdzięczna za profesjonalną pomoc p. Kacpra.",
  },
  {
    imie: "Alicja",
    tresc:
      "Do p. Kacpra trafiłam pod koniec kwietnia z bólem kręgosłupa lędźwiowego, skoliozą, ograniczoną ruchomością barków i głowy. Po kilku wizytach jestem jak nowo narodzona, ustąpiły bóle w klatce piersiowej, co ułatwia mi oddech i chodzenie bez częstego odpoczynku. Zakres ruchu barków mocno poszerzony, skręty głowy bez bólu. Kolana i odcinek lędźwiowy również wracają do przyzwoitego stanu...",
    calosc:
      "Do p. Kacpra trafiłam pod koniec kwietnia z bólem kręgosłupa lędźwiowego, skoliozą, ograniczoną ruchomością barków i głowy. Po kilku wizytach jestem jak nowo narodzona, ustąpiły bóle w klatce piersiowej, co ułatwia mi oddech i chodzenie bez częstego odpoczynku. Zakres ruchu barków mocno poszerzony, skręty głowy bez bólu. Kolana i odcinek lędźwiowy również wracają do przyzwoitego stanu. Warty podkreślenia jest fakt, że p. Kacper jest bardzo profesjonalny, szczegółowo odpowiada na wszelkie pytania, opisuje, na czym polega zabieg, tak że pacjent czuje się komfortowo. Gorąco polecam!",
  },
  {
    imie: "Mateusz",
    tresc:
      "Przed wizytą u Kacpra miałem problem ze swobodnym poruszaniem się, co było skutkiem przeciążenia po intensywnych treningach. Po pierwszej wizycie odczułem wyraźną poprawę, niebo a ziemia, a po dwóch następnych kontuzje pozostały ledwie wspomnieniem. Największym pozytywnym zaskoczeniem było przyjęcie mnie tego samego dnia, po wizycie u ortopedy, w sobotę, za co jestem niesamowicie wdzięczny, wizje oczekiwania kilku dni były w mojej sytuacji ponure. Odpowiednia osoba na odpowiednim miejscu.",
  },
  {
    imie: "Alicja",
    tresc:
      "Na wizytę u Kacpra przyszłam z kłującym bólem ramienia, który pojawiał się przy ruchu, a czasem nawet w spoczynku - do tego stopnia, że bywały noce, gdy nie mogłam spać. Wcześniej byłam u kilku fizjoterapeutów, którzy coś doradzali i tłumaczyli, ale nikt nie znalazł przyczyny problemu. Kacper jako jedyny spojrzał na wszystko całościowo, biorąc pod uwagę mój styl życia i rodzaj treningów, jaki wykonuję. Bardzo spodobał mi się dokładny wywiad oraz to, że ćwiczenia do domu robiliśmy wspólnie już na wizycie, dzięki temu wszystko było jasne od razu...",
    calosc:
      "Na wizytę u Kacpra przyszłam z kłującym bólem ramienia, który pojawiał się przy ruchu, a czasem nawet w spoczynku - do tego stopnia, że bywały noce, gdy nie mogłam spać. Wcześniej byłam u kilku fizjoterapeutów, którzy coś doradzali i tłumaczyli, ale nikt nie znalazł przyczyny problemu. Kacper jako jedyny spojrzał na wszystko całościowo, biorąc pod uwagę mój styl życia i rodzaj treningów, jaki wykonuję. Bardzo spodobał mi się dokładny wywiad oraz to, że ćwiczenia do domu robiliśmy wspólnie już na wizycie, dzięki temu wszystko było jasne od razu. Po wizycie od razu poczułam ulgę w bólu i dostałam konkretne wskazówki, co dalej robić samodzielnie. Jestem już tydzień po pierwszej wizycie i zdecydowanie widzę poprawę. Polecam wszystkim, którzy mierzą się z bólem i tracą nadzieję na jakąkolwiek poprawę, warto dać szansę Kacprowi.",
  },
  {
    imie: "Szymon",
    tresc:
      "Zgłosiłem się do Kacpra z kilkuletnim bólem pleców w odcinku krzyżowo-lędźwiowym i barku. Myślałem, że albo pomoże, albo będzie to zdzieranie kasy, bylebym tylko wracał na każdą kolejną wizytę. Kacper po oględzinach na wstępie ustalił, że wyeliminowanie bólu powinno zająć 6-7 wizyt. Podczas spotkań dokładnie opisywał zależności między danymi partiami mięśni i błędami w posturze, jakie robiłem, pokazywał ćwiczenia i rozprężał mięśnie. Już po pierwszej wizycie byłem w stanie podnieść się z łóżka, nie czując bólu...",
    calosc:
      "Zgłosiłem się do Kacpra z kilkuletnim bólem pleców w odcinku krzyżowo-lędźwiowym i barku. Myślałem, że albo pomoże, albo będzie to zdzieranie kasy, bylebym tylko wracał na każdą kolejną wizytę. Kacper po oględzinach na wstępie ustalił, że wyeliminowanie bólu powinno zająć 6-7 wizyt. Podczas spotkań dokładnie opisywał zależności między danymi partiami mięśni i błędami w posturze, jakie robiłem, pokazywał ćwiczenia i rozprężał mięśnie. Już po pierwszej wizycie byłem w stanie podnieść się z łóżka, nie czując bólu. Cały cykl do momentu, w którym dzięki niemu i ćwiczeniom nie czuję już bólu, trwał 4 wizyty. Facet wie, co robi, i szczerze mogę go polecić każdemu.",
  },
  {
    imie: "Paweł",
    tresc:
      "Trafiłem do Kacpra w bardzo trudnej sytuacji. Byłem po dwóch zabiegach operacyjnych, z powodu ciężkiej choroby. Nie mogłem się ruszać, wstawać z łóżka, chodzić. Leki przeciwbólowe kompletnie nie pomagały. Kacper zebrał dokładny, szczegółowy wywiad, dotyczący choroby, objawów i samopoczucia. Nie spieszył się. Bardzo szybko zbudował we mnie zaufanie, dokładnie omówił ze mną planowane postępowanie...",
    calosc:
      "Trafiłem do Kacpra w bardzo trudnej sytuacji. Byłem po dwóch zabiegach operacyjnych, z powodu ciężkiej choroby. Nie mogłem się ruszać, wstawać z łóżka, chodzić. Leki przeciwbólowe kompletnie nie pomagały. Kacper zebrał dokładny, szczegółowy wywiad, dotyczący choroby, objawów i samopoczucia. Nie spieszył się. Bardzo szybko zbudował we mnie zaufanie, dokładnie omówił ze mną planowane postępowanie. Ma ogromną wiedzę, dotyczącą fizjologii i anatomii człowieka oraz postępowania w stanach chorobowych. Traktuje chorego niezwykle holistycznie. Prowadzone zabiegi szybko zaczęły dawać niesamowite rezultaty. Stanąłem na nogi, zacząłem chodzić. Każdy dzień ćwiczeń i zabiegów poprawia moje funkcjonowanie. Nie wyobrażam sobie, jak mógłbym funkcjonować, gdyby nie terapia prowadzona przez Kacpra. Gorąco polecam!",
  },
  {
    imie: "Nikita",
    tresc:
      "Przyszedłem do Kacpra z dolegliwościami wynikającymi z siedzącej pracy - napięcia mięśniowe w karku i plecach, ogólne zmęczenie. Już po kilku wizytach poczułem dużą poprawę. Miałem też problemy z nogami, które Kacper skutecznie zniwelował. Dodatkowo zawsze poleca praktyczne ćwiczenia oraz gadżety pomagające rozluźnić napięcie mięśniowe - i to naprawdę działa. Profesjonalne podejście, spokojna atmosfera i realna pomoc. Zdecydowanie polecam!",
  },
  {
    imie: "Sergiusz",
    tresc:
      "Miałem duży problem z rwą kulszową, strasznie ciągnęła mnie prawa noga i ledwo chodziłem, bardzo bolały mnie plecy, przez co nie mogłem też spać w nocy. Dzięki współpracy z Kacprem już po 3 wizycie była znacząca poprawa, a po 3 miesiącach ból mi już nie doskwiera, mam pełną sprawność prawej nogi i w końcu mogę normalnie funkcjonować. Bardzo polecam.",
  },
  {
    imie: "Szymon",
    tresc:
      "Polecam Kacpra z pełną odpowiedzialnością. Borykałem się z problemem pleców prawie rok czasu. Po jednej wizycie u Kacpra problem ustał i zacząłem normalnie funkcjonować. Potem pojawił się ból barku i też sytuacja była podobna, tyle że wizyt było dwie. W końcu zacząłem normalnie żyć. Kacper zalecił zestaw ćwiczeń, do których zacząłem się stosować. Naprawdę polecam tego gościa.",
  },
  {
    imie: "Dagmara",
    tresc:
      "Serdeczne podziękowania dla pana Kacpra za wyjątkową opiekę rehabilitacyjną, jaką otrzymałam od samego początku współpracy - jeszcze przed operacją. Już na pierwszym spotkaniu wszystko zostało mi dokładnie i przystępnie wyjaśnione, co pozwoliło mi lepiej zrozumieć czekający mnie proces leczenia i przygotować się do zabiegu zarówno fizycznie, jak i psychicznie...",
    calosc:
      "Serdeczne podziękowania dla pana Kacpra za wyjątkową opiekę rehabilitacyjną, jaką otrzymałam od samego początku współpracy - jeszcze przed operacją. Już na pierwszym spotkaniu wszystko zostało mi dokładnie i przystępnie wyjaśnione, co pozwoliło mi lepiej zrozumieć czekający mnie proces leczenia i przygotować się do zabiegu zarówno fizycznie, jak i psychicznie. Rehabilitacja rozpoczęła się intensywnie i profesjonalnie zaraz po operacji (rekonstrukcja stawu kolanowego, 26.05), a cały plan był dostosowany do moich indywidualnych możliwości i potrzeb. Na każdym etapie czułam się zaopiekowana, a wykonywane ćwiczenia były oparte na rzetelnej wiedzy i doświadczeniu. Merytoryczny poziom pracy rehabilitanta, jego zaangażowanie oraz sposób prowadzenia terapii znacząco przyczyniły się do mojego szybkiego powrotu do sprawności - dziś, zaledwie kilka tygodni po zabiegu, chodzę już bez kul. Z pełnym przekonaniem polecam pana Kacpra - profesjonalizm i skuteczność. Nie zatrzymujemy się i pracujemy dalej.",
  },
  {
    imie: "Ania",
    tresc:
      "Miałam problemy z rwą kulszową i ból promieniujący do prawej nogi, a dzięki terapii u pana Kacpra funkcjonuję bez bólu. Każda wizyta była prowadzona spokojnie, dokładnie i z wyjaśnieniem. Pełen profesjonalizm. Polecam.",
  },
];
