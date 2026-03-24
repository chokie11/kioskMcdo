import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class KioskService {
constructor() {
  const saved = localStorage.getItem('orders');
  if (saved) {
    this.orders = JSON.parse(saved);
  }
}

save() {
  localStorage.setItem('orders', JSON.stringify(this.orders));
}

  // ✅ CATEGORIES
  categories = [
    { id: 1, name: 'Burgers', icon: 'fast-food' },
    { id: 2, name: 'Chicken', icon: 'restaurant' },
    { id: 3, name: 'Happy Meal', icon: 'happy' },
    { id: 4, name: 'Rice Bowls', icon: 'cube' },
    { id: 5, name: 'New', icon: 'flash' }
  ];

  // ✅ FOODS
  foods = [
    { id: 1, category_id: 1, name: 'Cheesburger with regular fries', price: 121.00, image_path: 'assets/foods/burger/Cheesburger with regular fries.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 2, category_id: 1, name: 'Double Big Mac Meal', price: 346.00, image_path: 'assets/foods/burger/Double Big Mac Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 3, category_id: 1, name: 'The BCB Meal', price: 277.00, image_path: 'assets/foods/burger/The BCB Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 4, category_id: 2, name: 'Golden Chicken Curry Fillet with Fries Medium Meal', price: 181.00, image_path: 'assets/foods/chicken/Golden Chicken Curry Fillet with Fries Medium Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 5, category_id: 2, name: 'Golden Chicken Curry Fillet with Medium Drink', price: 119.00, image_path: 'assets/foods/chicken/Golden Chicken Curry Fillet with Medium Drink.jpg', has_fries: 0, has_drink: 1, has_addons: 1 },
    { id: 6, category_id: 2, name: 'Sulit-Busog Crispy Chicken Fillet with Extra Rice and Regular Drink', price: 103.00, image_path: 'assets/foods/chicken/Sulit-Busog Crispy Chicken Fillet with Extra Rice and Regular Drink.jpg', has_fries: 0, has_drink: 1, has_addons: 1 },
    { id: 7, category_id: 1, name: 'Burger McDo with Lettuce & Tomatoes Meal', price: 192.00, image_path: 'assets/foods/burger/Burger McDo with Lettuce & Tomatoes Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 8, category_id: 1, name: 'Double Cheeseburger with Lettuce & Tomatoes Meal', price: 285.00, image_path: 'assets/foods/burger/Double Cheeseburger with Lettuce & Tomatoes Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 9, category_id: 1, name: 'Burger McDo Meal', price: 157.00, image_path: 'assets/foods/burger/Burger McDo Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },

    { id: 10, category_id: 2, name: 'Mega Meal – Spicy Chicken McDo w Fries & Burger McDo', price: 232.00, image_path: 'assets/foods/chicken/Mega Meal – Spicy Chicken McDo w Fries & Burger McDo.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 11, category_id: 2, name: 'Spicy Chicken McDo w McSpaghetti Fries Meal', price: 221.00, image_path: 'assets/foods/chicken/Spicy Chicken McDo w McSpaghetti  Fries Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 12, category_id: 2, name: 'Mega Meal – Chicken McDo w Fries & Burger McDo', price: 226.00, image_path: 'assets/foods/chicken/Mega Meal – Chicken McDo w Fries & Burger McDo.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },

    { id: 13, category_id: 3, name: 'Burger McDo Happy Meal', price: 148.00, image_path: 'assets/foods/happy_meal/Burger McDo Happy Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 14, category_id: 3, name: 'McSpaghetti Happy Meal', price: 168.00, image_path: 'assets/foods/happy_meal/McSpaghetti Happy Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 15, category_id: 3, name: '1-pc. Chicken McDo Happy Meal', price: 200.00, image_path: 'assets/foods/happy_meal/1-pc. Chicken McDo Happy Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 16, category_id: 3, name: '4-pc. Chicken McNuggets Happy Meal', price: 184.00, image_path: 'assets/foods/happy_meal/4-pc. Chicken McNuggets Happy Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },

    { id: 17, category_id: 4, name: '1 pc. Mushroom Pepper Steak', price: 103.00, image_path: 'assets/foods/rice_bowl/1 pc. Mushroom Pepper Steak.jpg', has_fries: 0, has_drink: 1, has_addons: 1 },
    { id: 18, category_id: 4, name: '1 pc. Mushroom Pepper Steak & Fries Meal', price: 143.00, image_path: 'assets/foods/rice_bowl/1 pc. Mushroom Pepper Steak & Fries Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 19, category_id: 4, name: '2 pc. Mushroom Pepper Steak & Fries Meal', price: 208.00, image_path: 'assets/foods/rice_bowl/2 pc. Mushroom Pepper Steak & Fries Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },

    { id: 20, category_id: 5, name: 'Twister Fries Sharing', price: 199.00, image_path: 'assets/foods/new/Twister Fries Sharing.jpg', has_fries: 0, has_drink: 0, has_addons: 1 },
    { id: 21, category_id: 5, name: 'Twister Fries Regular', price: 99.00, image_path: 'assets/foods/new/Twister Fries Regular.jpg', has_fries: 0, has_drink: 0, has_addons: 1 },
    { id: 22, category_id: 5, name: 'Cheeseburger with Dunk Meal', price: 225.00, image_path: 'assets/foods/new/Cheeseburger with Dunk Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 23, category_id: 5, name: 'Ebi Burger Meal', price: 265.00, image_path: 'assets/foods/new/Ebi Burger Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 24, category_id: 5, name: 'Ebi Burger with Dunk Meal', price: 320.00, image_path: 'assets/foods/new/Ebi Burger with Dunk Meal.jpg', has_fries: 1, has_drink: 1, has_addons: 1 },
    { id: 25, category_id: 5, name: 'Cheese Dunk', price: 55.00, image_path: 'assets/foods/new/Cheese Dunk.jpg', has_fries: 0, has_drink: 0, has_addons: 1 },
    { id: 26, category_id: 5, name: 'Chili Con Carne Dunk', price: 55.00, image_path: 'assets/foods/new/Chili Con Carne Dunk.jpg', has_fries: 0, has_drink: 0, has_addons: 1 }
  ];


  // ✅ ORDERS (THIS REPLACES DATABASE)
  orders: any[] = [];

 addOrder(order: any) {
  order.id = Date.now();
  order.status = 'pending';
  order.created_at = new Date();

  this.orders.unshift(order);
  this.save(); // ✅ save
}

updateOrderStatus(id: number, status: string) {
  const order = this.orders.find(o => o.id === id);
  if (order) {
    order.status = status;
    this.save(); // ✅ save
  }
}
  // ✅ GET ORDERS
  getOrders() {
    return this.orders;
  }

getOrderByQueue(queue: string) {
  return this.orders.find(o => o.queue === queue);
}

}