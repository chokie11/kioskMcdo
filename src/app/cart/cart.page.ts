import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';


@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: false
})
export class CartPage implements OnInit {

  cart:any[] = [];

  constructor(
    private cartService:CartService,
    private router:Router
  ) {}

  ngOnInit() {
    this.loadCart();

  }

  ionViewWillEnter(){
    this.loadCart();
  }

  loadCart(){
    this.cart = this.cartService.getCart();
    console.log(this.cart)
  }

removeItem(index:number){
  this.cartService.removeItem(index);
  this.loadCart();
}

  getTotal(){

    let total=0;

    this.cart.forEach((item:any)=>{
      total += item.total;
    });

    return total;

  }

  backMenu(){
    this.router.navigate(['/menu']);
  }

  checkout(){
    this.router.navigate(['/checkout']);
  }

  increaseQty(index:number){
this.cart[index].quantity++;
this.cart[index].total = this.cart[index].total / (this.cart[index].quantity-1) * this.cart[index].quantity;
}

decreaseQty(index:number){

if(this.cart[index].quantity > 1){

this.cart[index].quantity--;

this.cart[index].total = this.cart[index].total / (this.cart[index].quantity+1) * this.cart[index].quantity;

}

}

}
