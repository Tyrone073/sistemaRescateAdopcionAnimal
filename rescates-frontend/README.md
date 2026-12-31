# Sistema de Rescate y Adopción Animal — Frontend

Aplicación web de página única (SPA) desarrollada con **Angular** para visualizar, registrar, editar y eliminar casos de rescate y adopción animal, conectada a la API REST desplegada en Render. Publicada en **GitHub Pages**.

## Tecnologías utilizadas
- **Angular** (Standalone Components & Routing)
- **TypeScript**
- **HTML5 / CSS3**
- **angular-cli-ghpages** (despliegue en GitHub Pages)

## Despliegue en producción
- **Aplicación en vivo (GitHub Pages):** [https://tyrone073.github.io/rescatesAdopcionAnimal-frontend/](https://tyrone073.github.io/rescatesAdopcionAnimal-frontend/)
- **API Backend consumida (Render):** `https://rescatesadopcionanimal-backend.onrender.com/api/rescates`

## Funcionalidades principales
- **Dashboard:** Resumen en tiempo real con contadores de casos totales, alta urgencia, en tratamiento y en adopción.
- **Listado de rescates:** Visualización y búsqueda de los casos registrados (`/rescates`).
- **Registro de nuevos casos:** Formulario para reportar un rescate con categoría, urgencia y estado (`/reportar`).
- **Edición y eliminación:** Actualización del estado o datos de un caso (`/editar/:id`) y eliminación directa desde la interfaz.

## Ejecución local

1. Clonar el repositorio e instalar dependencias:
   ```bash
   git clone https://github.com/Tyrone073/rescatesAdopcionAnimal-frontend.git
   cd rescatesAdopcionAnimal-frontend
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   ng serve
   ```
   Abrir en el navegador: `http://localhost:4200`

## Despliegue en GitHub Pages
Para compilar y publicar en la rama `gh-pages` respetando la ruta base del repositorio:
```bash
ng deploy --base-href=/rescatesAdopcionAnimal-frontend/
```
*(En **Git Bash sobre Windows**, anteponer `MSYS_NO_PATHCONV=1` para evitar la conversión de rutas locales):*
```bash
MSYS_NO_PATHCONV=1 ng deploy --base-href=/rescatesAdopcionAnimal-frontend/
```

## Repositorios relacionados
- **Backend (Spring Boot + Render):** [rescatesAdopcionAnimal-backend](https://github.com/Tyrone073/rescatesAdopcionAnimal-backend)
- **Repositorio General:** [sistemaRescateAdopcionAnimal](https://github.com/Tyrone073/sistemaRescateAdopcionAnimal)