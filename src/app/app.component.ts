import { Component, OnInit } from '@angular/core';
import { register } from 'swiper/element/bundle';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { HttpClient } from '@angular/common/http';
import { NavController } from '@ionic/angular';

register();
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit{
  constructor() {}


  // Ipaddress = '';
  Ipaddress = 'localhost';

  
  ngOnInit() {

    localStorage.setItem('ipAddress', this.Ipaddress);

  }
}


