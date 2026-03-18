import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrderTypePage } from './order-type.page';

describe('OrderTypePage', () => {
  let component: OrderTypePage;
  let fixture: ComponentFixture<OrderTypePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderTypePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
