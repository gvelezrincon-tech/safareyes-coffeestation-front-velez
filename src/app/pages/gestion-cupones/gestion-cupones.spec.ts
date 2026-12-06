import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { GestionCupones } from './gestion-cupones';

describe('GestionCupones', () => {
  let component: GestionCupones;
  let fixture: ComponentFixture<GestionCupones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionCupones],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionCupones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
