import styles from "./Tabela.module.scss";

interface TabelaProps {
  headers: string[];
  dados: (string | number)[][];
}
export default function Tabela({ headers, dados }: TabelaProps) {
  return (
    <table className={styles.tabela}>
      <thead>
        {headers.map((header, index) => {
          return <th key={index}>{header}</th>;
        })}
      </thead>
      <tbody>
        {dados.map((linha, index) => (
          <tr key={index}>
            {linha.map((valor, index) => (
              <td key={index}>{valor}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
