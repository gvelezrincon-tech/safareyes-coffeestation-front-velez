import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableroBarra } from './tablero-barra';

describe('TableroBarra', () => {
  let component: TableroBarra;
  let fixture: ComponentFixture<TableroBarra>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableroBarra],
    }).compileComponents();

    fixture = TestBed.createComponent(TableroBarra);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
