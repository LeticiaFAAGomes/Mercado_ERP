import styles from "./Input.module.scss";

type InputProps = {
  t: string;
  placeholder: string;
  img: string;
};

export default function Input({ t, placeholder, img }: InputProps) {
  return (
    <>
      <img src={img} alt='' />
      <input type={t} placeholder={placeholder} className={styles.entrada} />
    </>
  );
}
