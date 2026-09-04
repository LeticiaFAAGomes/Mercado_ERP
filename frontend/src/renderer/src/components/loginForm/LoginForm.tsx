import { Link } from 'react-router-dom'
import logo from '../../assets/img/logo_mercado_vitors.svg'
import Input from '../input/Input'
import styles from './LoginForm.module.scss'

export default function LoginForm() {
  return (
    <div className={styles.login}>
      <img src={logo} alt="" />
      <form action="" className={styles.formulario}>
        <div className={styles.inputGroup}>
          <Input t="text" placeholder="Usuário" img="" />
          <Input t="password" placeholder="Senha" img="" />
        </div>
        <Link to="/dashboard" type="button" className={styles.btn}>
          Entrar
        </Link>
      </form>
      <Link to="/" className={styles.forgotPassword}>
        Recuperar senha
      </Link>
    </div>
  )
}
