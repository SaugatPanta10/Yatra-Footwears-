// Initialize cart array and load from localStorage if exists
let cart = JSON.parse(localStorage.getItem("cart")) || [];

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

  if (searchInput) {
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
    if (searchBar) {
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
          const resultItems = searchResults.querySelectorAll(
            ".search-result-item"
          );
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
                // Find the product on the page by name
                const allProductNames =
                  document.querySelectorAll(".product-name");
                let foundProduct = null;

                allProductNames.forEach((nameElement) => {
                  if (nameElement.textContent.trim() === product.name) {
                    foundProduct = nameElement.closest(".product-card");
                  }
                });

                if (foundProduct) {
                  // Hide search results
                  searchResults.style.display = "none";

                  // Scroll to the product
                  foundProduct.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });

                  // Add highlight effect
                  foundProduct.style.transition = "background-color 0.5s ease";
                  foundProduct.style.backgroundColor =
                    "rgba(212, 175, 55, 0.3)";

                  // Remove highlight after animation
                  setTimeout(() => {
                    foundProduct.style.backgroundColor = "";
                  }, 2000);
                }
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
    }
  }
};

// Function to format price (remove Rs. and commas, convert to number)
const formatPrice = (price) => {
  if (typeof price === "string") {
    return parseFloat(price.replace("Rs.", "").replace(/,/g, "").trim());
  }
  return price;
};

// Function to save cart to localStorage
const saveCart = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartIcon();
  updateCartModal();
};

// Function to update cart icon with item count
const updateCartIcon = () => {
  const cartIcon = document.querySelector(".cart-icon");
  if (cartIcon) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartIcon.setAttribute("data-count", totalItems);
    cartIcon.style.setProperty("--count", `'${totalItems}'`);
  }
};

// Function to show cart notification
function showCartNotification() {
  // Remove any existing notifications first
  const oldNotifications = document.querySelectorAll(".cart-notification");
  oldNotifications.forEach((notification) => notification.remove());

  // Create new notification
  const notification = document.createElement("div");
  notification.className = "cart-notification";
  notification.textContent = "Added to cart!";
  document.body.appendChild(notification);

  // Trigger the animation
  setTimeout(() => {
    notification.classList.add("show");
  }, 10);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Function to update cart modal
const updateCartModal = () => {
  const cartItems = document.querySelector(".cart-items");
  const totalAmount = document.querySelector(".total-amount");

  if (!cartItems || !totalAmount) return;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<div class="empty-cart-message">Your cart is empty</div>';
    totalAmount.textContent = "Rs.0";
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">Rs.${formatPrice(
          item.discountedPrice || item.originalPrice
        )}</div>
        <div class="cart-item-quantity">
          <button class="quantity-btn minus">-</button>
          <span class="quantity-number">${item.quantity}</span>
          <button class="quantity-btn plus">+</button>
          <button class="remove-item">x</button>
        </div>
      </div>
    </div>
  `
    )
    .join("");

  const total = cart.reduce(
    (sum, item) =>
      sum +
      formatPrice(item.discountedPrice || item.originalPrice) * item.quantity,
    0
  );
  totalAmount.textContent = `Rs.${total}`;

  // Add event listeners for quantity buttons
  cartItems.querySelectorAll(".quantity-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const cartItem = e.target.closest(".cart-item");
      const itemId = cartItem.dataset.id;
      const item = cart.find((i) => i.id === itemId);

      if (e.target.classList.contains("plus")) {
        item.quantity++;
      } else if (e.target.classList.contains("minus")) {
        item.quantity = Math.max(0, item.quantity - 1);
        if (item.quantity === 0) {
          cart = cart.filter((i) => i.id !== itemId);
        }
      }

      saveCart();
    });
  });

  // Add event listeners for remove buttons
  cartItems.querySelectorAll(".remove-item").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const cartItem = e.target.closest(".cart-item");
      const itemId = cartItem.dataset.id;
      cart = cart.filter((item) => item.id !== itemId);
      saveCart();
    });
  });
};

// Load cart on page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartIcon();
  updateCartModal();

  // Setup cart modal event listeners
  const cartModal = document.getElementById("cart-modal");
  const closeCart = document.querySelector(".close-cart");
  const cartIcon = document.querySelector(".cart-icon");
  const checkoutBtn = document.querySelector(".checkout-btn");

  cartIcon?.addEventListener("click", (e) => {
    e.preventDefault();
    cartModal.classList.add("show");
  });

  closeCart?.addEventListener("click", () => {
    cartModal.classList.remove("show");
  });

  cartModal?.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      cartModal.classList.remove("show");
    }
  });

  checkoutBtn?.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert(
      "Thank you for your purchase! This is a demo, so no actual purchase will be made."
    );
    cart = [];
    saveCart();
    cartModal.classList.remove("show");
  });

  // Add to cart functionality
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", function (e) {
      const productCard = this.closest(".product-info");
      const productContainer = this.closest(".product-card");
      if (!productCard || !productContainer) return;

      const productName =
        productCard.querySelector(".product-name")?.textContent;
      const priceElement = productCard.querySelector(".product-price");
      const productImage =
        productContainer.querySelector(".product-image")?.src;
      let originalPrice = 0,
        discountedPrice = 0;

      if (priceElement) {
        const originalPriceElement =
          priceElement.querySelector(".original-price");
        const discountedPriceElement =
          priceElement.querySelector(".discounted-price");

        if (originalPriceElement && discountedPriceElement) {
          originalPrice = formatPrice(originalPriceElement.textContent);
          discountedPrice = formatPrice(discountedPriceElement.textContent);
        } else {
          originalPrice = formatPrice(priceElement.textContent);
          discountedPrice = originalPrice;
        }
      }

      const productId = productName?.toLowerCase().replace(/\s+/g, "-");

      const existingProduct = cart.find((item) => item.id === productId);
      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        cart.push({
          id: productId,
          name: productName,
          originalPrice: originalPrice,
          discountedPrice: discountedPrice,
          image: productImage,
          quantity: 1,
        });
      }

      saveCart();
      showCartNotification();
    });
  });
});
