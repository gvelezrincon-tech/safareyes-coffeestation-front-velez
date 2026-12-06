import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { GestionCarta } from './gestion-carta';

describe('GestionCarta', () => {
  let component: GestionCarta;
  let fixture: ComponentFixture<GestionCarta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionCarta],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionCarta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
