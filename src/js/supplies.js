// Supplies page: loads products from DummyJSON and renders them
import SupplyService from "./SupplyService.mjs";
import {
  renderListWithTemplate,
  loadHeaderFooter,
  updateCartCount,
} from "./utils.mjs";
import Cart from "./Cart.mjs";

const service = new SupplyService();
const cart = new Cart();

loadHeaderFooter();
const productList = document.querySelector(".product-list");

const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");
const brandSelect = document.querySelector("#brand");

// Products currently shown, kept so sorting doesn't need another fetch
let currentProducts = [];

// A product's discount as a whole number, e.g. 4.69 becomes 5
function getDiscount(product) {
  return Math.round(product.discountPercentage ?? 0);
}

// A product's price after its discount
function getSalePrice(product) {
  return product.price * (1 - getDiscount(product) / 100);
}

// Builds the HTML for one product card, with a discount badge if on sale
function productCardTemplate(product) {
  const discount = getDiscount(product);
  const salePrice = getSalePrice(product);

  const badge =
    discount > 0 ? `<span class="badge">-${discount}% OFF</span>` : "";
  const oldPrice =
    discount > 0
      ? `<s class="product-card__old-price">$${product.price.toFixed(2)}</s>`
      : "";

  return `<li class="product-card">
    ${badge}
    <img src="${product.thumbnail}" alt="${product.title}" loading="lazy" width="200" height="200" />
    <p class="product-card__brand">${product.brand ?? ""}</p>
    <h2 class="product-card__title">${product.title}</h2>
    <p class="product-card__price">${oldPrice} $${salePrice.toFixed(2)}</p>
    <button type="button" class="button add-to-cart" data-id="${product.id}">Add to Cart</button>
  </li>`;
}

// Returns a sorted copy of the products based on the Sort dropdown
function sortProducts(products, sortBy) {
  const sorted = [...products];
  if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
  return sorted;
}

// Rebuilds the Brand dropdown from the brands in the loaded products
function updateBrandOptions(products) {
  const brands = [
    ...new Set(products.map((p) => p.brand).filter(Boolean)),
  ].sort();
  brandSelect.innerHTML =
    `<option value="all">All brands</option>` +
    brands
      .map((brand) => `<option value="${brand}">${brand}</option>`)
      .join("");
}

// Shows the loaded products, filtered by brand and sorted
function renderProducts() {
  const brand = brandSelect.value;
  const filtered =
    brand === "all"
      ? currentProducts
      : currentProducts.filter((p) => p.brand === brand);
  renderListWithTemplate(
    productCardTemplate,
    productList,
    sortProducts(filtered, sortSelect.value),
  );
}

// One listener on the list handles every card's button (event delegation)
productList.addEventListener("click", (event) => {
  const button = event.target.closest(".add-to-cart");
  if (!button) return;

  const product = currentProducts.find(
    (p) => p.id === Number(button.dataset.id),
  );
  cart.addItem({
    id: product.id,
    title: product.title,
    thumbnail: product.thumbnail,
    price: getSalePrice(product),
  });

  button.textContent = "Added ✓";
  updateCartCount();
});

// Fetches one category and shows it on the page
async function loadProducts(category) {
  productList.innerHTML = "<li>Loading products...</li>";
  try {
    currentProducts = await service.getProductsByCategory(category);
    updateBrandOptions(currentProducts);
    renderProducts();
  } catch {
    productList.innerHTML = "<li>Sorry, products could not be loaded.</li>";
  }
}

// Changing the category fetches new products
categorySelect.addEventListener("change", () => {
  loadProducts(categorySelect.value);
});

// Changing the sort only reorders what is already loaded
sortSelect.addEventListener("change", renderProducts);

// Changing the brand only filters what is already loaded
brandSelect.addEventListener("change", renderProducts);

loadProducts(categorySelect.value);
