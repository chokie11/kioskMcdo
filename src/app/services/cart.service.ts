import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cart:any[] = [];

  addToCart(item:any){
    this.cart.push(item);
  }

  getCart(){
    return this.cart;
  }

  removeItem(index:number){
    this.cart.splice(index,1);
  }

  getCount(){
    return this.cart.length;
  }

  clearCart(){
this.cart = [];
}
}