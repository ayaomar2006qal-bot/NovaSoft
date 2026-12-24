// ======================================
// NovaSoft - E-Store
// ======================================

const API_URL = "https://fakestoreapi.com";

const productsGrid = document.getElementById("products-grid");
const storeControls = document.getElementById("store-controls");
const pagination = document.getElementById("pagination");

let allProducts = [];
let allCategories = [];

let currentPage = 1;
const productsPerPage = 8;

let currentCategory = "all";
let currentSearch = "";
let currentSort = "default";
let currentView = "grid";

let cart = JSON.parse(localStorage.getItem("novasoft-cart")) || [];

cart = cart.filter(item => item.title);
localStorage.setItem("novasoft-cart", JSON.stringify(cart));

console.log("[store] JavaScript loaded");
// Theme Toggle

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  const isDark =
    document.documentElement.getAttribute("data-theme") !== "dark";

  document.documentElement.setAttribute(
    "data-theme",
    isDark ? "dark" : "light"
  );

  themeToggle.textContent = isDark ? "☀" : "☾";
});

// Language Toggle

const languageToggle = document.getElementById("language-toggle");

let currentLanguage = "en";

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "ar" : "en";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir =
    currentLanguage === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-en][data-ar]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageToggle.textContent =
    currentLanguage === "en" ? "AR" : "EN";

  if (allProducts.length > 0) {
    renderControls();
    renderProducts();
  }
});

// Reveal animations

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});

// 1. Load products and categories from Fake Store API

async function loadStore() {
  productsGrid.replaceChildren();

  productsGrid.textContent =
    currentLanguage === "en"
      ? "Loading products..."
      : "جاري تحميل المنتجات...";

  try {
    const [productsResponse, categoriesResponse] = await Promise.all([
      fetch(`${API_URL}/products`),
      fetch(`${API_URL}/products/categories`)
    ]);

    if (!productsResponse.ok || !categoriesResponse.ok) {
      throw new Error("Could not load store data");
    }

    allProducts = await productsResponse.json();
    allCategories = await categoriesResponse.json();

    renderControls();

    console.log("[store] Products loaded:", allProducts.length);
    console.log("[store] Categories loaded:", allCategories.length);

    renderProducts();

  } catch (error) {
    console.error("[store] Loading error:", error);

    productsGrid.replaceChildren();

    const errorMessage = document.createElement("p");
    errorMessage.textContent =
      currentLanguage === "en"
        ? "Could not load products. Please try again."
        : "تعذّر تحميل المنتجات. يُرجى المحاولة مرة أخرى.";

    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.textContent =
      currentLanguage === "en"
        ? "Try Again"
        : "إعادة المحاولة";

    retryButton.addEventListener("click", () => {
      loadStore();
    });

    productsGrid.append(errorMessage, retryButton);
  }
}
function updateCartCount() {
  document.getElementById("cart-count").textContent =
    cart.reduce((total, item) => total + item.quantity, 0);
}

function addToCart(product) {
  const existingProduct = cart.find(
    item => item.id === product.id
  );

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
   cart.push({
  id: product.id,
  title: product.title,
  price: product.price,
  image: product.image,
  quantity: 1
});
  }

  localStorage.setItem("novasoft-cart", JSON.stringify(cart));
  updateCartCount();

  console.log("[cart] Product added:", product.title);
}
function renderCart() {
  cartContent.replaceChildren();

  const title = document.createElement("h2");
 title.textContent =
  currentLanguage === "en" ? "Your Shopping Cart" : "سلة التسوق";
  cartContent.appendChild(title);
  const closeCartButton = document.createElement("button");
closeCartButton.textContent =
  currentLanguage === "en" ? "Close" : "إغلاق";
closeCartButton.addEventListener("click", () => {
  cartModal.close();
});

cartContent.appendChild(closeCartButton);

  if (cart.length === 0) {
    const emptyMessage = document.createElement("p");
   emptyMessage.textContent =
  currentLanguage === "en" ? "Your cart is empty." : "سلة التسوق فارغة.";
    cartContent.appendChild(emptyMessage);
    return;
  }

  cart.forEach(item => {
    const product = document.createElement("p");
    product.textContent =
      `${item.title} - $${item.price} × ${item.quantity}`;

    cartContent.appendChild(product);
  });

  const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);

const totalElement = document.createElement("h3");
totalElement.textContent =
  currentLanguage === "en"
    ? `Total: $${total.toFixed(2)}`
    : `الإجمالي: $${total.toFixed(2)}`;

cartContent.appendChild(totalElement);
}
// Product Details Modal
// Cart Modal
const cartModal = document.createElement("dialog");
cartModal.className = "cart-modal";

const cartContent = document.createElement("div");
cartContent.className = "cart-modal-content";

cartModal.appendChild(cartContent);
document.body.appendChild(cartModal);
const cartButton = document.getElementById("cart-button");

cartButton.addEventListener("click", () => {
  renderCart();
  cartModal.showModal();
});
cartModal.addEventListener("click", (event) => {
  if (event.target === cartModal) {
    cartModal.close();
  }
});
const productModal = document.createElement("dialog");
productModal.className = "product-modal";

const modalContent = document.createElement("div");
modalContent.className = "product-modal-content";

productModal.appendChild(modalContent);
document.body.appendChild(productModal);

function closeProductModal() {
  productModal.close();
  modalContent.replaceChildren();
}
function openProductModal(product) {
  modalContent.replaceChildren();

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.title;

  const title = document.createElement("h2");
  title.textContent = product.title;

  const price = document.createElement("p");
  price.textContent = `$${product.price}`;

  const category = document.createElement("p");
  category.textContent = product.category;

  const description = document.createElement("p");
  description.textContent = product.description;

 const addButton = document.createElement("button");
addButton.textContent =
  currentLanguage === "en" ? "Add to Cart" : "أضيفي إلى السلة";

addButton.addEventListener("click", () => {
  addToCart(product);
  closeProductModal();
});
const closeButton = document.createElement("button");
closeButton.textContent =
  currentLanguage === "en" ? "Close" : "إغلاق";
closeButton.addEventListener("click", closeProductModal);

 modalContent.append(
  image,
  title,
  price,
  category,
  description,
  addButton,
  closeButton
);

  productModal.showModal();
}
productModal.addEventListener("click", (event) => {
  if (event.target === productModal) {
    closeProductModal();
  }
});
// 2. Display products

function renderProducts() {
  productsGrid.innerHTML = "";
  productsGrid.classList.toggle("list-view", currentView === "list");

  let filteredProducts = [...allProducts];

  if (currentCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      product => product.category === currentCategory
    );
  }

  if (currentSearch) {
    filteredProducts = filteredProducts.filter(
      product => product.title.toLowerCase().includes(currentSearch)
    );
  }

  if (currentSort === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (currentSort === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const start = (currentPage - 1) * productsPerPage;
  const visibleProducts = filteredProducts.slice(
    start,
    start + productsPerPage
  );

 if (visibleProducts.length === 0) {
 productsGrid.textContent =
  currentLanguage === "en" ? "No products found." : "لم يتم العثور على منتجات.";
  pagination.replaceChildren();
  return;
}

  visibleProducts.forEach(product => {

    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.title;

    const title = document.createElement("h3");
    title.textContent = product.title;

    const price = document.createElement("p");
    price.textContent = `$${product.price}`;

    const category = document.createElement("p");
    category.textContent = product.category;

    card.append(image, title, price, category);
    card.addEventListener("click", () => {
  openProductModal(product);
});
    
    productsGrid.appendChild(card);
  });
renderPagination(filteredProducts.length);
}

// 3. Search, category and sorting controls

function renderControls() {
  storeControls.replaceChildren();

  const searchInput = document.createElement("input");
  searchInput.type = "search";
searchInput.placeholder =
  currentLanguage === "en" ? "Search products..." : "ابحثي عن المنتجات...";

searchInput.setAttribute(
  "aria-label",
  currentLanguage === "en" ? "Search products" : "البحث عن المنتجات"
);
  let searchTimer;

  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);

    searchTimer = setTimeout(() => {
      currentSearch = searchInput.value.trim().toLowerCase();
      currentPage = 1;

      console.log(`[search] running for "${currentSearch}"`);

      renderProducts();
    }, 300);
  });

  const categorySelect = document.createElement("select");
  categorySelect.setAttribute("aria-label", "Filter by category");

  const allOption = document.createElement("option");
  allOption.value = "all";
 allOption.textContent =
  currentLanguage === "en" ? "All Categories" : "جميع التصنيفات";
  categorySelect.appendChild(allOption);

  allCategories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });

  categorySelect.addEventListener("change", () => {
    currentCategory = categorySelect.value;
    currentPage = 1;

    console.log("[filter] category:", currentCategory);

    renderProducts();
  });

  const sortSelect = document.createElement("select");
  sortSelect.setAttribute("aria-label", "Sort products");

const sortOptions = [
  ["default", currentLanguage === "en" ? "Default" : "الافتراضي"],
  ["low-high", currentLanguage === "en" ? "Price: Low to High" : "السعر: من الأقل إلى الأعلى"],
  ["high-low", currentLanguage === "en" ? "Price: High to Low" : "السعر: من الأعلى إلى الأقل"]
];

  sortOptions.forEach(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    sortSelect.appendChild(option);
  });

  sortSelect.addEventListener("change", () => {
    currentSort = sortSelect.value;
    currentPage = 1;
    renderProducts();
  });

 const gridButton = document.createElement("button");
gridButton.textContent =
  currentLanguage === "en" ? "Grid" : "شبكة";
gridButton.addEventListener("click", () => {
  currentView = "grid";
  renderProducts();
});

const listButton = document.createElement("button");
listButton.textContent =
  currentLanguage === "en" ? "List" : "قائمة";
listButton.addEventListener("click", () => {
  currentView = "list";
  renderProducts();
});

storeControls.append(
  searchInput,
  categorySelect,
  sortSelect,
  gridButton,
  listButton
);
}

// 4. Product pagination

function renderPagination(totalProducts) {
  pagination.replaceChildren();

  const totalPages = Math.ceil(totalProducts / productsPerPage);

  if (totalPages <= 1) return;

  const previousButton = document.createElement("button");
  previousButton.textContent =
  currentLanguage === "en" ? "Previous" : "السابق";
  previousButton.disabled = currentPage === 1;

  previousButton.addEventListener("click", () => {
    currentPage--;
    renderProducts();
  });

  pagination.appendChild(previousButton);

  for (let page = 1; page <= totalPages; page++) {
    const pageButton = document.createElement("button");
    pageButton.textContent = page;
    pageButton.setAttribute("aria-label", `Page ${page}`);
    pageButton.setAttribute("aria-current",
      page === currentPage ? "page" : "false"
    );

    pageButton.addEventListener("click", () => {
      currentPage = page;
      renderProducts();
    });

    pagination.appendChild(pageButton);
  }

  const nextButton = document.createElement("button");
 nextButton.textContent =
  currentLanguage === "en" ? "Next" : "التالي";
  nextButton.disabled = currentPage === totalPages;

  nextButton.addEventListener("click", () => {
    currentPage++;
    renderProducts();
  });

  pagination.appendChild(nextButton);
}

// 5. Start the store
updateCartCount();
loadStore();
