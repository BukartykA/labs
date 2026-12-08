export class Order {
  constructor(products = []) {
    this.products = products;
  }

  addProduct(product) {
    this.products.push(product);
  }

  getTotalPrice() {
    return this.products.reduce((sum, product) => sum + product.price, 0);
  }

  getOrderDetails() {
    const productList = this.products.map((p) => p.getInfo()).join(", ");
    return `Товари: [${productList}] | Загальна сума: ${this.getTotalPrice()} грн`;
  }
}