import { useState, useEffect } from "react";
import AdminTemplate from "../../templates/adminTemplate/AdminTemplate";
import Cards from "../../components/cards/Cards";
import Avisos from "../../components/avisos/Avisos";
import styles from "./Dashboard.module.scss";
import Calendario from "../../components/calendario/Calendario";
import Atividades from "../../components/atividades/Atividades";

interface cards {
  titulo: string;
  info: string;
  tipo: "principal" | "secundario";
}

export default function Dashboard() {
  const [token, setToken] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function carregarToken() {
      try {
        const data = await window.gtin.getToken();
        setToken(data.token);
      } catch (error) {
        console.error(error);

        if (error instanceof Error) {
          setErro(error.message);
        } else {
          setErro("Erro desconhecido");
        }
      }
    }

    carregarToken();
  }, []);

  const cards: cards[] = [
    { titulo: "Status do Caixa", info: "Aberto", tipo: "principal" },
    { titulo: "Última Venda", info: "R$ 00.00", tipo: "secundario" },
    { titulo: "Mais Vendido Hoje", info: "Produto 1", tipo: "secundario" },
    { titulo: "Produtos Vendidos", info: "1", tipo: "secundario" },
  ];

  return (
    <AdminTemplate>
      <div className={styles.dashboard}>
        <div className={styles.dashboardContainer}>
          <header className={styles.cabecalhoDashboard}>
            <h3> Bem vindo, Usuário.</h3>
            <h1>Área de Trabalho</h1>
          </header>
          <Cards cards={cards} />
          <div className={styles.secoesWrapper}>
            <Avisos />
            <Calendario />
          </div>
          <Atividades />
        </div>
      </div>
    </AdminTemplate>
  );
}
