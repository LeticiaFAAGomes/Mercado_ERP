import styles from "./Card.module.scss";

interface Card {
  card: {
    titulo: string;
    info: string;
    tipo: "principal" | "secundario";
  };
}

export default function Card({ card }: Card) {
  const tipos = {
    principal: styles.principal,
    secundario: styles.secundario,
  };

  return (
    <div className={`${styles.card} ${tipos[card.tipo]}`}>
      <h5>{card.titulo}</h5>
      <h3>{card.info}</h3>
    </div>
  );
}
