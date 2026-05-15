// Cart Functionality
document.addEventListener("DOMContentLoaded", function () {
  const cartIcon = document.getElementById("cart-icon");
  const cartModal = document.getElementById("cart-modal");
  const closeCart = document.getElementById("close-cart");

  // Open cart modal
  cartIcon.addEventListener("click", function (e) {
    e.preventDefault();
    cartModal.style.display = "block";
  });

  // Close cart modal
  closeCart.addEventListener("click", function () {
    cartModal.style.display = "none";
  });

  // Close modal when clicking outside
  window.addEventListener("click", function (e) {
    if (e.target === cartModal) {
      cartModal.style.display = "none";
    }
  });

  // Initialize cart
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  updateCartDisplay();

  // Function to update cart display
  function updateCartDisplay() {
    const cartItems = document.querySelector(".cart-items");
    const totalAmount = document.querySelector(".total-amount");

    if (cart.length === 0) {
      cartItems.innerHTML = '<div class="empty-cart-message">Your cart is empty</div>';
      totalAmount.textContent = "Rs. 0.00";
      return;
    }

    let total = 0;
    cartItems.innerHTML = cart
      .map((item, index) => {
        total += item.price * item.quantity;
        return `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
              <h3 class="cart-item-name">${item.name}</h3>
              <p class="cart-item-price">Rs. ${item.price.toFixed(2)}</p>
              <div class="cart-item-quantity">
                <button class="quantity-btn minus" data-index="${index}">-</button>
                <span class="quantity-number">${item.quantity}</span>
                <button class="quantity-btn plus" data-index="${index}">+</button>
                <button class="remove-item" data-index="${index}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    totalAmount.textContent = `Rs. ${total.toFixed(2)}`;
    attachCartItemListeners();
  }

  function attachCartItemListeners() {
    // Quantity increase/decrease buttons
    document.querySelectorAll(".quantity-btn").forEach((button) => {
      button.addEventListener("click", function () {
        const index = parseInt(this.dataset.index);
        if (this.classList.contains("plus")) {
          cart[index].quantity++;
        } else if (this.classList.contains("minus") && cart[index].quantity > 1) {
          cart[index].quantity--;
        }
        updateCartDisplay();
        saveCart();
      });
    });

    // Remove buttons
    document.querySelectorAll(".remove-item").forEach((button) => {
      button.addEventListener("click", function () {
        const index = parseInt(this.dataset.index);
        cart.splice(index, 1);
        updateCartDisplay();
        saveCart();
      });
    });
  }

  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  // Checkout button functionality
  document.querySelector(".checkout-btn").addEventListener("click", function () {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert("Proceeding to checkout...");
  });

  // Add to Cart Function
  window.addToCart = function (product) {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    saveCart();
    updateCartDisplay();
    cartModal.style.display = "block";
  };
});

// Notification Function
function showNotification(message) {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll('.cart-notification');
  existingNotifications.forEach(notification => {
    if (document.body.contains(notification)) {
      document.body.removeChild(notification);
    }
  });

  const notification = document.createElement("div");
  notification.className = "cart-notification";
  notification.textContent = message;

  document.body.appendChild(notification);

  // Force reflow
  notification.offsetHeight;
  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 3000);
}
