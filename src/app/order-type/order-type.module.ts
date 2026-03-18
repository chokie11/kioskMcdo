import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { OrderTypePageRoutingModule } from './order-type-routing.module';

import { OrderTypePage } from './order-type.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OrderTypePageRoutingModule
  ],
  declarations: [OrderTypePage]
})
export class OrderTypePageModule {}
