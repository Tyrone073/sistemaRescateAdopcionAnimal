import { Component, inject, OnInit, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  Categoria,
  CATEGORIA_OPCIONES,
  Estado,
  ESTADO_OPCIONES,
  obtenerClaseUrgencia,
  Rescate,
  Urgencia,
  URGENCIA_OPCIONES,
} from '../../models/rescate.model';
import { Prestamo } from '../../services/prestamo';

function noSoloEspacios(control: AbstractControl): ValidationErrors | null {
  const valor = control.value as string | null;
  if (typeof valor !== 'string' || valor.length === 0) {
    return null;
  }
  return valor.trim().length === 0 ? { soloEspacios: true } : null;
}

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-prestamo-form',
  styleUrl: './prestamo-form.css',
  templateUrl: './prestamo-form.html',
})
export class PrestamoForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly rescateService = inject(Prestamo);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly esEdicion = signal(false);
  protected readonly rescateId = signal<number | null>(null);
  protected readonly cargandoRegistro = signal(false);
  protected readonly guardando = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly enviado = signal(false);

  protected readonly categoriaOpciones = CATEGORIA_OPCIONES;
  protected readonly urgenciaOpciones = URGENCIA_OPCIONES;
  protected readonly estadoOpciones = ESTADO_OPCIONES;
  protected readonly obtenerClaseUrgencia = obtenerClaseUrgencia;

  protected readonly formulario = this.fb.nonNullable.group({
    titulo: [
      '',
      [Validators.required, noSoloEspacios, Validators.minLength(3), Validators.maxLength(120)],
    ],
    categoria: ['' as Categoria | '', [Validators.required]],
    urgencia: ['' as Urgencia | '', [Validators.required]],
    estado: ['RESCATADO' as Estado, [Validators.required]],
    descripcion: [
      '',
      [Validators.required, noSoloEspacios, Validators.minLength(10), Validators.maxLength(1000)],
    ],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam === null) {
      return;
    }

    const id = Number(idParam);
    if (!Number.isInteger(id) || id <= 0) {
      this.error.set('El identificador del rescate no es válido.');
      return;
    }

    this.esEdicion.set(true);
    this.rescateId.set(id);
    this.cargarRescate(id);
  }

  private cargarRescate(id: number): void {
    this.cargandoRegistro.set(true);
    this.error.set(null);

    this.rescateService.obtenerPorId(id).subscribe({
      next: (rescate) => {
        this.formulario.patchValue({
          titulo: rescate.titulo,
          categoria: rescate.categoria,
          urgencia: rescate.urgencia,
          estado: rescate.estado,
          descripcion: rescate.descripcion,
        });
        this.cargandoRegistro.set(false);
      },
      error: (err) => {
        if (err?.status === 404) {
          this.error.set(
            `No se encontró ningún rescate con el código #${String(id).padStart(3, '0')}.`
          );
        } else {
          this.error.set('No se pudo cargar la información del rescate desde el servidor.');
        }
        this.cargandoRegistro.set(false);
      },
    });
  }

  protected mostrarError(
    campo: 'titulo' | 'categoria' | 'urgencia' | 'estado' | 'descripcion'
  ): boolean {
    const control = this.formulario.controls[campo];
    return control.invalid && (control.touched || this.enviado());
  }

  protected guardar(): void {
    this.enviado.set(true);
    this.error.set(null);

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const valores = this.formulario.getRawValue();
    const payload: Rescate = {
      titulo: valores.titulo.trim(),
      descripcion: valores.descripcion.trim(),
      categoria: valores.categoria as Categoria,
      urgencia: valores.urgencia as Urgencia,
      estado: valores.estado,
    };

    this.guardando.set(true);

    const id = this.rescateId();
    const peticion$ =
      this.esEdicion() && id !== null
        ? this.rescateService.actualizar(id, payload)
        : this.rescateService.crear(payload);

    peticion$.subscribe({
      next: (rescateGuardado) => {
        this.guardando.set(false);
        const mensaje = this.esEdicion()
          ? `El rescate "${rescateGuardado.titulo}" fue actualizado correctamente.`
          : `El rescate "${rescateGuardado.titulo}" fue registrado correctamente.`;
        this.router.navigate(['/rescates'], { state: { mensaje } });
      },
      error: () => {
        this.guardando.set(false);
        this.error.set(
          this.esEdicion()
            ? 'No se pudieron guardar los cambios. Revisa los datos e intenta nuevamente.'
            : 'No se pudo registrar el rescate. Verifica la conexión con el backend.'
        );
      },
    });
  }

  protected limpiar(): void {
    this.enviado.set(false);
    this.error.set(null);
    this.formulario.reset({
      titulo: '',
      categoria: '',
      urgencia: '',
      estado: 'RESCATADO',
      descripcion: '',
    });
  }
}
