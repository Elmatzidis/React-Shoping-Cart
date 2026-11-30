import {App} from "./App";
import {Home} from "./Pages/Home/Home";
import {Cart} from "./Pages/Cart/Cart";
import {Shop} from "./Pages/Shop/Shop";

export const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "shop", element: <Shop /> },
      { path: "cart", element: <Cart /> },
    ],
  },
];


