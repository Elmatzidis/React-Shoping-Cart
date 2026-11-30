import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import ShopStyles from "../Shop/Shop.module.css";
import { Loading } from "../../components/Loading/Loading";
import { ErrorMessage } from "../../components/ErrorMessage/ErrorMessage";

export function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { removeCartItem, addCartItem } = useOutletContext();

  useEffect(() => {
    const controller = new AbortController();
    async function fetchCart() {
      try {
        const respose = await fetch("https://fakestoreapi.com/products", {
          signal: controller.signal,
        });
        if (!respose.ok) {
          throw new Error(`HTTP error${respose.status}`);
        }
        const data = await respose.json();

        const productArray = data.map((product) => ({
          title: product.title,
          id: product.id,
          image: product.image,
          price: product.price,
          description: product.description,
        }));

        setProducts(productArray);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    fetchCart();
    return () => {
      controller.abort();
    };
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className={ShopStyles.cardGrid}>
      {products.map((product) => {
        return (
          <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            image={product.image}
            price={product.price}
            description={product.description}
            onAddToCart={addCartItem}
            onRemoveToCart={removeCartItem}
          />
        );
      })}
    </div>
  );
}
