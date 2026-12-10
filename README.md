## 🎨 Design System & Librería de Componentes UI (CSS3)

Esta sección documenta la base visual reutilizable (`style.css`) y el muestrario interactivo (`ui-kit/index.html`) desarrollados para el **Sistema de Control de Rescate y Adopción Animal**.

> 📄 **Documentación extendida:** Puedes consultar la guía detallada en formato Word en [`Documentacion/Guia-uso-css/Guia_Design_System.pdf`](Documentacion/Guia-uso-css/Guia_Design_System.pdf).

### 1. Vinculación en archivos HTML
Para aplicar los estilos en cualquier vista del proyecto, enlaza la hoja `style.css` dentro de la etiqueta `<head>`:

* **Desde la raíz del proyecto (`index.html`):**
  ```html
  <link rel="stylesheet" href="style.css">

* **Desde una subcarpeta (ui-kit/index.html)::**
  ```html
  <link rel="stylesheet" href="../style.css">