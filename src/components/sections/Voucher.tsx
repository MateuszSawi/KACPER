import { Arrow } from "@/components/ui/BookLink";
import { Img } from "@/components/ui/Img";
import { mailHref, telHref } from "@/data/site";
import styles from "./Voucher.module.scss";

export function Voucher() {
  return (
    <section id="voucher" className="section" data-theme="deep" aria-labelledby="voucher-tytul">
      <div className={`container ${styles.layout}`}>
        <div className={styles.text}>
          <p className="eyebrow" data-reveal>
            Voucher
          </p>
          <h2 id="voucher-tytul" className="h2" data-split>
            Zadbaj o zdrowie <em>najbliższych.</em>
          </h2>
          <p className="lead" data-reveal>
            Dla kogoś, kto dba o wszystkich oprócz siebie. Voucher na pojedynczą sesję lub pakiet, w eleganckiej formie
            gotowej do wręczenia - imienny albo na okaziciela.
          </p>
          <div className={styles.actions} data-reveal>
            <a href={telHref} className="btn btn--ghost" data-track="telefon" data-section="voucher">
              <span>Zamów voucher telefonicznie</span>
              <Arrow />
            </a>
            <a href={mailHref} className="link" data-track="email" data-section="voucher">
              lub napisz wiadomość
            </a>
          </div>
        </div>

        {/* prawdziwy voucher z gabinetu - obraz z public/images/Voucher */}
        <div className={styles.scene} data-reveal>
          <div className={styles.cardBack} aria-hidden="true" />
          <div className={styles.card}>
            <Img
              slug="voucher"
              alt="Voucher podarunkowy do Gabinetu Terapii Manualnej Kacpra Łapińskiego: 1 wizyta, z miejscem na datę ważności"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
