# React E-Commerce System

An e-commerce frontend application built with React and TypeScript as a personal learning project.

## Live Demo
[View Live Demo](https://e-commerce-system-indol-kappa.vercel.app/)

## Overview

This project was developed to practice React fundamentals, component-based development, state management, API integration, and data persistence.

Users can browse products, search and filter items, manage their shopping cart, and calculate order totals.

## Screenshots

### Product List

![Product List](./screenshot/home.png)

### Shopping Cart

![Shopping Cart](./screenshot/cart.png)

## Features

### Product List

- Fetch product data from an external REST API
- Search products by name
- Filter products by category
- Sort products by price
- Product image carousel
- Display product stock information
- Add products to the shopping cart

### Shopping Cart

- Increase and decrease product quantities
- Product quantity and stock limit control
- Select individual or all products
- Remove individual or selected products
- Calculate subtotal, shipping fee, and total price
- Persist cart data and selection state using LocalStorage

### User Experience

- Loading state
- API error handling and retry
- Empty cart message
- No search results message
- Demo checkout interface

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- DummyJSON API
- LocalStorage
- ESLint

## Project Structure

```
src/
├── components/
│   ├── Header.tsx
│   ├── LeftBar.tsx
│   ├── ItemList.tsx
│   ├── ItemCard.tsx
│   ├── CartItemList.tsx
│   ├── CartItemCard.tsx
│   ├── CartRightBar.tsx
│   └── QuantityBtn.tsx
├── hooks/
│   └── useProducts.ts
├── pages/
│   ├── Home.tsx
│   └── Cart.tsx
├── types/
│   ├── products.ts
│   └── cart.ts
├── App.tsx
├── App.css
└── main.tsx
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run TypeScript type checking:

```bash
npm run typecheck
```

Run ESLint:

```bash
npm run lint
```

Build the project:

```bash
npm run build
```

## What I Learned

### React and JavaScript

- Building reusable React components
- Managing state with useState and useEffect
- Passing data and callback functions through props
- Lifting state up between components
- Creating custom hooks
- Handling asynchronous API requests
- Processing data using JavaScript array methods
- Implementing client-side routing
- Persisting application state using LocalStorage
- Handling loading states and API errors

### TypeScript and Development Tools

- Migrating a JavaScript project to TypeScript
- Using interfaces, type aliases, union types, and generics
- Typing React props, state, and callback functions
- Using type inference and type narrowing
- Configuring TypeScript, ESLint, and Git branches

## Current Limitations

- The application is primarily designed for desktop browsers.
- Product data is provided by an external mock API.
- Checkout is for demonstration purposes only.
- No backend database, user authentication, or real payment processing is implemented.

## Future Plans

- [x] Migrate from JavaScript to TypeScript
- [ ] Refactor state management using Context API
- [ ] Implement useReducer for shopping cart operations
- [ ] Improve responsive design
- [ ] Add automated tests
- [ ] Develop a backend REST API
- [ ] Implement user authentication and database integration

## Version History

| Version | Description |
| --- | --- |
| v1.0.0 | Initial JavaScript version |
| v1.1.0 | TypeScript migration and ESLint configuration |

## Data Source

Product data and images are provided by [DummyJSON](https://dummyjson.com/).

This project is intended for learning and demonstration purposes.