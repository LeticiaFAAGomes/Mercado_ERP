import styles from './Btn.module.scss'

interface BtnInfoProps {
  btnInfo: {
    info: string
    classe: string
  }
  onClick?: () => void
}

export default function Btn({ btnInfo, onClick }: BtnInfoProps) {
  return (
    <button type="button" className={styles[btnInfo.classe] ?? ''} onClick={onClick}>
      {btnInfo.info}
    </button>
  )
}
