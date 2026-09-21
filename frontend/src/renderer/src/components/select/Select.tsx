import styles from "./Select.module.scss";

interface SelectInfoProps {
  selectInfos: {
    label: string;
    valores: string[];
  };
}
export default function Select({ selectInfos }: SelectInfoProps) {
  return (
    <select className={styles.selectOpt}>
      <optgroup label={selectInfos.label}>
        <option disabled selected>
          {selectInfos.label}
        </option>
        {selectInfos.valores.map((valor, index) => {
          return (
            <option key={index} value={valor}>
              {valor}
            </option>
          );
        })}
      </optgroup>
    </select>
  );
}
