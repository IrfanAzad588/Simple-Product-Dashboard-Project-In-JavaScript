# Simple Product Dashboard

A comprehensive JavaScript learning project that demonstrates core web development concepts through a functional product dashboard with shopping cart functionality.

## Overview

This project showcases 19 fundamental JavaScript concepts implemented as a complete product dashboard application. Users can browse products, search and filter by category, add items to a shopping cart, and persist cart state via localStorage.

## Features

- **Product Browser**: Display and interact with a catalog of 5 products
- **Search Functionality**: Real-time product search by name
- **Category Filtering**: Filter products by category using a dropdown
- **Shopping Cart**: Add, remove, and adjust item quantities
- **Cart Persistence**: Cart state saved to localStorage across page refreshes
- **Responsive Design**: Works on mobile and desktop layouts
- **19 JavaScript Concepts**: Demonstrates modern JS patterns from basics to advanced

## Technologies

- HTML5
- CSS3 (Flexbox, Grid, responsive design)
- Vanilla JavaScript (ES6+)
- No external dependencies or build steps required

## Project Structure

```
├── index.html        # HTML structure
├── script.js         # Core JavaScript logic (19 steps)
├── style.css         # Styling and responsive layout
└── README.md         # Project documentation
```

## How It Works

The application is organized into 19 logical steps covering:

1. **Product Data** - Defines product objects with id, name, price, category
2. **Product Service** - Reusable `find` and `filter` operations
3. **Inheritance** - `SpecialProductService` extends `ProductService`
4. **Helper Functions** - Price formatting and total calculation
5. **Render Products** - DOM manipulation to display product cards
6. **Add to Cart** - Add items to shopping cart with quantity tracking
7. **Render Cart** - Display cart items with controls
8. **Decrease Quantity** - Reduce item quantity, remove when zero
9. **Remove from Cart** - completely remove items
10. **Search Products** - Real-time search filtering
11. **Category Filter** - Dropdown filtering by category
12. **Fake API** - Simulated async product loading
13. **Load Products** - Async button to load products
14. **Save Cart** - Persist cart to localStorage
15. **Load Saved Cart** - Restore cart from localStorage on startup
16. **Clear Cart** - Empties the cart
17. **Closure** - Demonstrates `createClickCounter` closure
18. **Event Loop** - Shows JS task ordering (synchronous, microtasks, setTimeout)
19. **Initialize Application** - Bootstrap the app on page load

## Setup

No installation required. Open `index.html` in any modern browser:

```bash
# Or simply double-click index.html
open index.html
```

Live Demo: https://irfanazad588.github.io/Simple-Product-Dashboard-Project-In-JavaScript/

The app loads immediately and restores any previously saved cart state.

## Learning Outcomes

This project helps understand:

- DOM manipulation and event handling
- Classes and inheritance
- Array methods (`find`, `filter`, `reduce`, `map`)
- localStorage persistence
- Async/await with Promises
- Closures
- JavaScript event loop behavior
- Responsive CSS layouts
