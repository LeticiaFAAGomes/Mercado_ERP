import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.scss";
import Logo from "../../../assets/img/logo_mercado_vitors.svg";
import Dashboard from "../../../assets/img/dashboard_icone.svg";
import Vendas from "../../../assets/img/vendas_icone.svg";
import Estoque from "../../../assets/img/estoque_icone.svg";
import Clientes from "../../../assets/img/clientes_icone.svg";
import Fornecedores from "../../../assets/img/fornecedor_icone.svg";
import Financas from "../../../assets/img/financas_icone.svg";
import Historico from "../../../assets/img/historico_icone.svg";

export default function Sidebar() {
  interface Item {
    name: string;
    path: string;
    icone: string;
  }

  const links: Item[] = [
    { name: "Início", path: "/dashboard", icone: Dashboard },
    { name: "Vendas", path: "/vendas", icone: Vendas },
    { name: "Estoque", path: "/estoque", icone: Estoque },
    { name: "Clientes", path: "/clientes", icone: Clientes },
    { name: "Fornecedores", path: "/fornecedores", icone: Fornecedores },
    { name: "Finanças", path: "/financas", icone: Financas },
    { name: "Histórico", path: "/historico", icone: Historico },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <img src={Logo} alt='' />
      </div>
      <nav className={styles.nav}>
        <ul>
          {links.map((link) => (
            <li>
              <NavLink to={link.path} className={({ isActive }: { isActive: boolean }) => (isActive ? styles.ativo : "")}>
                <img src={link.icone} /> {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
