import { useState } from "react";
import Cards from "../../components/cards/Cards";
import Tabela from "../../components/tabela/Tabela";
import AdminTemplate from "../../templates/adminTemplate/AdminTemplate";
import styles from "./Historico.module.scss";

interface cards {
  titulo: string;
  info: string;
  tipo: "principal" | "secundario";
}

export default function Historico() {
  const cards: cards[] = [
    { titulo: "Quantidade Total", info: "0", tipo: "principal" },
    { titulo: "Estoque", info: "0 ", tipo: "principal" },
    { titulo: "Clientes", info: "0 ", tipo: "principal" },
    { titulo: "Fornecedores", info: "0", tipo: "principal" },
  ];
  const [historico, setHistorico] = useState(true);
  const tabelaHeaders = ["ID", "Data", "Cliente", "Itens", "Valor"];
  const tabelaDados = [
    [1, "10/10/2025 10:10", "Não identificado", 10, "R$ 100,00"],
    [2, "10/10/2025 10:10", "Maria", 5, "R$ 50,00"],
  ];

  return (
    <AdminTemplate>
      <div className={styles.historico}>
        <h1>Histórico</h1>
        <Cards cards={cards} />
        <div className={styles.historicoContainer}>
          <h2>Histórico de Ações</h2>
          {historico ? (
            <Tabela headers={tabelaHeaders} dados={tabelaDados} />
          ) : (
            <div className={styles.semHistorico}>
              <span>Histórico indisponível.</span>
            </div>
          )}
        </div>
      </div>
    </AdminTemplate>
  );
}
