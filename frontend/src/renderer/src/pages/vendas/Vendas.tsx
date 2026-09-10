import Caixa from "../../components/caixa/Caixa";
import Cards from "../../components/cards/Cards";
import AdminTemplate from "../../templates/adminTemplate/AdminTemplate";
import styles from "./Vendas.module.scss";

interface cards {
  titulo: string;
  info: string;
  tipo: "principal" | "secundario";
}

export default function Vendas() {
  const cards: cards[] = [
    { titulo: "Status do Caixa", info: "Aberto", tipo: "principal" },
    { titulo: "Vendas Atuais", info: "R$ 200.00", tipo: "principal" },
    { titulo: "Sangria", info: "R$ 0.00", tipo: "principal" },
    { titulo: "Suprimento", info: "R$ 100.00", tipo: "principal" },
  ];

  return (
    <AdminTemplate>
      <div className={styles.vendas}>
        <div className={styles.vendasContainer}>
          <h1>Vendas</h1>
          <Cards cards={cards} />
          <Caixa />
        </div>
      </div>
    </AdminTemplate>
  );
}
