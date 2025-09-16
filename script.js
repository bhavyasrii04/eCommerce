let cart = [];
let total = 0;

// Elements
const cartCount = document.getElementById("cart-count");
const itemsList = document.getElementById("items-list");
const totalPrice = document.getElementById("total-price");
const cartPopup = document.getElementById("cart-popup");
const cartItems = document.getElementById("cart-items");
const checkoutBtn = document.getElementById("checkout-btn");
const closeCartBtn = document.getElementById("close-cart-btn");

// Add to cart
function addToCart(product, price) {
  cart.push({ product, price });
  total += price;
  updateCartUI();
  alert(`${product} added to cart!`);
}

// Update cart UI
function updateCartUI() {
  cartCount.textContent = cart.length;
  itemsList.innerHTML = '';
  cartItems.innerHTML = '';
  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.product} - ₹${item.price}`;
    itemsList.appendChild(li);

    let cartLi = document.createElement("li");
    cartLi.textContent = `${item.product} - ₹${item.price}`;
    cartItems.appendChild(cartLi);
  });
  totalPrice.textContent = total;
}

// Toggle cart popup
document.getElementById("cart-toggle").addEventListener("click", () => {
  cartPopup.classList.toggle("hidden");
});

// Close cart
closeCartBtn.addEventListener("click", () => {
  cartPopup.classList.add("hidden");
});

// Checkout
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert(`Thanks for your purchase! Total: ₹${total}`);
  cart = [];
  total = 0;
  updateCartUI();
  cartPopup.classList.add("hidden");
});

// Login check
window.onload = function() {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }
};
