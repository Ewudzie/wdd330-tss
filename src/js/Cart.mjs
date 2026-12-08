const storageKey = "tss-cart";

// Stores cart items in localStorage so they survive page reloads
export default class Cart {
  getItems() {
    return JSON.parse(localStorage.getItem(storageKey)) ?? [];
  }

  saveItems(items) {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }

  // Adds a product, or increases its quantity if it's already in the cart
  addItem(product) {
    const items = this.getItems();
    const existing = items.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ ...product, quantity: 1 });
    }
    this.saveItems(items);
  }

  // Removes a product from the cart completely
  removeItem(id) {
    const items = this.getItems().filter((item) => item.id !== id);
    this.saveItems(items);
  }

  // Total number of items, counting quantities
  getCount() {
    return this.getItems().reduce((sum, item) => sum + item.quantity, 0);
  }

  // Total price of everything in the cart
  getTotal() {
    return this.getItems().reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  }
}
