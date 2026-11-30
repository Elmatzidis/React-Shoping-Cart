import { NavBar } from "./components/NavBar/NavBar";
import { Outlet } from "react-router";
import { useState } from "react";

export function App() {
  const [cartItem, setCartItem] = useState([]);

  const addCartItem = (product) => {
    setCartItem((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) => {
          return item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item;
        });
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });

    console.log(cartItem);
  };
  const removeCartItem = (id) => {
    setCartItem((prev) => {
      const existingItem = prev.find((item) => item.id === id);
      if (existingItem) {
        if (existingItem.quantity > 1) {
          return prev.map((item) => {
            return item.id === id
              ? { ...item, quantity: item.quantity - 1 }
              : item;
          });
        } else {
          return prev.filter((item) => item.id !== id);
        }
      }
      return prev;
    });
   
  }; return (
      <>
        <NavBar cartItem={cartItem}/>
        <Outlet context={{ cartItem, addCartItem, removeCartItem }} />
      </>
    );
}
