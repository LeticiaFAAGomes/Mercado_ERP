import { useRef } from "react";
import styles from "./PdvCard.module.scss";

interface Card {
  titulo: string;
  info: string;
  input: boolean;
}

interface PdvCardProps {
  card: Card;
}

export default function PdvCard({ card }: PdvCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={styles.card}>
      <h4>{card.titulo}</h4>
      {card.input ? <input type='text' ref={inputRef} autoFocus onBlur={() => inputRef.current?.focus()} /> : <h3>{card.info}</h3>}
    </div>
  );
}
