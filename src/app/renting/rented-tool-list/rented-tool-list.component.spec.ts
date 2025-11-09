import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentedToolListComponent } from './rented-tool-list.component';

describe('RentedToolListComponent', () => {
  let component: RentedToolListComponent;
  let fixture: ComponentFixture<RentedToolListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RentedToolListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RentedToolListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
