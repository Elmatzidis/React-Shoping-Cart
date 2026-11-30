import styles from "./ErrorMessage.module.css";

export function ErrorMessage({ message }) {
  return (
    <div className={styles.container} role="alert">
      <div className={styles.icon}>!</div>

      <h2>Oops! Something went wrong.</h2>

      <p>
        {message || "We couldn't load the products. Please try again later."}
      </p>
    </div>
  );
}
