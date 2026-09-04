import { ReactNode } from "react";
import Navigation from "../../components/navigation/Navigation";
import styles from "./AdminTemplate.module.scss";

interface AdminTemplate {
  children: ReactNode;
}

export default function AdminTemplate({ children }: AdminTemplate) {
  return (
    <div className={styles.container}>
      <Navigation />
      <main className={styles.mainContent}>{children}</main>
    </div>
  );
}
