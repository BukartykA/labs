import { User } from "./User.js";

export class Customer extends User {
  constructor(name) {
    super(name);
    this.orders = [];
  }

  addOrder(order) {
    this.orders.push(order);
    console.log(`Для покупця ${this.name} додано нове замовлення на суму ${order.getTotalPrice()} грн.`);
  }

  viewOrders() {
    console.log(`=== Замовлення покупця: ${this.name} ===`);
    if (this.orders.length === 0) {
      console.log("Список замовлень порожній.");
      return;
    }
    this.orders.forEach((order, index) => {
      console.log(`Замовлення #${index + 1}: ${order.getOrderDetails()}`);
    });
  }
}