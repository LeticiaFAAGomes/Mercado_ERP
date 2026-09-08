import styles from "./Atividades.module.scss";
import AtividadesItem from "./atividadesItem/AtividadesItem";

interface Atividades {
  titulo: string;
  info: string;
  valor: string;
  data: string;
  icone: string;
}
export default function Atividades() {
  const atividades: Atividades[] = [
    { titulo: "Venda 2", info: "10 produtos", valor: "R$ 100,00", data: "10/10/2025 10:45:12", icone: "" },
    { titulo: "Venda 1", info: "5 produtos", valor: "R$ 100,00", data: "10/10/2025 10:35:12", icone: "" },
    { titulo: "Cadastro de Novo Produto", info: "Coca-cola retornável", valor: "", data: "10/10/2025 10:35:12", icone: "" },
  ];
  return (
    <section className={styles.atividades}>
      <header className={styles.cabecalhoAvisos}>
        <h2>Atividades Recentes</h2>
      </header>
      <div className={styles.atividadesContainer}>
        {atividades.map((atividade, index) => {
          return <AtividadesItem key={index} atividade={atividade} />;
        })}
      </div>
    </section>
  );
}
