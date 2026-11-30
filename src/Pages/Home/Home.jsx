
import { Link } from "react-router";
import styles from "./Home.module.css";

export function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>YOUR NEXT FAVORITE STORE</p>

        <h1>
          Find what you <span>love.</span>
        </h1>

        <p className={styles.subtitle}>
          Discover products picked for your everyday needs.
          Browse our collection and find something worth adding to your cart.
        </p>

        <Link to="/shop" className={styles.shopButton}>
          Explore the shop
        </Link>
      </section>

      <section className={styles.features}>
        <div>
          <h3>Explore</h3>
          <p>Browse a variety of products.</p>
        </div>

        <div>
          <h3>Discover</h3>
          <p>Find something that suits your style.</p>
        </div>

        <div>
          <h3>Shop</h3>
          <p>Pick your favorites and add them to your cart.</p>
        </div>
      </section>
    </main>
  );
}
