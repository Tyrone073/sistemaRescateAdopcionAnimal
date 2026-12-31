# Rescates Backend — API RESTful

Backend del **Sistema de Control de Rescate y Adopción de Animales**, desarrollado con **Java Spring Boot** y **H2 Database**. Expone una API RESTful CRUD completa bajo una arquitectura modular por capas (`model`, `repository` y `controller`), con validaciones mediante Jakarta Validation y enumeraciones (`enum`) para garantizar la integridad de los datos.

---

## 🛠️ Tecnologías Utilizadas

- **Java:** JDK 26 (configuración del proyecto en Java 25)
- **Spring Boot:** 4.2.1
- **Spring Web** (API RESTful)
- **Spring Data JPA / Hibernate**
- **H2 Database** (Base de datos en memoria)
- **Jakarta Validation** (`@Valid`, `@NotBlank`, `@NotNull`)
- **Maven** (incluye Maven Wrapper: `mvnw` / `mvnw.cmd`)
- **Pruebas de API:** Talend API Tester

---

## 📂 Estructura del Proyecto

```text
rescates-backend/
├── .mvn/                                         ← Configuración interna de Maven Wrapper
├── src/
│   ├── main/
│   │   ├── java/com/utm/rescatesbackend/
│   │   │   ├── controller/
│   │   │   │   └── RescateController.java        ← Endpoints CRUD REST y CORS
│   │   │   ├── model/
│   │   │   │   ├── Categoria.java                ← Enum (PERRO, GATO, SILVESTRE)
│   │   │   │   ├── Estado.java                   ← Enum (RESCATADO, EN_TRATAMIENTO, EN_ADOPCION, ADOPTADO)
│   │   │   │   ├── Rescate.java                  ← Entidad JPA (tabla "rescates")
│   │   │   │   └── Urgencia.java                 ← Enum (ALTA, MEDIA, BAJA)
│   │   │   ├── repository/
│   │   │   │   └── RescateRepository.java        ← Interfaz JpaRepository (acceso a datos)
│   │   │   └── RescatesBackendApplication.java   ← Clase principal de arranque
│   │   └── resources/
│   │       ├── static/                           ← Recursos estáticos
│   │       ├── templates/                        ← Plantillas de vista (si aplica)
│   │       └── application.properties            ← Puerto del servidor y conexión H2
│   └── test/                                     ← Pruebas unitarias
├── .gitattributes
├── .gitignore
├── mvnw / mvnw.cmd                               ← Ejecutor Maven incluido
├── pom.xml                                       ← Dependencias y versión de Java
└── README.md                                     ← Documentación del backend
```

---

## ⚙️ Configuración de Base de Datos y Consola H2

El archivo `src/main/resources/application.properties` configura el servidor en el puerto **`${PORT:8080}`** y la base de datos en memoria **H2**.

- **URL de la consola web:** `http://localhost:8080/h2-console`
- **JDBC URL:** `jdbc:h2:mem:rescatesdb`
- **Driver Class:** `org.h2.Driver`
- **User Name:** `tyrone`
- **Password:** *(vacía)*
- **DDL Auto:** `update` (`spring.jpa.hibernate.ddl-auto=update`)
- **Mostrar SQL:** `true` (`spring.jpa.show-sql=true`)

> **Nota:** Al ser una base de datos en memoria, los datos se reinician cada vez que se detiene o reinicia la aplicación.

---

## 🚀 Cómo Ejecutar el Proyecto

### Desde IntelliJ IDEA Ultimate
1. Abre la clase principal `src/main/java/com/utm/rescatesbackend/RescatesBackendApplication.java`.
2. Haz clic en **Run** (`Shift + F10`).
3. El servidor iniciará en **`http://localhost:8080`**.

### Desde la terminal (Maven Wrapper)
```bash
cd rescates-backend
./mvnw spring-boot:run
```
*(En Windows PowerShell o CMD usa `mvnw.cmd spring-boot:run`)*.

---

## 🌐 Endpoints de la API (`/api/rescates`)

El controlador tiene **CORS habilitado** (`@CrossOrigin(origins = "*")`).

| Método | Ruta | Descripción | Código de respuesta |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/rescates` | Lista todos los rescates registrados | `200 OK` |
| `GET` | `/api/rescates/{id}` | Obtiene un rescate específico por su ID | `200 OK` / `404 Not Found` |
| `POST` | `/api/rescates` | Crea un nuevo rescate (validado con `@Valid`) | `201 Created` / `400 Bad Request` |
| `PUT` | `/api/rescates/{id}` | Actualiza los datos o estado de un rescate existente | `200 OK` / `404 Not Found` |
| `DELETE` | `/api/rescates/{id}` | Elimina un rescate por su ID | `204 No Content` / `404 Not Found` |

### Valores válidos (`enum`)
- **`categoria`:** `PERRO`, `GATO`, `SILVESTRE`
- **`urgencia`:** `ALTA`, `MEDIA`, `BAJA`
- **`estado`:** `RESCATADO`, `EN_TRATAMIENTO`, `EN_ADOPCION`, `ADOPTADO`

### Ejemplo de cuerpo JSON (`POST` / `PUT`)
```json
{
  "titulo": "Caso Firulais",
  "descripcion": "Perro encontrado herido cerca del parque central.",
  "categoria": "PERRO",
  "urgencia": "ALTA",
  "estado": "RESCATADO"
}
```

---

## 👤 Autor
**Tyrone Gabriel Pilay Menéndez**  
Tecnologías de la Información en Línea — Universidad Técnica de Manabí (UTM)  
Repositorio: [sistemaRescateAdopcionAnimal](https://github.com/Tyrone073/sistemaRescateAdopcionAnimal)