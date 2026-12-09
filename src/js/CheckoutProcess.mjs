// CheckoutProcess.mjs - works out the order totals for the checkout page
import Cart from "./Cart.mjs";

const deliveryFee = 10;
const freeDeliveryFrom = 500;

export default class CheckoutProcess {
  constructor() {
    this.cart = new Cart();
    this.items = this.cart.getItems();
  }

  getSubtotal() {
    return this.cart.getTotal();
  }

  // Delivery is free on bigger orders
  getDelivery() {
    return this.getSubtotal() >= freeDeliveryFrom ? 0 : deliveryFee;
  }

  getOrderTotal() {
    return this.getSubtotal() + this.getDelivery();
  }

  // Shows each line of the summary on the page
  displaySummary() {
    document.querySelector("#summary-items").textContent = this.cart.getCount();
    document.querySelector("#summary-subtotal").textContent =
      this.getSubtotal().toFixed(2);
    document.querySelector("#summary-delivery").textContent =
      this.getDelivery() === 0 ? "FREE" : `$${this.getDelivery().toFixed(2)}`;
    document.querySelector("#summary-total").textContent =
      this.getOrderTotal().toFixed(2);
  }

  // Saves the order, empties the cart and returns the saved order
  placeOrder(customer) {
    const order = {
      id: `TSS-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString(),
      customer,
      items: this.items,
      subtotal: this.getSubtotal(),
      delivery: this.getDelivery(),
      total: this.getOrderTotal(),
    };

    const orders = JSON.parse(localStorage.getItem("tss-orders")) ?? [];
    orders.push(order);
    localStorage.setItem("tss-orders", JSON.stringify(orders));
    this.cart.saveItems([]);

    return order;
  }
}
