import { Component, OnInit } from '@angular/core';
import axios from 'axios';
import { KioskService } from '../services/kiosk.service';
@Component({
  selector: 'app-kitchen',
  templateUrl: './kitchen.page.html',
  styleUrls: ['./kitchen.page.scss'],
  standalone: false
})
export class KitchenPage implements OnInit {

  constructor(private kioskService: KioskService) {}


  orders: any[] = [];
  ip: any;

ngOnInit() {
  this.orders = this.kioskService.getOrders();
}

 loadOrders() {
    this.orders = this.kioskService.getOrders();
  }

  accept(id: any) {
    this.kioskService.updateOrderStatus(id, 'preparing');
    this.loadOrders();
  }

  complete(id: any) {
    this.kioskService.updateOrderStatus(id, 'ready');
    this.loadOrders();
  }

  selectedOrder: any = null;
  orderItems: any[] = [];
  showModal: boolean = false;

  viewOrder(order: any) {
    this.selectedOrder = order;
    this.orderItems = order.items; // ✅ no API needed
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }
}
