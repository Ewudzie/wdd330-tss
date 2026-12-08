// ShoppingCart.mjs - renders the items in the cart and the cart total
import Cart from "./Cart.mjs";
import { renderListWithTemplate, updateCartCount } from "./utils.mjs";

// HTML for one cart item
function cartItemTemplate(item) {
  const lineTotal = item.price * item.quantity;
  return `<li class="cart-card">
    <img src="${item.thumbnail}" alt="${item.title}" loading="lazy" />
    <div class="cart-card__info">
      <h2 class="cart-card__title">${item.title}</h2>
      <p class="cart-card__quantity">Qty: ${item.quantity} × $${item.price.toFixed(2)}</p>
    </div>
    <p class="cart-card__price">$${lineTotal.toFixed(2)}</p>
    <button type="button" class="cart-card__remove" data-id="${item.id}" aria-label="Remove ${item.title}">✕</button>
  </li>`;
}

export default class ShoppingCart {
  // listElement: the <ul> the cart items are rendered into
  constructor(listElement) {
    this.cart = new Cart();
    this.listElement = listElement;
  }

  // Draw the cart, and listen for Remove clicks (one listener for every item)
  init() {
    this.listElement.addEventListener("click", (event) => {
      const button = event.target.closest(".cart-card__remove");
      if (!button) return;
      this.cart.removeItem(Number(button.dataset.id));
      this.render();
    });
    this.render();
  }

  render() {
    const items = this.cart.getItems();

    if (items.length === 0) {
      this.listElement.innerHTML =
        '<li class="cart-empty">Your cart is empty. <a href="/supplies/index.html">Browse supplies</a></li>';
    } else {
      renderListWithTemplate(cartItemTemplate, this.listElement, items);
    }

    this.renderCartTotal(items);
    updateCartCount();
  }

  // Show the cart total, but only when the cart has items
  renderCartTotal(items) {
    const footer = document.querySelector(".cart-footer");
    footer.classList.toggle("hide", items.length === 0);
    document.querySelector(".cart-total__amount").textContent = this.cart
      .getTotal()
      .toFixed(2);
  }
}
