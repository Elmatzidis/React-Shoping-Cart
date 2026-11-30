# React Shopping Cart

A React-based shopping cart application where users can browse products, add items to their cart, manage quantities, and view their total purchase price.

## Purpose

This project was built to practice React fundamentals and concepts such as state management, component composition, React Router, API fetching, and testing. It focuses on creating a multi-page shopping experience with shared cart state.

## Features

- Dynamically fetches products from the Fake Store API.
- Displays product images, titles, prices, and descriptions.
- Multi-page navigation using React Router.
- Add, remove, and update product quantities.
- Automatically calculates total items and cart price.
- Dynamic cart total in the navigation bar.
- Loading and error handling.
- Responsive product grid layout.
- Component testing with Vitest and React Testing Library.

## Tech Stack

- React
- JavaScript (ES Modules)
- HTML5 & CSS3
- CSS Modules
- Vite
- React Router
- Vitest
- React Testing Library

## APIs & Key Concepts

- **Fake Store API:** Fetches product information from `https://fakestoreapi.com/products`.
- **React Hooks:** `useState`, `useEffect`, and `useOutletContext` for state management, data fetching, and sharing cart data.
- **React Router:** Nested routes, navigation, and shared layout using `Outlet`.
- **Shopping Cart Logic:** Uses `find()`, `map()`, `filter()`, and `reduce()` to manage products, quantities, and totals.
- **Data Fetching:** Uses `fetch()`, `try/catch/finally`, and `AbortController` for API requests and cleanup.
- **Testing:** Uses Vitest, React Testing Library, and mocked functions/API responses to test component behavior.

## How to Run

1. Clone the repository:

```bash
git clone https://github.com/Elmatzidis/React-Shoping-Cart.git
```

2. Enter the project directory:

```bash
cd React-Shoping-Cart
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Run tests:

```bash
npm test
```

6. Build for production:

```bash
npm run build
```

## Live Demo

[View the deployed application](https://shopingreactcart.netlify.app/)
