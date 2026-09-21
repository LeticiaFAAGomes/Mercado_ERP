import styles from "./BarraPesquisa.module.scss";

interface InputInfoProps {
  inputInfo: {
    placeholder: string;
  };
}

export default function BarraPesquisa({ inputInfo }: InputInfoProps) {
  return <input className={styles.input} type='search' placeholder={inputInfo.placeholder} />;
}
