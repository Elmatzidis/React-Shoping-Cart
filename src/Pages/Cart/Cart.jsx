import { useOutletContext } from "react-router";
import styles from "./Cart.module.css";

export function Cart() {
  const { cartItem, addCartItem, removeCartItem } = useOutletContext();
  const countItems = cartItem.reduce((total, item) => {
    return total+item.quantity
  }, 0);
  if (cartItem.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <h2>Your cart is empty.</h2>
        <p>Go to the shop and add some products!</p>
      </div>
    );
  }

  return (
    <div className={styles.cartContainer}>
      <h1 className={styles.heading}>
        Your Shopping Cart items are {countItems}
      </h1>
      <div className={styles.cartGrid}>
        {cartItem.map((item) => (
          <div className={styles.card} key={item.id}>
            <h2 className={styles.title}>{item.title}</h2>
            <div className={styles.img}>
              <img src={item.image} alt={item.title} />
            </div>
            <p className={styles.price}>${item.price.toFixed(2)}</p>
            <p className={styles.quantity}>Quantity: {item.quantity}</p>
            <div className={styles.buttons}>
              <button
                className={styles.add}
                onClick={() => {
                  addCartItem(item);
                }}
              >
                Add
              </button>
              <button
                className={styles.remove}
                onClick={() => {
                  removeCartItem(item.id);
                }}
              >
                remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
