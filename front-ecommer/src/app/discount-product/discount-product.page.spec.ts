import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountProductPage } from './discount-product.page';

describe('DiscountProductPage', () => {
  let component: DiscountProductPage;
  let fixture: ComponentFixture<DiscountProductPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountProductPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
