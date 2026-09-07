import styles from "./AvisosItem.module.scss";

interface Aviso {
  aviso: {
    titulo: string;
    info: string;
    icone: string;
  };
}

export default function AvisosItem({ aviso }: Aviso) {
  return (
    <div className={styles.avisosItem}>
      <div className={styles.avisosItemContainer}>
        <div className={styles.infoWrapper}>
          <h4>{aviso.titulo}</h4>
          <p>{aviso.info}</p>
        </div>
      </div>
    </div>
  );
}
