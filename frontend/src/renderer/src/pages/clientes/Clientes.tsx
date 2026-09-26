import { useState } from "react";
import Cards from "../../components/cards/Cards";
import Tabela from "../../components/tabela/Tabela";
import AdminTemplate from "../../templates/adminTemplate/AdminTemplate";
import styles from "./Clientes.module.scss";
import Toolbar from "../../components/toolbar/Toolbar";

interface cards {
  titulo: string;
  info: string;
  tipo: "principal" | "secundario";
}

export default function Clientes() {
  const cards: cards[] = [
    { titulo: "Quantidade Total", info: "4 ", tipo: "principal" },
    { titulo: "Clientes Ativos", info: "2 ", tipo: "principal" },
    { titulo: "Pagamentos Atrasados", info: "7 ", tipo: "principal" },
    { titulo: "Valor a Receber", info: "R$ 0.00", tipo: "principal" },
  ];
  const [clientes, setClientes] = useState(false);
  const tabelaHeaders = ["ID", "Data", "Cliente", "Itens", "Valor"];
  const tabelaDados = [
    [1, "10/10/2025 10:10", "Não identificado", 10, "R$ 100,00"],
    [2, "10/10/2025 10:10", "Maria", 5, "R$ 50,00"],
  ];

  return (
    <AdminTemplate>
      <div className={styles.clientes}>
        <h1>Clientes</h1>
        <Cards cards={cards} />
        <Toolbar />
        <div className={styles.clientesContainer}>
          <h2>Clientes Cadastrados</h2>
          {clientes ? (
            <Tabela headers={tabelaHeaders} dados={tabelaDados} />
          ) : (
            <div className={styles.semCliente}>
              <span>Nenhum Cliente Cadastrado.</span>
            </div>
          )}
        </div>
      </div>
    </AdminTemplate>
  );
}
