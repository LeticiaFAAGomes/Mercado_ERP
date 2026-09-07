import AdminTemplate from '../../templates/adminTemplate/AdminTemplate'
import styles from './Dashboard.module.scss'

export default function Dashboard() {
  return (
    <AdminTemplate>
      <div className={styles.dashboard}>
        <div className={styles.dashboardContainer}>
          <header className={styles.cabecalhoDashboard}>
            <h3> Olá, Usuário.</h3>
            <h1>Área de Trabalho</h1>
          </header>
        </div>
      </div>
    </AdminTemplate>
  )
}
