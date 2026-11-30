import styles from "../ProductCard/ProductCard.module.css";
// import { Plus } from "lucide-react";

export function ProductCard({
  id,
  title,
  image,
  price,
  description,
  onAddToCart,
  onRemoveToCart,
}) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.img}>
        <img src={image} alt={title} />
      </div>

      <div className={styles.description}>
        <p>{description}</p>
      </div>

      <p className={styles.price}>${price}</p>
      <div className={styles.buttons}>
        <button
          className={styles.add}
          onClick={() => {
            onAddToCart({ id, title, image, price, description });
          }}
        >
          Add
        </button>
        <button
          className={styles.remove}
          onClick={() => {
            onRemoveToCart(id);
          }}
        >
          remove
        </button>
      </div>
    </div>
  );
}
