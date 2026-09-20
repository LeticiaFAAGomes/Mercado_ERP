import Btn from "../../btn/Btn";
import BarraPesquisa from "../barraPesquisa/BarraPesquisa";
import Select from "../select/Select";
import styles from "./Toolbar.module.scss";

interface BuscaInfo {
  placeholder: string;
}

interface SelectInfo {
  label: string;
  valores: string[];
}

interface BotaoInfo {
  info: string;
  classe: "azul" | "verde" | "vermelho";
  onClick?: () => void;
}

interface ToolbarProps {
  busca?: BuscaInfo;
  selects?: SelectInfo[];
  botoes?: BotaoInfo[];
}

export default function Toolbar({ busca, selects = [], botoes = [] }: ToolbarProps) {
  const inputInfo = {
    placeholder: "Pesquisar Produto",
  };

  const selectCategoria = {
    label: "Categoria",
    valores: ["A", "B", "C"],
  };

  const selectMarca = {
    label: "Marca",
    valores: ["A", "B", "C"],
  };

  const btnCadastrar = {
    info: "Cadastrar",
    classe: "azul",
  };

  const btnAtualizar = {
    info: "Atualizar",
    classe: "verde",
  };

  const btnPerda = {
    info: "Registrar Perda",
    classe: "vermelho",
  };

  return (
    <section className={styles.toolbar}>
      <div className={styles.toolbarBuscar}>
        {busca && <BarraPesquisa inputInfo={busca} />}
        {selects.map((select) => (
          <Select key={select.label} selectInfos={select} />
        ))}
        {botoes.map((btn) => (
          <Btn key={btn.info} btnInfo={btn} />
        ))}
      </div>
    </section>
  );
}
