import { Arrow } from "@/components/ui/BookLink";
import { Gwiazdki } from "@/components/ui/Gwiazdki";
import { ocenaOpinii, opinie, opisOpinii } from "@/data/opinie";
import { site } from "@/data/site";
import { ListaOpinii, Wejscie, ZnakGoogle } from "./ListaOpinii";
import styles from "./Opinie.module.scss";

/**
 * Opinie w układzie znanym z wizytówki Google: po lewej średnia ocena i źródła,
 * po prawej karty opinii (kółko z inicjałem, imię, gwiazdki, treść z „Więcej”).
 */
export function Opinie() {
  const wszystkie: string = site.linki.wszystkieOpinie;
  // ocena jako liczba - silnik animacji nalicza ją od zera, gdy sekcja wjeżdża w ekran
  const ocena: string = site.ocena.wartosc;
  const miejsca = ocena.split(",")[1]?.length ?? 0;

  return (
    <section id="opinie" className="section" data-theme="deep" aria-labelledby="opinie-tytul">
      <div className={`container ${styles.layout}`}>
        <header className={styles.summary}>
          <h2 id="opinie-tytul" className="eyebrow" data-reveal>
            Opinie
          </h2>

          <Wejscie className={styles.score} data-reveal>
            {/* ocena i gwiazdki w jednej linii, jak na wizytówce Google */}
            <div className={styles.scoreRow}>
              <p className={styles.num} data-count={ocena.replace(",", ".")} data-decimals={miejsca}>
                {ocena}
              </p>
              <Gwiazdki className={`${styles.stars} ${styles.starsBig}`} label={ocenaOpinii} />
            </div>
            <p className={styles.note}>{opisOpinii}</p>
          </Wejscie>
        </header>

        <ListaOpinii opinie={opinie}>
          {/* Dopóki w site.ts nie ma adresu wizytówki, link się nie pokazuje */}
          {wszystkie && (
            <a
              href={wszystkie}
              target="_blank"
              rel="noopener"
              className={`btn ${styles.google}`}
              data-track="wszystkie-opinie"
              data-section="opinie"
            >
              <ZnakGoogle className={styles.gBtn} />
              <span>Wszystkie opinie w Google</span>
              <Arrow />
              <span className="srOnly"> (otwiera się w nowej karcie)</span>
            </a>
          )}
        </ListaOpinii>
      </div>
    </section>
  );
}
