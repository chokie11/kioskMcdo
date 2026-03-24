import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { KioskService } from '../services/kiosk.service';

@Component({
  selector: 'app-order-status',
  templateUrl: './order-status.page.html',
  styleUrls: ['./order-status.page.scss'],
  standalone: false
})
export class OrderStatusPage implements OnInit {

queue:any;
status:any = "pending";
constructor(private router:Router,
    private kioskService: KioskService){}

interval:any;
  ip: any;

   ngOnInit() {

    const nav = this.router.getCurrentNavigation();
    this.queue = nav?.extras.state?.['queue'];

    if (!this.queue) {
      this.router.navigate(['/order-type']);
      return;
    }

    this.checkStatus();
  }

  // ✅ GET STATUS FROM SERVICE
  checkStatus() {
    const order = this.kioskService.getOrderByQueue(this.queue);

    if (order) {
      this.status = order.status;
    }
  }

  // 🔁 Re-check every time page becomes active
  ionViewWillEnter() {
    this.checkStatus();
  }

  backToMenu() {
    this.queue = null;
    this.status = null;

    this.router.navigate(['/order-type'], {
      replaceUrl: true
    });
  }
}
