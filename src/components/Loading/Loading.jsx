import styles from "./Loading.module.css";

export function Loading() {
  return (
    <div className={styles.container} role="status">
      <div className={styles.spinner}></div>
      <h2>Getting things ready...</h2>
      <p>We're finding the products for you.</p>
    </div>
  );
}
