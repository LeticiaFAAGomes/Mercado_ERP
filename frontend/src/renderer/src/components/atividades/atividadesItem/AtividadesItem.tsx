import styles from "./AtividadesItem.module.scss";

interface Atividade {
  atividade: {
    titulo: string;
    info: string;
    valor: string;
    data: string;
    icone: string;
  };
}

export default function AtividadesItem({ atividade }: Atividade) {
  return (
    <div className={styles.atividade}>
      <div className={styles.atividadeContainer}>
        <div className={styles.left}>
          <h4>{atividade.titulo}</h4>
          <p>{atividade.info}</p>
        </div>
        <div className={styles.right}>
          <h5>{atividade.valor}</h5>
          <p>{atividade.data}</p>
        </div>
      </div>
    </div>
  );
}
