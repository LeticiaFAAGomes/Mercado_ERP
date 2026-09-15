import styles from "./Pdv.module.scss";
import PdvCard from "./pdvCard/PdvCard";
import Scanner from "../../assets/img/scanner_icone.svg";
import { useEffect, useState } from "react";

interface Card {
  titulo: string;
  info: string;
  input: boolean;
}

export default function Pdv() {
  const [itemPdv, setItemPdv] = useState("");
  const cards: Card[] = [
    {
      titulo: "Código do Produto",
      info: "1234567865432",
      input: true,
    },
    {
      titulo: "Quantidade",
      info: "00",
      input: false,
    },
    {
      titulo: "Preço Unitário",
      info: "R$ 00.00",
      input: false,
    },
    {
      titulo: "Preço Total do Produto",
      info: "R$ 00.00",
      input: false,
    },
    {
      titulo: "Subtotal",
      info: "R$ 00.00",
      input: false,
    },
  ];

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      switch (event.key) {
        case "F1":
          event.preventDefault();
          alert("Buscar produto");
          break;

        case "F2":
          event.preventDefault();
          alert("Buscar cliente");
          break;

        case "F3":
          event.preventDefault();
          alert("Cancelar venda");
          break;

        case "F4":
          event.preventDefault();
          alert("Alterar quantidade");
          break;

        case "F5":
          event.preventDefault();
          alert("Excluir produto");
          break;

        case "F6":
          event.preventDefault();
          alert("Finalizar venda");
          break;

        case "F7":
          event.preventDefault();
          alert("Aplicar desconto");
          break;

        case "F8":
          event.preventDefault();
          alert("Trocar operador");
          break;

        case "Escape":
          alert("Voltar / Fechar");
          break;
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <section className={styles.pdv}>
      <div className={styles.pdvContainer}>
        <h1>NENHUM PRODUTO INSERIDO</h1>
        <div className={styles.grupoWrapper}>
          <div className={styles.dadosProduto}>
            <div className={styles.cards}>
              {cards.map((card, index) => (
                <PdvCard key={index} card={card} />
              ))}
            </div>
            <div className={styles.atalhos}>
              <h4>Atalhos</h4>
              <ul>
                <li>F1 - Buscar Produto</li>
                <li>F2 - Buscar Cliente</li>
                <li>F3 - Cancelar Venda</li>
                <li>F4 - Alterar Quantidade</li>
                <li>F5 - Excluir Produto</li>
                <li>F6 - Finalizar Venda</li>
                <li>F8 - Trocar operador</li>
                <li>ESC - Sair</li>
              </ul>
            </div>
          </div>
          <div className={styles.dadosRecibo}>
            <img src={Scanner} alt='Ícone de scanner' />
            <span>Operador, adicione produtos utilizando o leitor de código de barras.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
