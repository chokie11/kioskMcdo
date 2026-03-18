import { Component, OnInit } from '@angular/core';
import axios from 'axios';
@Component({
  selector: 'app-kitchen',
  templateUrl: './kitchen.page.html',
  styleUrls: ['./kitchen.page.scss'],
  standalone: false
})
export class KitchenPage implements OnInit {

  constructor() { }

  orders: any[] = [];
  ip: any;
  ngOnInit() {

    
    this.ip = localStorage.getItem('ipAddress');
    this.loadOrders();

    setInterval(() => {
      this.loadOrders();
    }, 3000);
  }

  loadOrders() {
    axios.get(`http://${this.ip}/kiosk/get_orders.php`)
      .then(res => {
        this.orders = res.data;
      });
  }

  accept(id: any) {
    axios.post(`http://${this.ip}/kiosk/update_status.php`, {
      id: id,
      status: 'preparing'
    }).then(() => this.loadOrders());
  }

  complete(id: any) {
    axios.post(`http://${this.ip}/kiosk/update_status.php`, {
      id: id,
      status: 'ready'
    }).then(() => this.loadOrders());
  }

  selectedOrder: any = null;
  orderItems: any[] = [];
  showModal: boolean = false;

  viewOrder(order: any) {

    this.selectedOrder = order;

    axios.get('http://localhost/kiosk/get_order_details.php?order_id=' + order.id)
      .then(res => {
        this.orderItems = res.data;
        this.showModal = true;
      });

  }

  closeModal() {
    this.showModal = false;
  }
}
