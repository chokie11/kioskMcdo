import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import axios from 'axios';
import { CartService } from '../services/cart.service';
import { KioskService } from '../services/kiosk.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false
})
export class MenuPage implements OnInit {

 constructor(
  private router: Router,
  private cartService: CartService,
  private kioskService: KioskService
) {}


  foods: any = [];
  filteredFoods: any = [];

  selectedCategory: number = 1;

  categories: any = [];
  cartCount = 0;
  cartTotal = 0;
isDark = false;
    ip: any;


    ngOnInit() {

  const saved = localStorage.getItem('theme');

  if (saved === 'dark') {
    this.enableDark();
  }

  // ✅ GET FROM SERVICE
  this.categories = [...this.kioskService.categories];
  this.foods = [...this.kioskService.foods];

  // 🔥 Move "New" to first
  const index = this.categories.findIndex(
    (c: any) => c.name.toLowerCase() === 'new'
  );

  if (index > -1) {
    const newMeal = this.categories.splice(index, 1)[0];
    this.categories.unshift(newMeal);
  }

  // ✅ DEFAULT CATEGORY
  if (this.categories.length) {
    this.selectedCategory = this.categories[0].id;
    this.filterFoods();
  }
}

  // ngOnInit() {

  //   this.ip = localStorage.getItem('ipAddress');

  //   const saved = localStorage.getItem('theme');

  //   if (saved === 'dark') {
  //     this.enableDark();
  //   }

  //   axios.get(`http://${this.ip}/kiosk/get_categories.php`)
  //     .then(res => {
  //       this.categories = res.data;

  //       // 🔥 Move "New Meal" to first
  //       const index = this.categories.findIndex(
  //         (c: any) => c.name.toLowerCase() === 'new'
  //       );

  //       if (index > -1) {
  //         const newMeal = this.categories.splice(index, 1)[0];
  //         this.categories.unshift(newMeal);
  //       }

  //       if (this.categories.length) {
  //         this.selectedCategory = this.categories[0].id;
  //         this.filterFoods();
  //       }

  //     });
  //   axios.get(`http://${this.ip}/kiosk/get_menu.php`)
  //     .then(res => {
  //       this.foods = res.data;
  //       this.filterFoods();
  //     });

  // }

  toggleTheme() {

    this.isDark = !this.isDark;

    if (this.isDark) {
      this.enableDark();
    } else {
      this.disableDark();
    }

  }

  enableDark() {
    document.body.classList.add('dark');
    localStorage.setItem('theme', 'dark');
    this.isDark = true;
  }

  disableDark() {
    document.body.classList.remove('dark');
    localStorage.setItem('theme', 'light');
    this.isDark = false;
  }

  filterFoods() {
    this.filteredFoods = this.foods.filter(
      (f: any) => f.category_id == this.selectedCategory
    );
  }

  selectCategory(id: number) {
    this.selectedCategory = id;
    this.filterFoods();
  }

  openFood(food: any) {
    console.log(food);
    this.router.navigate(['/food-detail'], {
      state: { food: food }
    });
  }


  ionViewWillEnter() {

    const cart = this.cartService.getCart();

    this.cartCount = cart.length;

    this.cartTotal = 0;

    cart.forEach((item: any) => {
      this.cartTotal += item.total;
    });

  }

  openCart() {
    this.router.navigate(['/cart']);
  }



}
