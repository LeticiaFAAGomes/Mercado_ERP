import styles from "./PdvPage.module.scss";
import Logo from "../../assets/img/logo_mercado_vitors.svg";
import PdvComponente from "../../components/pdv/Pdv";

export default function Pdv() {
  return (
    <section className={styles.pdv}>
      <div className={styles.container}>
        <header>
          <div className={styles.logo}>
            <img src={Logo} alt='' />
          </div>
          <div className={styles.operador}>
            <img src='' alt='' />
            <span>Operador(a): Letícia Gomes | Caixa 01</span>
          </div>
        </header>
        <PdvComponente />
      </div>
    </section>
  );
}
