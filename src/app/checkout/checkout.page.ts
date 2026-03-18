import { Component, OnInit } from '@angular/core';
import axios from 'axios';
import { CartService } from '../services/cart.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.page.html',
  styleUrls: ['./checkout.page.scss'],
  standalone: false
})
export class CheckoutPage implements OnInit {


  cart: any[] = [];
  payment: any = null;
  ip: any;
  type: any = '';
  constructor(
    private cartService: CartService,
    private router: Router,
  private http: HttpClient
  ) { }

  ionViewWillEnter() {
    this.cart = this.cartService.getCart();
    
    this.ip = localStorage.getItem('ipAddress');
  }

  getTotal() {

    let total = 0;

    this.cart.forEach((item: any) => {
      total += item.total;
    });

    return total;

  }

  isPlacingOrder: boolean = false;

  placeOrder() {
 console.log('PLACE ORDER CLICKED');

  if (this.isPlacingOrder) return;

  this.isPlacingOrder = true;

  // this.type = localStorage.getItem('orderType');

  const data = {
    orders: this.cart,
    total: this.getTotal(),
    payment: this.payment,
    type:  localStorage.getItem('orderType')
  };

  this.http.post<any>(`http://${this.ip}/kiosk/place_order.php`, data)
    .subscribe({
      next: (res) => {
 console.log('PLACE ORDER CLICKED try');
        const queue = res.queue;

        this.cartService.clearCart();

        this.router.navigate(['/order-status'], {
          state: { queue: queue }
        });

      },
      error: (err) => {
        console.error(err);
        this.isPlacingOrder = false;
      }
    });

}
  ngOnInit() {
  }

    backMenu(){
    this.router.navigate(['/order-type']);
  }


}
