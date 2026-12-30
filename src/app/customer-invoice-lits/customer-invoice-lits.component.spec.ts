import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerInvoiceLitsComponent } from './customer-invoice-lits.component';

describe('CustomerInvoiceLitsComponent', () => {
  let component: CustomerInvoiceLitsComponent;
  let fixture: ComponentFixture<CustomerInvoiceLitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerInvoiceLitsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerInvoiceLitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
