import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  Categoria,
  CATEGORIA_LABELS,
  CATEGORIA_OPCIONES,
  Estado,
  ESTADO_LABELS,
  ESTADO_OPCIONES,
  obtenerClaseEstado,
  obtenerClaseUrgencia,
  Rescate,
  Urgencia,
  URGENCIA_LABELS,
  URGENCIA_OPCIONES,
} from '../../models/rescate.model';
import { Prestamo } from '../../services/prestamo';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-prestamo-list',
  styleUrl: './prestamo-list.css',
  templateUrl: './prestamo-list.html',
})
export class PrestamoList implements OnInit {
  private readonly rescateService = inject(Prestamo);
  private readonly route = inject(ActivatedRoute);

  protected readonly rescates = signal<Rescate[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly mensajeExito = signal<string | null>(null);

  protected readonly busqueda = signal('');
  protected readonly filtroCategoria = signal<Categoria | ''>('');
  protected readonly filtroUrgencia = signal<Urgencia | ''>('');
  protected readonly filtroEstado = signal<Estado | ''>('');

  protected readonly rescateAEliminar = signal<Rescate | null>(null);
  protected readonly eliminando = signal(false);
  protected readonly actualizandoEstadoId = signal<number | null>(null);

  protected readonly categoriaLabels = CATEGORIA_LABELS;
  protected readonly urgenciaLabels = URGENCIA_LABELS;
  protected readonly estadoLabels = ESTADO_LABELS;
  protected readonly categoriaOpciones = CATEGORIA_OPCIONES;
  protected readonly urgenciaOpciones = URGENCIA_OPCIONES;
  protected readonly estadoOpciones = ESTADO_OPCIONES;
  protected readonly obtenerClaseUrgencia = obtenerClaseUrgencia;
  protected readonly obtenerClaseEstado = obtenerClaseEstado;

  protected readonly rescatesFiltrados = computed(() => {
    const termino = this.busqueda().trim().toLowerCase();
    const categoria = this.filtroCategoria();
    const urgencia = this.filtroUrgencia();
    const estado = this.filtroEstado();

    return this.rescates().filter((rescate) => {
      const coincideTexto =
        !termino ||
        rescate.titulo.toLowerCase().includes(termino) ||
        rescate.descripcion.toLowerCase().includes(termino);
      const coincideCategoria = !categoria || rescate.categoria === categoria;
      const coincideUrgencia = !urgencia || rescate.urgencia === urgencia;
      const coincideEstado = !estado || rescate.estado === estado;
      return coincideTexto && coincideCategoria && coincideUrgencia && coincideEstado;
    });
  });

  protected readonly hayFiltrosActivos = computed(
    () =>
      !!this.busqueda().trim() ||
      !!this.filtroCategoria() ||
      !!this.filtroUrgencia() ||
      !!this.filtroEstado()
  );

  ngOnInit(): void {
    const estadoInicial = history.state as { mensaje?: string } | null;
    if (estadoInicial?.mensaje) {
      this.mensajeExito.set(estadoInicial.mensaje);
    }

    const queryParams = this.route.snapshot.queryParamMap;
    const estadoParam = queryParams.get('estado') as Estado | null;
    const urgenciaParam = queryParams.get('urgencia') as Urgencia | null;

    if (estadoParam && this.estadoOpciones.some((o) => o.valor === estadoParam)) {
      this.filtroEstado.set(estadoParam);
    }
    if (urgenciaParam && this.urgenciaOpciones.some((o) => o.valor === urgenciaParam)) {
      this.filtroUrgencia.set(urgenciaParam);
    }

    this.cargarRescates();
  }

  protected cargarRescates(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.rescateService.listarTodos().subscribe({
      next: (datos) => {
        this.rescates.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(
          'No se pudieron cargar los rescates desde el servidor. Verifica que el backend esté activo.'
        );
        this.cargando.set(false);
      },
    });
  }

  protected limpiarFiltros(): void {
    this.busqueda.set('');
    this.filtroCategoria.set('');
    this.filtroUrgencia.set('');
    this.filtroEstado.set('');
  }

  protected cambiarEstado(rescate: Rescate, evento: Event): void {
    const select = evento.target as HTMLSelectElement;
    const nuevoEstado = select.value as Estado;
    if (!rescate.id || rescate.estado === nuevoEstado) {
      return;
    }

    this.error.set(null);
    this.mensajeExito.set(null);
    this.actualizandoEstadoId.set(rescate.id);

    const payload: Rescate = {
      titulo: rescate.titulo,
      descripcion: rescate.descripcion,
      categoria: rescate.categoria,
      urgencia: rescate.urgencia,
      estado: nuevoEstado,
    };

    this.rescateService.actualizar(rescate.id, payload).subscribe({
      next: (actualizado) => {
        this.rescates.update((lista) =>
          lista.map((item) => (item.id === actualizado.id ? actualizado : item))
        );
        this.mensajeExito.set(
          `Estado de "${actualizado.titulo}" actualizado a ${this.estadoLabels[actualizado.estado]}.`
        );
        this.actualizandoEstadoId.set(null);
      },
      error: () => {
        select.value = rescate.estado;
        this.error.set(`No se pudo actualizar el estado de "${rescate.titulo}".`);
        this.actualizandoEstadoId.set(null);
      },
    });
  }

  protected solicitarEliminacion(rescate: Rescate): void {
    this.rescateAEliminar.set(rescate);
  }

  protected cancelarEliminacion(): void {
    if (!this.eliminando()) {
      this.rescateAEliminar.set(null);
    }
  }

  protected confirmarEliminacion(): void {
    const objetivo = this.rescateAEliminar();
    if (!objetivo?.id) {
      return;
    }

    this.eliminando.set(true);
    this.error.set(null);
    this.mensajeExito.set(null);

    this.rescateService.eliminar(objetivo.id).subscribe({
      next: () => {
        this.rescates.update((lista) => lista.filter((item) => item.id !== objetivo.id));
        this.mensajeExito.set(`El rescate "${objetivo.titulo}" fue eliminado correctamente.`);
        this.eliminando.set(false);
        this.rescateAEliminar.set(null);
      },
      error: () => {
        this.error.set(`No se pudo eliminar el rescate "${objetivo.titulo}".`);
        this.eliminando.set(false);
        this.rescateAEliminar.set(null);
      },
    });
  }

  protected formatearCodigo(id?: number): string {
    return id !== undefined ? `#${String(id).padStart(3, '0')}` : '—';
  }
}
