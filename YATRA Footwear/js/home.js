// Scroll Animation
const animateOnScroll = () => {
  const elements = document.querySelectorAll(
    ".product-item, .category-item, .offer-item"
  );

  elements.forEach((element) => {
    const elementPosition = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;

    if (elementPosition < screenPosition) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    }
  });
};

// Set initial state
document
  .querySelectorAll(".product-item, .category-item, .offer-item")
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "all 0.6s ease";
  });

// Add scroll event listener
window.addEventListener("scroll", animateOnScroll);
// Trigger once on load
window.addEventListener("load", animateOnScroll);

// Global Search functionality
window.onload = function () {
  const searchInput = document.getElementById("searchbar");

  // Product database - add all products here
  const allProducts = [
    {
      name: "Adidas Samba",
      price: "Rs.16,500",
      category: "Adidas",
      url: "/YATRA Footwear/html/adidas1.html",
    },
    { name: "Adidas Adizero Asios", price: "Rs.19,500", category: "Adidas" },
    { name: "Adidas Forum", price: "Rs.25,000", category: "Adidas" },
    { name: "Yeezy Boost 350", price: "Rs.19,999", category: "Adidas" },
    { name: "Yeezy Boost 700", price: "Rs.34,000", category: "Adidas" },
    { name: "Anthony Edwards 1 Low", price: "Rs.32,850", category: "Adidas" },
    { name: "Harden Volume 9", price: "Rs.47,000", category: "Adidas" },
    { name: "Ultraboost 1.0", price: "Rs.25,999", category: "Adidas" },
    {
      name: "Air Force 1",
      price: "Rs.23,000",
      category: "Nike",
      url: "/YATRA Footwear/html/nike1.html",
    },
    { name: "Air Max 1", price: "Rs.29,000", category: "Nike" },
    { name: "Nike Dunk Low Retro", price: "Rs.35,000", category: "Nike" },
    { name: "Nike P-6000", price: "Rs.39,000", category: "Nike" },
    { name: "Nike V5", price: "Rs.37,500", category: "Nike" },
    {
      name: "Vans Old Skool",
      price: "Rs.12,999",
      category: "Vans",
      url: "/YATRA Footwear/html/vans1.html",
    },
    {
      name: "Iconic Yellow Boot",
      price: "Rs.18,999",
      category: "Timberland",
      url: "/YATRA Footwear/html/timberland1.html",
    },
    {
      name: "Dr Martens Chelsea Boots",
      price: "Rs.22,999",
      category: "Dr Martens",
      url: "/YATRA Footwear/html/drmartens1.html",
    },
    {
      name: "Balenciaga Triple S",
      price: "Rs.37,000",
      category: "Balenciaga",
      url: "/YATRA Footwear/html/balenciaga1.html",
    },
    {
      name: "Air Jordan 1 Chicago",
      price: "Rs.45,999",
      category: "Jordan",
      url: "/YATRA Footwear/html/jordan1.html",
    },
    {
      name: "New Balance 2002R",
      price: "Rs.14,999",
      category: "New Balance",
      url: "/YATRA Footwear/html/newbalance1.html",
    },
  ];
  //We can add more products as needed

  // Create search results container
  const searchResults = document.createElement("div");
  searchResults.className = "search-results";
  searchResults.style.display = "none";
  searchResults.style.position = "absolute";
  searchResults.style.top = "100%";
  searchResults.style.left = "0";
  searchResults.style.right = "0";
  searchResults.style.maxHeight = "400px";
  searchResults.style.overflowY = "auto";
  searchResults.style.background = "rgba(18, 18, 18, 0.95)";
  searchResults.style.borderRadius = "0 0 10px 10px";
  searchResults.style.zIndex = "1000";
  searchResults.style.backdropFilter = "blur(5px)";
  searchResults.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";

  // Add search results container after search input
  const searchBar = document.querySelector(".search-bar");
  searchBar.style.position = "relative";
  searchBar.appendChild(searchResults);

  searchInput.addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    if (searchText.length < 2) {
      searchResults.style.display = "none";
      return;
    }

    // Filter products
    const matches = allProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText)
    );

    // Display results
    if (matches.length > 0) {
      searchResults.innerHTML = matches
        .map(
          (product) => `
        <div class="search-result-item" style="padding: 10px 15px; border-bottom: 1px solid rgba(255,255,255,0.1); cursor: pointer;">
          <div style="color: var(--text-gold); font-weight: bold;">${product.name}</div>
          <div style="color: var(--text-light); font-size: 0.9em;">
            ${product.category} - ${product.price}
          </div>
        </div>
      `
        )
        .join("");
      searchResults.style.display = "block";

      // Add click handlers
      const resultItems = searchResults.querySelectorAll(".search-result-item");
      resultItems.forEach((item, index) => {
        item.addEventListener("mouseover", () => {
          item.style.backgroundColor = "rgba(255,255,255,0.1)";
        });
        item.addEventListener("mouseout", () => {
          item.style.backgroundColor = "transparent";
        });
        item.addEventListener("click", () => {
          const product = matches[index];
          if (product.url) {
            window.location.href = product.url;
          } else {
            window.location.href = "/html/product.html";
          }
        });
      });
    } else {
      searchResults.innerHTML = `
        <div style="padding: 10px 15px; color: var(--text-light);">
          No products found
        </div>
      `;
      searchResults.style.display = "block";
    }
  });

  // Close search results when clicking outside
  document.addEventListener("click", function (e) {
    if (!searchBar.contains(e.target)) {
      searchResults.style.display = "none";
    }
  });
};

// Newsletter Form Handling
const newsletterForm = document.getElementById("newsletter-form");

newsletterForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const emailInput = document.getElementById("email");
  const email = emailInput.value;

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showNotification("Please enter a valid email address", "error");
    return;
  }

  try {
    // Here you would typically send this to your backend
    // For now, we'll just simulate success
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network request

    showNotification("Thank you for subscribing!", "success");
    emailInput.value = ""; // Clear the input
  } catch (error) {
    showNotification("Something went wrong. Please try again.", "error");
  }
});

// Notification System
function showNotification(message, type) {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.textContent = message;

  // Add notification styles
  notification.style.position = "fixed";
  notification.style.bottom = "20px";
  notification.style.right = "20px";
  notification.style.padding = "15px 25px";
  notification.style.borderRadius = "5px";
  notification.style.color = "#fff";
  notification.style.backgroundColor =
    type === "success" ? "#4CAF50" : "#f44336";
  notification.style.boxShadow = "0 2px 5px rgba(0,0,0,0.2)";
  notification.style.transition = "all 0.3s ease";
  notification.style.zIndex = "1000";

  // Add to document
  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.opacity = "0";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}
// Cart Functionality
document.addEventListener("DOMContentLoaded", function () {
  const cartIcon = document.getElementById("cart-icon");
  const cartModal = document.getElementById("cart-modal");
  const closeCart = document.getElementById("close-cart");

  // Open cart modal
  cartIcon.addEventListener("click", function (e) {
    e.preventDefault();
    cartModal.style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent scrolling when modal is open
  });

  // Close cart modal
  closeCart.addEventListener("click", function () {
    cartModal.style.display = "none";
    document.body.style.overflow = "auto"; // Re-enable scrolling
  });

  // Close modal when clicking outside
  window.addEventListener("click", function (e) {
    if (e.target === cartModal) {
      cartModal.style.display = "none";
      document.body.style.overflow = "auto";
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
      cartItems.innerHTML =
        '<div class="empty-cart-message">Your cart is empty</div>';
      totalAmount.textContent = "₹0.00";
      return;
    }

    let total = 0;
    cartItems.innerHTML = cart
      .map((item, index) => {
        total += item.price * item.quantity;
        return `
                <div class="cart-item">
                    <img src="${item.image}" alt="${
          item.name
        }" class="cart-item-image">
                    <div class="cart-item-details">
                        <h3 class="cart-item-name">${item.name}</h3>
                        <p class="cart-item-price">₹${item.price.toFixed(2)}</p>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn minus" data-index="${index}">-</button>
                            <span class="quantity-number">${
                              item.quantity
                            }</span>
                            <button class="quantity-btn plus" data-index="${index}">+</button>
                            <button class="remove-item" data-index="${index}">Remove</button>
                        </div>
                    </div>
                </div>
            `;
      })
      .join("");

    totalAmount.textContent = `₹${total.toFixed(2)}`;

    // Add event listeners for quantity buttons and remove buttons
    attachCartItemListeners();
  }

  function attachCartItemListeners() {
    // Quantity increase/decrease buttons
    document.querySelectorAll(".quantity-btn").forEach((button) => {
      button.addEventListener("click", function () {
        const index = parseInt(this.dataset.index);
        if (this.classList.contains("plus")) {
          cart[index].quantity++;
        } else if (
          this.classList.contains("minus") &&
          cart[index].quantity > 1
        ) {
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
  document
    .querySelector(".checkout-btn")
    .addEventListener("click", function () {
      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }
      // Add your checkout logic here
      alert("Proceeding to checkout...");
      // You can redirect to a checkout page or implement your checkout process
    });

  // Add to Cart Function (can be called from product pages)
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
    showCartNotification("Item added to cart!");
  };
});

// Cart Notification Function
function showCartNotification(message) {
  const notification = document.createElement("div");
  notification.className = "cart-notification";
  notification.textContent = message;

  document.body.appendChild(notification);

  // Trigger animation
  setTimeout(() => {
    notification.classList.add("show");
  }, 10);

  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}
