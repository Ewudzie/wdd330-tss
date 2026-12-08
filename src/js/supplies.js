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

// Products currently shown, kept so sorting doesn't need another fetch
let currentProducts = [];

// Builds the HTML for one product card, with a discount badge if on sale
function productCardTemplate(product) {
  const discount = Math.round(product.discountPercentage ?? 0);
  const salePrice = product.price * (1 - discount / 100);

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

// One listener on the list handles every card's button (event delegation)
productList.addEventListener("click", (event) => {
  const button = event.target.closest(".add-to-cart");
  if (!button) return;

  const product = currentProducts.find(
    (p) => p.id === Number(button.dataset.id),
  );
  const discount = Math.round(product.discountPercentage ?? 0);
  cart.addItem({
    id: product.id,
    title: product.title,
    thumbnail: product.thumbnail,
    price: product.price * (1 - discount / 100),
  });

  button.textContent = "Added ✓";
  updateCartCount();
});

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
