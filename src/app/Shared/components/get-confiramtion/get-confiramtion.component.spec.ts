import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetConfiramtionComponent } from './get-confiramtion.component';

describe('GetConfiramtionComponent', () => {
  let component: GetConfiramtionComponent;
  let fixture: ComponentFixture<GetConfiramtionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetConfiramtionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetConfiramtionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
