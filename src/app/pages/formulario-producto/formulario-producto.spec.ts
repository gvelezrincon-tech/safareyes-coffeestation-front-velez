import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FormularioProducto } from './formulario-producto';

describe('FormularioProducto', () => {
  let component: FormularioProducto;
  let fixture: ComponentFixture<FormularioProducto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioProducto],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioProducto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
