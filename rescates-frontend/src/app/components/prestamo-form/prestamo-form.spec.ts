import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { PrestamoForm } from './prestamo-form';

describe('PrestamoForm', () => {
  let component: PrestamoForm;
  let fixture: ComponentFixture<PrestamoForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrestamoForm],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(PrestamoForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
