import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { Router } from '@angular/router';
import { KioskService } from '../services/kiosk.service'; 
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
  private kioskService: KioskService
) {}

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

  if (this.isPlacingOrder) return;

  this.isPlacingOrder = true;

  const order = {
    items: this.cart,
    total: this.getTotal(),
    payment: this.payment,
    type: localStorage.getItem('orderType'),
    queue: this.generateQueue()
  };

  try {

    // ✅ ONLY ONE CALL
    this.kioskService.addOrder(order);

    this.cartService.clearCart();

    this.router.navigate(['/order-status'], {
      state: { queue: order.queue }
    });

  } catch (e) {
    console.error(e);
    this.isPlacingOrder = false;
  }

}

generateQueue(): string {
  const type = localStorage.getItem('orderType') === 'dinein' ? 'D' : 'T';
  const number = Math.floor(100 + Math.random() * 900);
  return `${type}${number}`;
}

  ngOnInit() {
  }

    backMenu(){
    this.router.navigate(['/order-type']);
  }


}
