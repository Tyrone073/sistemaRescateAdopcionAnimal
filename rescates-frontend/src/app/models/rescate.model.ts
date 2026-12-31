export type Categoria = 'PERRO' | 'GATO' | 'SILVESTRE';

export type Urgencia = 'ALTA' | 'MEDIA' | 'BAJA';

export type Estado = 'RESCATADO' | 'EN_TRATAMIENTO' | 'EN_ADOPCION' | 'ADOPTADO';

export interface Rescate {
  id?: number;
  titulo: string;
  descripcion: string;
  categoria: Categoria;
  urgencia: Urgencia;
  estado: Estado;
}

export interface OpcionSelect<T extends string> {
  valor: T;
  etiqueta: string;
}

export const CATEGORIA_LABELS: Record<Categoria, string> = {
  PERRO: 'Perro',
  GATO: 'Gato',
  SILVESTRE: 'Fauna Silvestre',
};

export const URGENCIA_LABELS: Record<Urgencia, string> = {
  ALTA: 'Alta',
  MEDIA: 'Media',
  BAJA: 'Baja',
};

export const ESTADO_LABELS: Record<Estado, string> = {
  RESCATADO: 'Rescatado',
  EN_TRATAMIENTO: 'En tratamiento',
  EN_ADOPCION: 'En adopción',
  ADOPTADO: 'Adoptado',
};

export const CATEGORIA_OPCIONES: OpcionSelect<Categoria>[] = [
  { valor: 'PERRO', etiqueta: CATEGORIA_LABELS.PERRO },
  { valor: 'GATO', etiqueta: CATEGORIA_LABELS.GATO },
  { valor: 'SILVESTRE', etiqueta: CATEGORIA_LABELS.SILVESTRE },
];

export const URGENCIA_OPCIONES: OpcionSelect<Urgencia>[] = [
  { valor: 'ALTA', etiqueta: URGENCIA_LABELS.ALTA },
  { valor: 'MEDIA', etiqueta: URGENCIA_LABELS.MEDIA },
  { valor: 'BAJA', etiqueta: URGENCIA_LABELS.BAJA },
];

export const ESTADO_OPCIONES: OpcionSelect<Estado>[] = [
  { valor: 'RESCATADO', etiqueta: ESTADO_LABELS.RESCATADO },
  { valor: 'EN_TRATAMIENTO', etiqueta: ESTADO_LABELS.EN_TRATAMIENTO },
  { valor: 'EN_ADOPCION', etiqueta: ESTADO_LABELS.EN_ADOPCION },
  { valor: 'ADOPTADO', etiqueta: ESTADO_LABELS.ADOPTADO },
];

export function obtenerClaseUrgencia(urgencia: Urgencia): string {
  switch (urgencia) {
    case 'ALTA':
      return 'badge-alta';
    case 'MEDIA':
      return 'badge-media';
    case 'BAJA':
      return 'badge-baja';
  }
}

export function obtenerClaseEstado(estado: Estado): string {
  switch (estado) {
    case 'RESCATADO':
      return 'badge-rescatado';
    case 'EN_TRATAMIENTO':
      return 'badge-media';
    case 'EN_ADOPCION':
      return 'badge-adopcion';
    case 'ADOPTADO':
      return 'badge-baja';
  }
}
