import Tabela from "../tabela/Tabela";
import styles from "./Caixa.module.scss";
import { useState } from "react";
import CadeadoIcone from "../../assets/img/cadeado_icone.svg";
import { Link } from "react-router-dom";

export default function Caixa() {
  const [caixaAberto, setCaixaAberto] = useState(false);
  const tabelaHeaders = ["ID", "Data", "Cliente", "Itens", "Valor"];
  const tabelaDados = [
    [1, "10/10/2025 10:10", "Não identificado", 10, "R$ 100,00"],
    [2, "10/10/2025 10:10", "Maria", 5, "R$ 50,00"],
  ];

  return (
    <section className={styles.caixa}>
      <header>
        <h2>Gerenciar Caixa</h2>

        <div className={styles.acoes}>
          {caixaAberto ? (
            <>
              <Link to='/pdv'>Ver PDV</Link>
              <button>Nova Venda</button>
              <button onClick={() => setCaixaAberto(false)}>Fechar Caixa</button>
            </>
          ) : (
            <button onClick={() => setCaixaAberto(true)}>Abrir Caixa</button>
          )}
        </div>
      </header>

      <div className={styles.container}>
        {caixaAberto ? (
          <Tabela headers={tabelaHeaders} dados={tabelaDados} />
        ) : (
          <div className={styles.msgCaixaFechado}>
            <img src={CadeadoIcone} alt='' />
            <h4>Caixa Fechado</h4>
            <span>Abra o caixa para iniciar as vendas</span>
          </div>
        )}
      </div>
    </section>
  );
}
