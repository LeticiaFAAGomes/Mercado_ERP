import Sidebar from "./sidebar/Sidebar";
import Topbar from "./topbar/Topbar";
import styles from "./Navigation.module.scss";

export default function Navigation() {
  return (
    <>
      <div className={styles.container}>
        <Sidebar />
        <Topbar />
      </div>
    </>
  );
}
