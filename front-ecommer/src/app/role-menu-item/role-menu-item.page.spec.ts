import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RoleMenuItemPage } from './role-menu-item.page';

describe('RoleMenuItemPage', () => {
  let component: RoleMenuItemPage;
  let fixture: ComponentFixture<RoleMenuItemPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RoleMenuItemPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
