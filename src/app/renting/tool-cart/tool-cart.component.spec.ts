import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToolCartComponent } from './tool-cart.component';

describe('ToolCartComponent', () => {
  let component: ToolCartComponent;
  let fixture: ComponentFixture<ToolCartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ToolCartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToolCartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
