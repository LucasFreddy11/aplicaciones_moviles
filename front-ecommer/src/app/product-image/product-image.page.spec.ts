import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductImagePage } from './product-image.page';

describe('ProductImagePage', () => {
  let component: ProductImagePage;
  let fixture: ComponentFixture<ProductImagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductImagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
