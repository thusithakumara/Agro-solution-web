import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentingToolComponent } from './renting-tool.component';

describe('RentingToolComponent', () => {
  let component: RentingToolComponent;
  let fixture: ComponentFixture<RentingToolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RentingToolComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RentingToolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
