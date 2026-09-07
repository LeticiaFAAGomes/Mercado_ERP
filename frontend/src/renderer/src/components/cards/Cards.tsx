import styles from "./Cards.module.scss";
import Card from "./card/Card";

interface CardItem {
  titulo: string;
  info: string;
  tipo: "principal" | "secundario";
}

interface CardsProps {
  cards: CardItem[];
}

export default function Cards({ cards }: CardsProps) {
  return (
    <section className={styles.cards}>
      <div className={styles.cardsContainer}>
        {cards.map((card) => {
          return <Card key={card.titulo} card={card} />;
        })}
      </div>
    </section>
  );
}
