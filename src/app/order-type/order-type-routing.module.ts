import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { OrderTypePage } from './order-type.page';

const routes: Routes = [
  {
    path: '',
    component: OrderTypePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrderTypePageRoutingModule {}
