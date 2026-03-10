import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Adminlayouts } from './adminlayouts';

describe('Adminlayouts', () => {
  let component: Adminlayouts;
  let fixture: ComponentFixture<Adminlayouts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Adminlayouts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Adminlayouts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
