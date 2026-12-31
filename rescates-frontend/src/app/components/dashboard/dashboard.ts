import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  CATEGORIA_LABELS,
  ESTADO_LABELS,
  obtenerClaseEstado,
  obtenerClaseUrgencia,
  Rescate,
  URGENCIA_LABELS,
} from '../../models/rescate.model';
import { Prestamo } from '../../services/prestamo';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private readonly rescateService = inject(Prestamo);

  protected readonly rescates = signal<Rescate[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal<string | null>(null);

  protected readonly totalCasos = computed(() => this.rescates().length);
  protected readonly enTratamiento = computed(
    () => this.rescates().filter((r) => r.estado === 'EN_TRATAMIENTO').length
  );
  protected readonly enAdopcion = computed(
    () => this.rescates().filter((r) => r.estado === 'EN_ADOPCION').length
  );
  protected readonly altaUrgencia = computed(
    () => this.rescates().filter((r) => r.urgencia === 'ALTA').length
  );
  protected readonly casosRecientes = computed(() =>
    [...this.rescates()].sort((a, b) => (b.id ?? 0) - (a.id ?? 0)).slice(0, 3)
  );

  protected readonly categoriaLabels = CATEGORIA_LABELS;
  protected readonly urgenciaLabels = URGENCIA_LABELS;
  protected readonly estadoLabels = ESTADO_LABELS;
  protected readonly obtenerClaseUrgencia = obtenerClaseUrgencia;
  protected readonly obtenerClaseEstado = obtenerClaseEstado;

  ngOnInit(): void {
    this.cargarResumen();
  }

  protected cargarResumen(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.rescateService.listarTodos().subscribe({
      next: (datos) => {
        this.rescates.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(
          'No se pudo conectar con el servidor de rescates. Verifica que el backend esté activo en http://localhost:8080.'
        );
        this.cargando.set(false);
      },
    });
  }
}
