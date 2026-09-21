import styles from "./Btn.module.scss";

interface BtnInfoProps {
  btnInfo: {
    info: string;
    classe: string;
  };
}

export default function Btn({ btnInfo }: BtnInfoProps) {
  return (
    <button type='button' className={styles[btnInfo.classe]}>
      {btnInfo.info}
    </button>
  );
}
