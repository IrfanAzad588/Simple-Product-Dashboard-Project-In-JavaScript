// ==================================
// STEP 1: PRODUCT DATA
// What: Defines the products that the dashboard can display.
// How: Each object stores an ID, name, price, and category; `cart` starts as an empty array.
// ==================================

const products = [
  {
    id: 1,
    name: "Keyboard",
    price: 1500,
    category: "Computer",
  },
  {
    id: 2,
    name: "Mouse",
    price: 800,
    category: "Computer",
  },
  {
    id: 3,
    name: "Monitor",
    price: 15000,
    category: "Display",
  },
  {
    id: 4,
    name: "Headphone",
    price: 2500,
    category: "Audio",
  },
  {
    id: 5,
    name: "Webcam",
    price: 3500,
    category: "Camera",
  },
];

// Shopping cart
let cart = [];

// ==================================
// STEP 2: PRODUCT SERVICE
// What: Creates reusable operations for finding and searching products.
// How: The class receives the product array, then uses `find` and `filter` to return matching data.
// ==================================

class ProductService {
  constructor(products = []) {
    this.products = products;
  }

  // Find a product by ID
  findById(id) {
    return this.products.find((product) => product.id === id);
  }

  // Search products by name
  search(text = "") {
    const keyword = text.toLowerCase();

    return this.products.filter((product) =>
      product.name.toLowerCase().includes(keyword),
    );
  }
}

// ==================================
// STEP 3: INHERITANCE **
// What: Extends ProductService with category-specific behavior.
// How: `SpecialProductService` inherits search/find methods and uses Set to keep only unique categories.
// ==================================

class SpecialProductService extends ProductService {
  getCategories() {
    return [...new Set(this.products.map((product) => product.category))];
  }
}

const service = new SpecialProductService(products);

// ==================================
// STEP 4: HELPER FUNCTIONS
// What: Provides small reusable functions for price and total calculations.
// How: Default parameters prevent missing values from causing errors; `reduce` combines item values.
// ==================================

// Default parameter
const formatMoney = (value = 0) => {
  return Number(value).toLocaleString("en-BD");
};

// Reduce
const getTotal = (items = []) => {
  return items.reduce((total, item) => {
    return total + item.price;
  }, 0);
};

// ==================================
// STEP 5: RENDER PRODUCTS
// What: Draws product cards in the Products section.
// How: It clears old cards, creates DOM elements for every product, and attaches an Add to Cart click handler.
// ==================================

function renderProducts(items = products) {
  // 107: Function definition with default parameter = full products array
  const container = document.getElementById("products"); // 108: Get the products grid container div

  container.innerHTML = ""; // 110: Clear existing product cards from the container

  items.forEach((product) => {
    // 112: Iterate over each product in the items array
    const { id, name, price, category } = product; // 113: Destructure product properties: id, name, price, category

    const card = document.createElement("div"); // 115: Create a new div element for the product card

    card.className = "product-card"; // 117: Add the CSS class "product-card" for styling

    const title = document.createElement("h3"); // 119: Create an h3 element for the product name

    title.textContent = name; // 120: Set the h3 text to the product name

    const categoryText = document.createElement("p"); // 122: Create a p element for category text

    categoryText.textContent = `Category: ${category}`; // 123: Set category text like "Category: Computer"

    const priceText = document.createElement("p"); // 125: Create a p element for price text

    priceText.textContent = `Price: ৳${formatMoney(price)}`; // 126: Set price like "Price: ৳1,500" (Bangladeshi Taka format)

    const button = document.createElement("button"); // 128: Create a button element

    button.textContent = "Add to Cart"; // 129: Set button label to "Add to Cart"

    button.addEventListener("click", () => {
      // 131: Add click event listener to the button
      addToCart(id); // 132: When clicked, add the product to the shopping cart
    }); // 133: End click event listener

    card.append(title, categoryText, priceText, button); // 135: Append title, category, price, and button to the card div

    container.appendChild(card); // 137: Append the completed card to the products container
  }); // 138: End forEach loop - all products rendered
}

// ==================================
// STEP 6: ADD TO CART
// What: Adds a selected product to the shopping cart.
// How: It increases quantity for an existing item, otherwise creates a new cart item, then saves and re-renders.
// ==================================

function addToCart(id) {
  const product = service.findById(id);

  if (!product) {
    return;
  }

  const existingItem = cart.find((item) => item.id === id);

  // Product already in cart → if branch: increment existing item's quantity
  if (existingItem) {
    cart = cart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }

      return item;
    });
  }
  // Product not in cart → else branch: add new item with quantity: 1
  else {
    cart = [
      ...cart,
      {
        ...product,
        quantity: 1,
      },
    ];
  }

  saveCart();

  renderCart();
}

// ==================================
// STEP 7: RENDER CART
// What: Displays cart items, their controls, item count, and total price.
// How: It rebuilds the cart DOM from the `cart` array and calculates count/total with `reduce`.
// ==================================

function renderCart() {
  // 198: Main function - rebuilds entire cart UI from cart array
  const container = document.getElementById("cart"); // 199: Gets the cart <div> element from HTML

  container.innerHTML = ""; // 201: Clears all existing cart content before redrawing

  cart.forEach((item) => {
    // 203: Iterates over each item in the cart array
    const { id, name, price, quantity } = item; // 204: Destructure cart item properties: id, name, price, quantity

    const cartItem = document.createElement("div"); // 206: Create a new div for each cart item layout

    cartItem.className = "cart-item"; // 208: Apply CSS class "cart-item" for styling (layout/gap/border-bottom)

    const details = document.createElement("span"); // 210: Create a span to display product details

    details.textContent = `${name} - ৳${formatMoney(price)} x ${quantity}`; // 212: Show "Product Name - ৳price x quantity" (e.g., "Keyboard - ৳1,500 x 2")

    const controls = document.createElement("div"); // 214: Create a div to hold action buttons

    const decreaseButton = document.createElement("button"); // 216: Create "-" button to reduce quantity

    decreaseButton.textContent = "-"; // 217: Set button label to "-"

    decreaseButton.addEventListener("click", () => {
      // 219: Add click handler to decrease quantity
      decreaseQuantity(id); // 220: Call decreaseQuantity() function when clicked
    }); // 221: End click listener

    const increaseButton = document.createElement("button"); // 223: Create "+" button to increase quantity

    increaseButton.textContent = "+"; // 224: Set button label to "+"

    increaseButton.addEventListener("click", () => {
      // 226: Add click handler to increase quantity
      addToCart(id); // 227: Call addToCart() when clicked (adds another unit)
    }); // 228: End click listener

    const removeButton = document.createElement("button"); // 230: Create "Remove" button

    removeButton.textContent = "Remove"; // 231: Set button label to "Remove"

    removeButton.addEventListener("click", () => {
      // 233: Add click handler to remove item
      removeFromCart(id); // 234: Call removeFromCart() when clicked (completely removes item)
    }); // 235: End click listener

    controls.append(decreaseButton, increaseButton, removeButton); // 237: Append all 3 buttons inside the controls div

    cartItem.append(details, controls); // 239: Append details span and controls div to the cartItem div

    container.appendChild(cartItem); // 241: Append the completed cart item to the cart container
  }); // 242: End forEach - all cart items rendered

  // Update item count                                  // 244: Comment separator
  const count = cart.reduce((total, item) => total + item.quantity, 0); // 245: Sum up all item quantities

  document.getElementById("count").textContent = count; // 247: Update the strong#count element in the header

  // Calculate total price                              // 249: Comment separator
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0); // 250: Calculate total price (price × quantity for each item)

  document.getElementById("total").textContent = formatMoney(total); // 252: Update the span#total element with formatted total
}

// ==================================
// STEP 8: DECREASE QUANTITY
// What: Removes one unit of a cart item.
// How: It maps to a new array with quantity reduced, filters out zero-quantity items, then saves and redraws.
// ==================================

function decreaseQuantity(id) {
  cart = cart
    .map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity - 1,
        };
      }

      return item;
    })
    .filter((item) => item.quantity > 0);

  saveCart();

  renderCart();
}

// ==================================
// STEP 9: REMOVE FROM CART
// What: Completely removes a product from the cart.
// How: `filter` creates a new cart array containing every item except the requested ID.
// ==================================

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);

  saveCart();

  renderCart();
}

// ==================================
// STEP 10: SEARCH PRODUCTS
// What: Reacts when the user types in the search box.
// How: The input event passes the current text to `applyFilters`, which refreshes the product cards.
// ==================================

document.getElementById("search").addEventListener("input", (event) => {
  const keyword = event.target.value;

  applyFilters(keyword);
});

// ==================================
// STEP 11: CATEGORY FILTER
// What: Builds the category dropdown and combines category and name filters.
// How: Unique categories become option elements; the selected category then filters the search results.
// ==================================

function renderCategories() {
  const categorySelect = document.getElementById("category");

  const categories = service.getCategories();

  categories.forEach((category) => {
    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    categorySelect.appendChild(option);
  });
}

function applyFilters(searchText = document.getElementById("search").value) {
  const selectedCategory = document.getElementById("category").value;
  let filteredProducts = service.search(searchText);

  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === selectedCategory,
    );
  }

  renderProducts(filteredProducts);
}

document.getElementById("category").addEventListener("change", () => {
  applyFilters();
});

// ==================================
// STEP 12: FAKE API
// What: Simulates loading products from a remote API.
// How: A Promise waits one second, then resolves with products or rejects if none are available.
// ==================================

function fakeApi() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (products.length > 0) {
        resolve(products);
      } else {
        reject(new Error("No products found"));
      }
    }, 1000);
  });
}

// ==================================
// STEP 13: LOAD PRODUCTS
// What: Handles the Load Products button.
// How: It awaits the fake API, temporarily disables the button, renders returned products, and restores the button.
// ==================================

async function loadProducts() {
  const button = document.getElementById("loadProducts");

  button.disabled = true;
  button.textContent = "Loading...";

  try {
    const data = await fakeApi();

    console.log("API Response:", data);

    renderProducts(data);
  } catch (error) {
    console.error("API Error:", error);

    alert(error.message);
  } finally {
    button.disabled = false;
    button.textContent = "Load Products";
  }
}

// ==================================
// STEP 14: SAVE CART
// What: Persists the cart between page refreshes.
// How: `JSON.stringify` converts the array to text and `localStorage` saves it under `shoppingCart`.
// ==================================

function saveCart() {
  const cartJSON = JSON.stringify(cart);

  localStorage.setItem("shoppingCart", cartJSON);
}

// ==================================
// STEP 15: LOAD SAVED CART
// What: Restores a previously saved cart.
// How: It reads localStorage, uses `JSON.parse` to recreate the array, and safely falls back to an empty cart on error.
// ==================================

function loadSavedCart() {
  try {
    const savedCart = localStorage.getItem("shoppingCart");

    cart = savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error("Unable to restore cart:", error);

    cart = [];
  }
}

// ==================================
// STEP 16: CLEAR CART
// What: Empties every item from the cart.
// How: It replaces `cart` with an empty array, saves that state, and redraws the cart UI.
// ==================================

function clearCart() {
  cart = [];                              // 1: Empties the cart array

  saveCart();                             // 2: Saves the empty cart to localStorage

  renderCart();                           // 3: Re-renders the UI with empty cart
}

// ==================================
// STEP 17: CLOSURE
// What: Demonstrates a closure that remembers how many times it was called.
// How: The returned function keeps access to the private `clicks` variable after `createClickCounter` finishes.
// ==================================

function createClickCounter() {
  let clicks = 0;

  return function () {
    clicks++;

    console.log("Total clicks:", clicks);
  };
}

const clickCounter = createClickCounter();

clickCounter();
clickCounter();
clickCounter();

// ==================================
// STEP 18: EVENT LOOP
// What: Demonstrates JavaScript task ordering.
// How: synchronous logs run first, Promise callbacks (microtasks) run next, and setTimeout callbacks (tasks) run last.
// ==================================

console.log("Start");

setTimeout(() => {
  console.log("setTimeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");

// ==================================
// STEP 19: INITIALIZE APPLICATION
// What: Starts the dashboard after all functions and classes are available.
// How: It restores data, renders the initial UI, and connects buttons to their event-handler functions.
// ==================================

// Load previously saved cart
loadSavedCart();

// Render category dropdown
renderCategories();

// Render initial products
renderProducts();

// Render saved cart
renderCart();

// Load Products button
document.getElementById("loadProducts").addEventListener("click", loadProducts);

// Clear Cart button
document.getElementById("clearCart").addEventListener("click", clearCart);
