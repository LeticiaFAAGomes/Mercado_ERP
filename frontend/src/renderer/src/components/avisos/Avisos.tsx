import styles from "./Avisos.module.scss";
import AvisosItem from "./avisosItem/AvisosItem";

interface Aviso {
  titulo: string;
  info: string;
  icone: string;
}

export default function Avisos() {
  const avisos: Aviso[] = [
    { titulo: "Sem estoque", info: "O item 1 está com estoque zerado.", icone: "" },
    { titulo: "Estoque Baixo", info: "O Item 3 tem apenas 10 unidades.", icone: "" },
    { titulo: "Produto Vencido", info: "O Item 2 venceu em 09/10/2025.", icone: "" },
    { titulo: "Produto Próximo do Vencimento", info: "O Item 4 vence em 13 dias.", icone: "" },
  ];
  return (
    <section className={styles.avisos}>
      <header className={styles.cabecalhoAvisos}>
        <h2>Avisos Importantes</h2>
        <div className={styles.acoesWrapper}>
          <a>Marcar como lido</a>
          <a>Ver mais</a>
        </div>
      </header>
      <div className={styles.avisosContainer}>
        {avisos.map((aviso, index) => {
          return <AvisosItem key={index} aviso={aviso} />;
        })}
      </div>
    </section>
  );
}
