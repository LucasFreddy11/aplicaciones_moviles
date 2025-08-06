import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountCategoryPage } from './discount-category.page';

describe('DiscountCategoryPage', () => {
  let component: DiscountCategoryPage;
  let fixture: ComponentFixture<DiscountCategoryPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountCategoryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
