import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../environments/environment';
import { routes } from '../../app.routes';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne(environment.apiUrl);
    req.flush([
      {
        id: 1,
        titulo: 'Caso Firulais',
        descripcion: 'Perro herido cerca de la Av. Universitaria',
        categoria: 'PERRO',
        urgencia: 'ALTA',
        estado: 'EN_TRATAMIENTO',
      },
      {
        id: 2,
        titulo: 'Michi Centro',
        descripcion: 'Gato recuperado esperando hogar responsable',
        categoria: 'GATO',
        urgencia: 'BAJA',
        estado: 'EN_ADOPCION',
      },
    ]);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create and calculate dashboard metrics from API', () => {
    expect(component).toBeTruthy();
    const values = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.metrica-valor')
    ).map((el) => el.textContent?.trim());
    expect(values).toEqual(['2', '1', '1', '1']);
  });
});
