import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TableroBarra } from './tablero-barra';

describe('TableroBarra', () => {
  let component: TableroBarra;
  let fixture: ComponentFixture<TableroBarra>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableroBarra],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(TableroBarra);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
