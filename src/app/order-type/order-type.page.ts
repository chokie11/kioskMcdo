import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-type',
  templateUrl: './order-type.page.html',
  styleUrls: ['./order-type.page.scss'],
  standalone: false
})
export class OrderTypePage implements OnInit {
  
  constructor(private router: Router) {}

  selectType(type: string){
    console.log(type);

    // save order type
    localStorage.setItem('orderType', type);

    // go to menu page
    this.router.navigate(['/menu']);
  }

  ngOnInit() {
  }

}
