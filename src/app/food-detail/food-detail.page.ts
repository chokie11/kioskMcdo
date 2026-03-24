import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-food-detail',
  templateUrl: './food-detail.page.html',
  styleUrls: ['./food-detail.page.scss'],
  standalone: false
})
export class FoodDetailPage implements OnInit {


 food:any;

friesSize:any=null;
drinkSize:any=null;
  drink:any=null;

  addons:any[]=[];
 
  quantity:number = 1;

  friesSizes=[
    {name:'Small',img:'assets/foods/fries/small.jpg', price:0},
    {name:'Medium',img:'assets/foods/fries/medium.jpg', price: 50},
    {name:'Large',img:'assets/foods/fries/large.jpg', price: 80}
  ];

  drinks=[
    {name:'Coke',img:'assets/foods/drinks/Coke.jpg'},
    {name:'Sprite',img:'assets/foods/drinks/Sprite.jpg'},
    {name:'Royal',img:'assets/foods/drinks/Royal.jpg'}
  ];

  drinkSizes=[
    {name:'Small', price: 0},
    {name:'Medium', price: 30},
    {name:'Large', price: 50}
  ];

  addonsList=[
    {name:'Extra Rice',price:40},
    {name:'BacoExtra Sweet N Sour Saucen',price:17},
    {name:'Extra Crispy Chicken Fillet Ala King Sauce',price:11},
    {name:'Thousand Island Sauce',price:18},
    {name:'Extra Mayonnaise',price:17},
    {name:'Extra BBQ Sauce',price:17},
    {name:'Tartar Sauce',price:17},
    {name:'Extra Cheese',price:17}
  ];

  constructor(private router:Router,
  private cartService:CartService){

    const nav=this.router.getCurrentNavigation();
    this.food = nav?.extras.state?.['food'];

  }

selectFries(size:any){
  this.friesSize = size;   // ✅ store object
}
 selectDrink(d:any){
  this.drink = d;
  this.drinkSize = null;
}

selectDrinkSize(size:any){
  this.drinkSize = size;   // ✅ store object
}

  toggleAddon(addon:any){

    const index=this.addons.indexOf(addon);

    if(index>-1){
      this.addons.splice(index,1);
    }else{
      this.addons.push(addon);
    }

  }

getTotal(){

let total = Number(this.food?.price) || 0;

if(this.friesSize){
  total += Number(this.friesSize.price);
}

if(this.drinkSize){
  total += Number(this.drinkSize.price);
}

this.addons.forEach((a:any)=>{
  total += Number(a.price);
});

return total;

}

isValidSelection(){

// if may fries pero walang pinili
if(this.food?.has_fries == 1 && !this.friesSize){
  return false;
}

// if may drink pero walang drink or size
if(this.food?.has_drink == 1){
  if(!this.drink || !this.drinkSize){
    return false;
  }
}

return true;

}

addToCart(){

const order = {
  food: {...this.food},

  fries_size: this.friesSize ? this.friesSize.name : null,

  drink_name: this.drink ? this.drink.name : null,
  drink_size: this.drinkSize ? this.drinkSize.name : null,

  addons: this.addons.map(a => ({
    addon_name: a.name,
    price: a.price
  })),

  quantity: this.quantity,
  total: this.getTotal() * this.quantity
};

this.cartService.addToCart(order);

this.router.navigate(['/menu']);

}

increaseQty(){
  this.quantity++;
}

decreaseQty(){
  if(this.quantity > 1){
    this.quantity--;
  }
}

goBack(){
  window.history.back(); // or this.router.navigate(['/menu']);
}

  ngOnInit() {
  }

}
