import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../environments/environment';
import { Rescate } from '../models/rescate.model';
import { Rescates } from './rescates';

describe('Rescates', () => {
  let service: Rescates;
  let httpMock: HttpTestingController;

  const ejemplo: Rescate = {
    id: 1,
    titulo: 'Caso Firulais',
    descripcion: 'Perro rescatado en la Av. Universitaria',
    categoria: 'PERRO',
    urgencia: 'ALTA',
    estado: 'RESCATADO',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Rescates);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('listarTodos realiza GET a la URL base', () => {
    service.listarTodos().subscribe((datos) => {
      expect(datos).toEqual([ejemplo]);
    });

    const req = httpMock.expectOne(environment.apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush([ejemplo]);
  });

  it('obtenerPorId realiza GET a /:id', () => {
    service.obtenerPorId(1).subscribe((dato) => {
      expect(dato).toEqual(ejemplo);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(ejemplo);
  });

  it('crear realiza POST con el payload del rescate', () => {
    const nuevo: Rescate = {
      titulo: 'Michi Centro',
      descripcion: 'Gato encontrado cerca del parque central',
      categoria: 'GATO',
      urgencia: 'MEDIA',
      estado: 'RESCATADO',
    };

    service.crear(nuevo).subscribe((dato) => {
      expect(dato.id).toBe(2);
    });

    const req = httpMock.expectOne(environment.apiUrl);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(nuevo);
    req.flush({ ...nuevo, id: 2 });
  });

  it('actualizar realiza PUT a /:id', () => {
    const actualizado: Rescate = { ...ejemplo, estado: 'EN_TRATAMIENTO' };

    service.actualizar(1, actualizado).subscribe((dato) => {
      expect(dato.estado).toBe('EN_TRATAMIENTO');
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(actualizado);
    req.flush(actualizado);
  });

  it('eliminar realiza DELETE a /:id', () => {
    service.eliminar(1).subscribe();

    const req = httpMock.expectOne(`${environment.apiUrl}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
