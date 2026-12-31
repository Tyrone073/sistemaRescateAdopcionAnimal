# Sistema de Rescate y Adopción Animal (Full-Stack)

Proyecto web full-stack desarrollado para gestionar casos de rescate y adopción animal. Permite registrar, consultar, actualizar y eliminar (CRUD) reportes de animales rescatados, incluyendo su nivel de urgencia, categoría y estado actual.

## Enlaces de Despliegue en la Nube

* **Frontend (Aplicación Web en GitHub Pages):** <https://tyrone073.github.io/rescatesAdopcionAnimal-frontend/>
* **Backend (API REST en Render):** <https://rescatesadopcionanimal-backend.onrender.com/api/rescates>

> **Nota:** El backend se ejecuta en el plan gratuito de Render, por lo que la primera petición tras un periodo de inactividad puede tardar entre 30 y 50 segundos en responder.

## Arquitectura y Repositorios

El proyecto está organizado en una arquitectura desacoplada con **Backend** y **Frontend** en repositorios y servidores independientes:

| Componente | Tecnología | Repositorio | URL Pública | 
| :--- | :--- | :--- | :--- | 
| **Frontend (SPA)** | Angular + GitHub Pages | [rescatesAdopcionAnimal-frontend](https://github.com/Tyrone073/rescatesAdopcionAnimal-frontend) | [Abrir Aplicación Web](https://tyrone073.github.io/rescatesAdopcionAnimal-frontend/) | 
| **Backend (API REST)** | Spring Boot (Java 25) + Docker + Render | [rescatesAdopcionAnimal-backend](https://github.com/Tyrone073/rescatesAdopcionAnimal-backend) | [Abrir API (/api/rescates)](https://rescatesadopcionanimal-backend.onrender.com/api/rescates) | 

## Estructura del Proyecto General

```text
SistemaRescateAnimal/
├── docs/                  # Archivos base/padres de la página (conservados como registro)
├── Documentacion/         # Informes de tares y documentos de soporte
├── rescates-backend/      # API RESTful en Spring Boot (Java 25) + Dockerfile
├── rescates-frontend/     # Aplicación web SPA en Angular
├── .gitignore             # Reglas de exclusión para Git
└── README.md              # Documentación general del proyecto
```

## Funcionalidades del Sistema

* **Dashboard estadístico:** Visualización rápida de totales por estado y prioridad.

* **Gestión CRUD completa:**

  * **Crear:** Reportar nuevos casos de rescate (`/reportar`).

  * **Leer:** Listar y buscar casos registrados (`/rescates`).

  * **Actualizar:** Modificar detalles o cambiar el estado del caso (`/editar/:id`).

  * **Eliminar:** Dar de baja registros desde la interfaz.

## Autor

* **Tyrone** — [GitHub @Tyrone073](https://github.com/Tyrone073)