import LoginForm from '../../components/loginForm/LoginForm'
import styles from './Login.module.scss'

export default function Login() {
  return (
    <>
      <section className={styles.login}>
        <div className={styles.loginContainer}></div>
        <LoginForm />
      </section>
    </>
  )
}
