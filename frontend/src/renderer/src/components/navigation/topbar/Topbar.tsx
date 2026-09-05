import styles from "./Topbar.module.scss";
import notificacao_icone from "../../../assets/img/notificacao_icone.svg";
import usuario_icone from "../../../assets/img/usuario_icone.svg";

export default function Topbar() {
  return (
    <nav className={styles.topnav}>
      <ul>
        <li>
          <a>
            <img src={notificacao_icone} alt='' />
          </a>
        </li>
        <li>
          <a>
            <img src={usuario_icone} alt='' /> Usuário
          </a>
        </li>
      </ul>
    </nav>
  );
}
