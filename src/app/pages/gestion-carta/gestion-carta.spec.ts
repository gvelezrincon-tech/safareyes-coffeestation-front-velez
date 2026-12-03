import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GestionCarta } from './gestion-carta';

describe('GestionCarta', () => {
  let component: GestionCarta;
  let fixture: ComponentFixture<GestionCarta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionCarta],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionCarta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
