import { getJSON } from "./utils.mjs";

const baseURL = "https://dummyjson.com/products/category";

// Only ask DummyJSON for the fields the page actually uses
const fields = "id,title,brand,price,discountPercentage,rating,thumbnail";

// Gets office electronics (laptops, smartphones, tablets) from DummyJSON
export default class SupplyService {
  async getProductsByCategory(category) {
    const data = await getJSON(`${baseURL}/${category}?select=${fields}`);
    return data.products;
  }
}
