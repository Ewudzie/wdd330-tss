// Supplies page: loads products from DummyJSON and renders them
import SupplyService from "./SupplyService.mjs";
import { renderListWithTemplate } from "./utils.mjs";

const service = new SupplyService();
const productList = document.querySelector(".product-list");

const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");

// Products currently shown, kept so sorting doesn't need another fetch
let currentProducts = [];

// Builds the HTML for one product card
function productCardTemplate(product) {
  return `<li class="product-card">
    <img src="${product.thumbnail}" alt="${product.title}" loading="lazy" width="200" height="200" />
    <p class="product-card__brand">${product.brand ?? ""}</p>
    <h2 class="product-card__title">${product.title}</h2>
    <p class="product-card__price">$${product.price.toFixed(2)}</p>
  </li>`;
}
// Returns a sorted copy of the products based on the Sort dropdown
function sortProducts(products, sortBy) {
  const sorted = [...products];
  if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
  return sorted;
}

// Fetches one category and shows it on the page
async function loadProducts(category) {
  productList.innerHTML = "<li>Loading products...</li>";
  try {
    currentProducts = await service.getProductsByCategory(category);
    renderListWithTemplate(
      productCardTemplate,
      productList,
      sortProducts(currentProducts, sortSelect.value),
    );
  } catch {
    productList.innerHTML = "<li>Sorry, products could not be loaded.</li>";
  }
}

// Changing the category fetches new products
categorySelect.addEventListener("change", () => {
  loadProducts(categorySelect.value);
});

// Changing the sort only reorders what is already loaded
sortSelect.addEventListener("change", () => {
  renderListWithTemplate(
    productCardTemplate,
    productList,
    sortProducts(currentProducts, sortSelect.value),
  );
});

loadProducts(categorySelect.value);
