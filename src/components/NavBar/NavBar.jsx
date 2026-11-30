import { NavLink } from "react-router";
import styles from "../NavBar/NavBar.module.css";

export function NavBar({ cartItem }) {
  const totalPrice = cartItem.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  return (
    <nav className={styles.navBar}>
      <ul className={styles.nav}>
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/shop"
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            Shop
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/cart"
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            <div className={styles.total}>
              <p>Cart</p>
              <p className={styles.totalPrice}>(${totalPrice.toFixed(2)})</p>
            </div>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
