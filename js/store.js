// ======================================
// NovaSoft - E-Store
// ======================================

const API_URL = "https://fakestoreapi.com";

const productsGrid = document.getElementById("products-grid");
const storeControls = document.getElementById("store-controls");
const pagination = document.getElementById("pagination");

let allProducts = [];
let allCategories = [];
// Arabic Product Translations
const arabicProducts = {
  1: {
    title: "حقيبة ظهر من فِيلرافين",
    description: "حقيبة مثالية للاستخدام اليومي والتنزه في الغابة، وتحتوي على جيب مبطن لحمل حاسوب محمول حتى 15 بوصة."
  },
  2: {
    title: "قمصان رجالية كاجوال بقصة ضيقة",
    description: "قمصان خفيفة وناعمة بأكمام طويلة وتصميم مريح، مع ياقة دائرية وأزرار أمامية."
  },
  3: {
    title: "سترة رجالية قطنية",
    description: "سترة خارجية مناسبة للربيع والخريف والشتاء، وللعمل والتنزه والتخييم والسفر والأنشطة الخارجية."
  },
  4: {
    title: "ملابس رجالية كاجوال بقصة ضيقة",
    description: "قد يختلف اللون قليلًا بين الشاشة والواقع، كما يُنصح بمراجعة تفاصيل المقاسات لاختلاف بنية الجسم من شخص لآخر."
  },
  5: {
    title: "سوار جون هاردي بتصميم تنين ذهبي وفضي",
    description: "سوار من مجموعة الأساطير، مستوحى من تنين الماء الأسطوري الذي يحمي لؤلؤة المحيط، ويرمز إلى الحب والوفرة والحماية."
  },
  6: {
    title: "خاتم ذهب بتصميم ميكرو بافيه",
    description: "منتج من مركز حفيظ في الولايات المتحدة، مع ضمان الرضا وإمكانية إرجاع الطلب أو استبداله خلال 30 يومًا."
  },
  7: {
    title: "خاتم أميرة مطلي بالذهب الأبيض",
    description: "خاتم أنيق بتصميم ألماس سوليتير، مناسب للخطوبة والزفاف والذكرى السنوية والهدايا في المناسبات الخاصة."
  },
  8: {
    title: "أقراط نفق مزدوجة من الفولاذ المطلي بالذهب الوردي",
    description: "أقراط بتصميم نفق مزدوج، مصنوعة من الفولاذ المقاوم للصدأ عيار 316L ومطلية بالذهب الوردي."
  },
  9: {
    title: "قرص تخزين خارجي محمول WD بسعة 2 تيرابايت",
    description: "قرص تخزين خارجي يدعم USB 3.0 وUSB 2.0، ويوفر نقلًا سريعًا للبيانات وسعة تخزين كبيرة، مع توافق يعتمد على الجهاز ونظام التشغيل."
  },
  10: {
    title: "قرص SSD داخلي SanDisk PLUS بسعة 1 تيرابايت",
    description: "قرص داخلي يساعد على تسريع تشغيل الجهاز وإيقافه وفتح التطبيقات، ويوفر أداءً موثوقًا وسرعات قراءة وكتابة تصل إلى 535 و450 ميجابايت في الثانية."
  },
  11: {
    title: "قرص SSD من Silicon Power بسعة 256 جيجابايت",
    description: "قرص بتقنية 3D NAND لنقل أسرع للبيانات وتحسين أداء الجهاز، مع تقنية SLC Cache وعمر استخدام أطول وتصميم نحيف مناسب للحواسيب المحمولة."
  },
  12: {
    title: "قرص ألعاب خارجي WD بسعة 4 تيرابايت",
    description: "قرص تخزين خارجي محمول متوافق مع PlayStation 4، يتيح توسيع مساحة الألعاب، ويتميز بسهولة الإعداد وتصميم أنيق وضمان محدود لمدة ثلاث سنوات."
  },
  13: {
    title: "شاشة Acer مقاس 21.5 بوصة بدقة Full HD",
    description: "شاشة عريضة بتقنية IPS ودقة 1920×1080، تتميز بتصميم نحيف دون إطار تقريبًا ومعدل تحديث 75 هرتز وزمن استجابة 4 مللي ثانية."
  },
  14: {
    title: "شاشة ألعاب Samsung منحنية مقاس 49 بوصة",
    description: "شاشة ألعاب فائقة العرض بتقنية QLED ودعم HDR، ومعدل تحديث 144 هرتز وزمن استجابة سريع يبلغ 1 مللي ثانية لتقليل ضبابية الحركة."
  },
  15: {
    title: "سترة نسائية شتوية للتزلج بتصميم 3 في 1",
    description: "سترة من البوليستر مع بطانة صوفية دافئة قابلة للفصل، وغطاء رأس وأساور قابلة للتعديل، وجيوب متعددة لحفظ الأغراض."
  },
  16: {
    title: "سترة نسائية من الجلد الصناعي بغطاء رأس قابل للإزالة",
    description: "سترة من الجلد الصناعي بتصميم أنيق ومريح، تحتوي على جيوب أمامية وتفاصيل أزرار عند الخصر، ويُنصح بغسلها يدويًا دون استخدام المبيض."
  },
  17: {
    title: "معطف مطر نسائي مخطط ومقاوم للرياح",
    description: "معطف خفيف مناسب للسفر والاستخدام اليومي، بأكمام طويلة وغطاء رأس وخصر قابل للتعديل، مع إغلاق بالأزرار والسحاب وجيوب جانبية."
  },
  18: {
    title: "قميص نسائي سادة بأكمام قصيرة وياقة قارب",
    description: "قميص خفيف مصنوع من 95% رايون و5% سباندكس، يتميز بمرونة مريحة وتفاصيل مضلعة عند الأكمام والياقة."
  },
  19: {
    title: "قميص Opna نسائي قصير الأكمام",
    description: "قميص من البوليستر بنسبة 100%، خفيف وواسع وجيد التهوية، بخامة تساعد على سحب الرطوبة وياقة على شكل V وقصة مريحة."
  },
  20: {
    title: "قميص نسائي كاجوال قطني من DANVOUY",
    description: "قميص يومي من القطن والسباندكس، بأكمام قصيرة وطبعة وياقة V، وخامة ناعمة ومرنة مناسبة لمختلف الفصول والمناسبات."
  }
};
// Arabic Product Translations

let currentPage = 1;
const productsPerPage = 8;

let currentCategory = "all";
let currentSearch = "";
let currentSort = "default";
let currentView = localStorage.getItem("novasoft-view") || "grid";
let cart = JSON.parse(localStorage.getItem("novasoft-cart")) || [];

cart = cart.filter(item => item.title);
localStorage.setItem("novasoft-cart", JSON.stringify(cart));

console.log("[store] JavaScript loaded");
// Theme Toggle

const themeToggle = document.getElementById("theme-toggle");

let currentTheme =
  localStorage.getItem("novasoft-theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");

function applyTheme() {
  document.documentElement.setAttribute("data-theme", currentTheme);

  themeToggle.textContent = currentTheme === "dark" ? "☀" : "☾";
}

applyTheme();

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";

  localStorage.setItem("novasoft-theme", currentTheme);

  applyTheme();
});
// Language Toggle

const languageToggle = document.getElementById("language-toggle");

let currentLanguage = localStorage.getItem("novasoft-language") || "en";

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir =
    currentLanguage === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-en][data-ar]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageToggle.textContent =
    currentLanguage === "en" ? "AR" : "EN";
}

applyLanguage();

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "ar" : "en";

  localStorage.setItem("novasoft-language", currentLanguage);

  applyLanguage();

  if (allProducts.length > 0) {
    renderControls();
    renderProducts();

    if (cartModal.open) {
      renderCart();
    }

    if (productModal.open && selectedProduct) {
      openProductModal(selectedProduct);
    }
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

 for (let i = 0; i < 8; i++) {
  const skeleton = document.createElement("div");
  skeleton.className = "product-skeleton";
  skeleton.setAttribute("aria-hidden", "true");
  productsGrid.appendChild(skeleton);
}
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
      currentLanguage === "en"
        ? "Your cart is empty."
        : "سلة التسوق فارغة.";

    cartContent.appendChild(emptyMessage);
    return;
  }

  cart.forEach(item => {
    const product = document.createElement("div");

    const productTitle =
      currentLanguage === "ar" && arabicProducts[item.id]
        ? arabicProducts[item.id].title
        : item.title;

    const name = document.createElement("p");
    name.textContent = productTitle;

    const price = document.createElement("p");
    price.textContent = `$${item.price}`;

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const increaseButton = document.createElement("button");
    increaseButton.textContent = "+";

    increaseButton.addEventListener("click", () => {
      item.quantity++;
      localStorage.setItem("novasoft-cart", JSON.stringify(cart));
      updateCartCount();
      console.log("[cart] quantity increased");
      renderCart();
    });

    const decreaseButton = document.createElement("button");
    decreaseButton.textContent = "−";

    decreaseButton.addEventListener("click", () => {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        cart = cart.filter(cartItem => cartItem.id !== item.id);
      }

      localStorage.setItem("novasoft-cart", JSON.stringify(cart));
      updateCartCount();
      console.log("[cart] quantity decreased");
      renderCart();
    });

    const removeButton = document.createElement("button");
    removeButton.textContent =
      currentLanguage === "en" ? "Remove" : "حذف";

    removeButton.addEventListener("click", () => {
      cart = cart.filter(cartItem => cartItem.id !== item.id);

      localStorage.setItem("novasoft-cart", JSON.stringify(cart));
      updateCartCount();
      console.log("[cart] product removed");
      renderCart();
    });

    product.append(
      name,
      price,
      decreaseButton,
      quantity,
      increaseButton,
      removeButton
    );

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
let selectedProduct = null;

function openProductModal(product) {
  modalContent.replaceChildren();
  selectedProduct = product;

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.title;

  const title = document.createElement("h2");
title.textContent =
  currentLanguage === "ar" && arabicProducts[product.id]
    ? arabicProducts[product.id].title
    : product.title;
  const price = document.createElement("p");
  price.textContent = `$${product.price}`;

  const category = document.createElement("p");
category.textContent =
  currentLanguage === "ar"
    ? ({
        "men's clothing": "ملابس رجالية",
        "women's clothing": "ملابس نسائية",
        "jewelery": "مجوهرات",
        "electronics": "إلكترونيات"
      }[product.category] || product.category)
    : product.category;

  const description = document.createElement("p");
 description.textContent =
  currentLanguage === "ar" && arabicProducts[product.id]
    ? arabicProducts[product.id].description
    : product.description;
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
  filteredProducts = filteredProducts.filter(product =>
    product.title.toLowerCase().includes(currentSearch) ||
    (
      currentLanguage === "ar" &&
      arabicProducts[product.id]?.title.toLowerCase().includes(currentSearch)
    )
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
  productsGrid.replaceChildren();

  const emptyMessage = document.createElement("p");
  emptyMessage.textContent =
    currentLanguage === "en"
      ? "No products found."
      : "لم يتم العثور على منتجات.";

  const clearButton = document.createElement("button");
  clearButton.textContent =
    currentLanguage === "en"
      ? "Clear Filters"
      : "مسح الفلاتر";

  clearButton.addEventListener("click", () => {
    currentSearch = "";
    currentCategory = "all";
    currentSort = "default";
    currentPage = 1;

    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.value = "";

    const categorySelect = document.getElementById("category-filter");
    if (categorySelect) categorySelect.value = "all";

    const sortSelect = document.getElementById("sort-filter");
    if (sortSelect) sortSelect.value = "default";

    renderProducts();
  });

  productsGrid.append(emptyMessage, clearButton);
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
  title.textContent =
  currentLanguage === "ar" && arabicProducts[product.id]
    ? arabicProducts[product.id].title
    : product.title;  

    const price = document.createElement("p");
    price.textContent = `$${product.price}`;

    const category = document.createElement("p");
  category.textContent =
  currentLanguage === "ar"
    ? ({
        "men's clothing": "ملابس رجالية",
        "women's clothing": "ملابس نسائية",
        "jewelery": "مجوهرات",
        "electronics": "إلكترونيات"
      }[product.category] || product.category)
    : product.category;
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
  searchInput.id = "search-input";
  searchInput.type = "search";
searchInput.placeholder =
  currentLanguage === "en" ? "Search products..." : "ابحثي عن المنتجات...";

searchInput.setAttribute(
  "aria-label",
  currentLanguage === "en" ? "Search products" : "البحث عن المنتجات"
);
  let searchTimer;

 searchInput.value = currentSearch;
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
  categorySelect.id = "category-filter";
  categorySelect.setAttribute("aria-label", "Filter by category");

  const allOption = document.createElement("option");
  allOption.value = "all";
 allOption.textContent =
  currentLanguage === "en" ? "All Categories" : "جميع التصنيفات";
  categorySelect.appendChild(allOption);

allCategories.forEach(category => {
  const option = document.createElement("option");
  option.value = category;

  option.textContent =
    currentLanguage === "ar"
      ? ({
          "men's clothing": "ملابس رجالية",
          "women's clothing": "ملابس نسائية",
          "jewelery": "مجوهرات",
          "electronics": "إلكترونيات"
        }[category] || category)
      : category;

  categorySelect.appendChild(option);
});

  categorySelect.value = currentCategory;
  categorySelect.addEventListener("change", () => {
    currentCategory = categorySelect.value;
    currentPage = 1;

    console.log("[filter] category:", currentCategory);

    renderProducts();
  });

  const sortSelect = document.createElement("select");
  sortSelect.id = "sort-filter";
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

 sortSelect.value = currentSort;
  sortSelect.addEventListener("change", () => {
    currentSort = sortSelect.value;
    currentPage = 1;
    renderProducts();
  });

const gridButton = document.createElement("button");
gridButton.textContent =
  currentLanguage === "en" ? "Grid" : "شبكة";
gridButton.setAttribute(
  "aria-pressed",
  currentView === "grid" ? "true" : "false"
);

gridButton.addEventListener("click", () => {
  currentView = "grid";
  localStorage.setItem("novasoft-view", currentView);
  renderProducts();
  renderControls();
});

const listButton = document.createElement("button");
listButton.textContent =
  currentLanguage === "en" ? "List" : "قائمة";
listButton.setAttribute(
  "aria-pressed",
  currentView === "list" ? "true" : "false"
);

listButton.addEventListener("click", () => {
  currentView = "list";
  localStorage.setItem("novasoft-view", currentView);
  renderProducts();
  renderControls();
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
  const rangeInfo = document.createElement("p");

const firstProduct = totalProducts === 0
  ? 0
  : (currentPage - 1) * productsPerPage + 1;

const lastProduct = Math.min(
  currentPage * productsPerPage,
  totalProducts
);

rangeInfo.textContent =
  currentLanguage === "en"
    ? `Showing ${firstProduct}–${lastProduct} of ${totalProducts}`
    : `عرض ${firstProduct}–${lastProduct} من أصل ${totalProducts}`;

pagination.appendChild(rangeInfo);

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
