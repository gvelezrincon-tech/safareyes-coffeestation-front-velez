import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { InformesVentas } from './informes-ventas';

describe('InformesVentas', () => {
  let component: InformesVentas;
  let fixture: ComponentFixture<InformesVentas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformesVentas],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(InformesVentas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
