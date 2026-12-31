## 🎨 Design System & Librería de Componentes UI (CSS3)

Esta sección documenta la base visual reutilizable (`style.css`) y el muestrario interactivo (`ui-kit/index.html`) desarrollados para el **Sistema de Control de Rescate y Adopción Animal**.

> 📄 **Respaldo documental:** Puedes descargar la versión en documento de esta guía en [`Documentacion/Guia-uso-css/Guia_Design_System.pdf`](Documentacion/Guia-uso-css/Guia_Design_System.pdf).

### 1. Vinculación en archivos HTML
Para aplicar los estilos en cualquier vista del proyecto, se debe enlazar el archivo `style.css` dentro de la etiqueta `<head>`:

* **Desde la raíz del proyecto (`index.html`):**
  ```html
  <link rel="stylesheet" href="style.css">
  ```
* **Desde una subcarpeta (`ui-kit/index.html`):**
  ```html
  <link rel="stylesheet" href="../style.css">
  ```

### 2. Variables Globales (`:root`)
La paleta de colores y los valores estructurales están definidos en `:root` para facilitar el mantenimiento desde un único punto:

| Variable CSS | Valor | Uso en el sistema |
| :--- | :--- | :--- |
| `--color-primario` | `#1b365d` | Encabezados, botones principales, títulos y cabeceras de tabla |
| `--color-primario-hover` | `#122540` | Estado `:hover` de los botones primarios |
| `--color-secundario` | `#2e7d32` | Acciones de adopción y confirmación |
| `--color-secundario-hover` | `#1b5e20` | Estado `:hover` de los botones secundarios |
| `--color-acento` | `#d4a017` | Detalles destacados |
| `--color-exito` | `#28a745` | Borde y muestra de estado completado / urgencia baja |
| `--color-exito-bg` | `#d4edda` | Fondo suave de etiquetas `badge-baja` |
| `--color-exito-texto` | `#155724` | Texto oscuro de etiquetas `badge-baja` |
| `--color-advertencia` | `#ffc107` | Borde y muestra de estado en proceso / urgencia media |
| `--color-advertencia-bg` | `#fff3cd` | Fondo suave de etiquetas `badge-media` |
| `--color-advertencia-texto` | `#856404` | Texto oscuro de etiquetas `badge-media` |
| `--color-peligro` | `#dc3545` | Botones de emergencia, bordes y muestra de urgencia alta |
| `--color-peligro-hover` | `#b02a37` | Estado `:hover` de los botones de peligro |
| `--color-peligro-bg` | `#f8d7da` | Fondo suave de etiquetas `badge-alta` |
| `--color-peligro-texto` | `#721c24` | Texto oscuro de etiquetas `badge-alta` |
| `--color-fondo` | `#f4f6f9` | Fondo general de las páginas (`body`) |
| `--color-superficie` | `#ffffff` | Fondo de secciones, tarjetas, formularios y tablas |
| `--color-texto-negro` | `#212529` | Texto principal sobre fondos claros |
| `--color-texto-blanco` | `#ffffff` | Texto claro sobre encabezados, botones y cabeceras |
| `--color-texto-suave` | `#5a6268` | Texto descriptivo secundario dentro de tarjetas |
| `--color-borde` | `#ced4da` | Borde base de campos de formulario (`input` y `select`) |
| `--fuente-base` | `'Segoe UI', Roboto, Helvetica, Arial, sans-serif` | Familia tipográfica principal del sistema |
| `--radio-borde` | `8px` | Redondeo uniforme en botones, secciones, tarjetas y tablas |
| `--sombra-tarjeta` | `0 4px 12px rgba(0, 0, 0, 0.08)` | Sombra exterior de contenedores, tarjetas y tablas |
| `--transicion` | `all 0.2s ease-in-out` | Animación suave en interacciones (`:hover` y `:focus`) |

### 3. Catálogo de Clases Reutilizables

* **Estructura General:**
   * `.header`: Encabezado institucional superior con fondo primario y texto centrado.
   * `.contenedor`: Contenedor principal centrado con ancho máximo de `1000px`.
   * `.seccion`: Bloque blanco con sombra suave y bordes redondeados para agrupar contenido.
   * `.filas`: Contenedor flexible (`flex-wrap: wrap`) con separación de `16px` entre elementos.

* **Botones (`.btn`):**
  Se combina la clase base `.btn` con una variante de color (incluyen estados `:hover` y `:focus`):
   * `.btn .btn-primario`: Acción principal (ej. *Ver Detalles*, *Guardar*).
   * `.btn .btn-secundario`: Acción positiva (ej. *Iniciar Adopción*).
   * `.btn .btn-peligro`: Acción crítica (ej. *Reportar Emergencia*, *Eliminar*).

* **Alertas y Niveles de Urgencia (`.badge`):**
  Etiquetas redondeadas para clasificar estados de rescate:
   * `.badge .badge-alta`: Urgencia alta / estado crítico (rojo).
   * `.badge .badge-media`: Urgencia media / en atención (amarillo).
   * `.badge .badge-baja`: Urgencia baja / animal adoptado (verde).

* **Formularios:**
   * `.form-grupo`: Espaciado inferior entre cada campo del formulario.
   * `.form-label`: Etiqueta superior en negrita asociada al campo.
   * `.form-control`: Estilo unificado para `<input>` y `<select>` con sombreado azul al enfocar (`:focus`).

* **Tarjetas de Casos (`.card`):**
   * `.card`: Contenedor de `440px` de ancho para fichas de animales o casos de rescate.
   * `.card-header`, `.card-body`, `.card-footer`: Divisiones internas para título/badge, descripción y botones de acción.

* **Tablas de Registros (`.tabla`):**
   * `.tabla`: Tabla de ancho completo con cabecera en color primario, celdas con relleno uniforme y resaltado al pasar el cursor sobre cada fila (`tr:hover`).

### 4. Muestrario Visual (`ui-kit/index.html`)
El archivo [`docs/ui-kit/index.html`](https://tyrone073.github.io/sistemaRescateAdopcionAnimal/ui-kit/index.html) funciona como catálogo visual interactivo donde se comprueba el funcionamiento de todos los componentes anteriores antes de integrarlos en los módulos finales del sistema.