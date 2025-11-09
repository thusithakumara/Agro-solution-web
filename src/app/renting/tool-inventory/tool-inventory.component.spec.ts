import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToolInventoryComponent } from './tool-inventory.component';

describe('ToolInventoryComponent', () => {
  let component: ToolInventoryComponent;
  let fixture: ComponentFixture<ToolInventoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ToolInventoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToolInventoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
