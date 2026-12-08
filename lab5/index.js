import { Product } from "./models/Product.js";
import { Customer } from "./models/Customer.js";
import { Order } from "./models/Order.js";

// Створюємо товари
const laptop = new Product("Ноутбук Lenovo IdeaPad", 28500, "Електроніка");
const mouse = new Product("Бездротова миша Logitech", 1200, "Аксесуари");
const headphones = new Product("Навушники Sony", 4300, "Аудіо");

// Створюємо покупця (наслідується від User)
const customer = new Customer("Олександр Букартик");
console.log(customer.getInfo());

// Формуємо перше замовлення та додаємо покупцю
const order1 = new Order([laptop, mouse]);
customer.addOrder(order1);

// Формуємо друге замовлення через метод addProduct
const order2 = new Order();
order2.addProduct(headphones);
customer.addOrder(order2);

// Переглядаємо всі замовлення покупця
customer.viewOrders();