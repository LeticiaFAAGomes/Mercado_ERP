import { useState } from "react";
import Cards from "../../components/cards/Cards";
import Tabela from "../../components/tabela/Tabela";
import AdminTemplate from "../../templates/adminTemplate/AdminTemplate";
import styles from "./Financas.module.scss";
import Toolbar from "../../components/toolbar/Toolbar";

interface cards {
  titulo: string;
  info: string;
  tipo: "principal" | "secundario";
}

export default function Financas() {
  const cards: cards[] = [
    { titulo: "Quantidade Total", info: "0", tipo: "principal" },
    { titulo: "Estoque", info: "0 ", tipo: "principal" },
    { titulo: "Clientes", info: "0 ", tipo: "principal" },
    { titulo: "Fornecedores", info: "0", tipo: "principal" },
  ];

  const [financas, setFinancas] = useState(true);
  const tabelaHeaders = ["ID", "Data", "Cliente", "Itens", "Valor"];
  const tabelaDados = [
    [1, "10/10/2025 10:10", "Não identificado", 10, "R$ 100,00"],
    [2, "10/10/2025 10:10", "Maria", 5, "R$ 50,00"],
  ];

  return (
    <AdminTemplate>
      <div className={styles.financas}>
        <h1>Finanças</h1>
        <Cards cards={cards} />
        <Toolbar />
        <div className={styles.financasContainer}>
          <h2>Histórico de Finanças</h2>
          {financas ? (
            <Tabela headers={tabelaHeaders} dados={tabelaDados} />
          ) : (
            <div className={styles.semFinancas}>
              <span>Finanças indisponível</span>
            </div>
          )}
        </div>
      </div>
    </AdminTemplate>
  );
}
