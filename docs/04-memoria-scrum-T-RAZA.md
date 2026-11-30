# Memoria de organización y desarrollo del proyecto T-RAZA
## Sprint 2

**Periodo:** del 12 al 30 de noviembre de 2026  
**Equipo:** Daniel, Ildefonso, Curro y Alexis

---

## 1. Introducción

Este documento recoge la organización, planificación y seguimiento del trabajo realizado durante el desarrollo del proyecto T-RAZA en el Sprint 2.

El proyecto se ha desarrollado en equipo, utilizando la metodología Scrum para organizar las tareas, repartir responsabilidades y realizar un seguimiento del progreso. En esta memoria se describe la organización del equipo, las historias de usuario seleccionadas, las funcionalidades desarrolladas, las herramientas utilizadas y las dificultades encontradas.

## 2. Organización del equipo y reparto de responsabilidades

El equipo de desarrollo del proyecto T-RAZA está formado por cuatro integrantes. Las responsabilidades principales se distribuyeron de la siguiente manera:

| Integrante | Responsabilidades |
|---|---|
| Daniel | Scrum Master. Gestión y seguimiento de las tareas en Trello; desarrollo de los endpoints GET de establecimientos, categorías y productos; configuración de CORS y elaboración de la memoria del Sprint. |
| Ildefonso | Desarrollo de la parte de escritura del backend mediante endpoints POST, PUT y PATCH; elaboración del PDF 2, correspondiente al diseño funcional. |
| Curro | Diseño y preparación de la base de datos; elaboración del PDF 1 y tareas relacionadas con las pruebas de la base de datos. |
| Alexis | Desarrollo del frontend utilizando Angular; elaboración del PDF 3, correspondiente al diseño técnico. |

### 2.1. Organización del trabajo

El equipo utiliza GitHub para gestionar el código fuente y controlar los cambios realizados por cada integrante. Además, utiliza Trello para organizar las tareas, asignar responsables y realizar un seguimiento del trabajo pendiente y completado.

La distribución de responsabilidades permite que cada integrante trabaje en una parte concreta del proyecto y facilita la coordinación e integración de los diferentes componentes.

## 3. Planificación y seguimiento del Sprint 2

### 3.1. Planificación del Sprint

Durante este sprint se seleccionaron las siguientes historias de usuario:

- **HU-01 – Registro e inicio de sesión.**
- **HU-02 – Gestión de establecimientos.**
- **HU-03 – Gestión de categorías y platos.**

Estas historias se organizaron en el tablero de Trello para asignar responsabilidades y realizar un seguimiento de su desarrollo. Las historias seleccionadas representan los objetivos del sprint, aunque su estado de finalización puede ser diferente.

### 3.2. Herramienta de seguimiento

Para gestionar el Sprint se utilizó Trello, mediante el tablero del proyecto T-RAZA. El tablero permite organizar las tareas en diferentes listas según su estado, facilitando la visualización del trabajo pendiente, en proceso y terminado.

Se ha mantenenido organizado el tablero para facilitar el seguimiento de las tareas y comprobar que el trabajo estuviera correctamente asignado.

**Enlace al tablero de Trello:** (https://trello.com/invite/b/6af204b262775d40494d0bf1/ATTI8832b36292dc54455cdc0326bc38bbf952A8DA07/t-raza-gestion-scrum)

### 3.3. Seguimiento del trabajo

Durante el desarrollo del Sprint, Trello sirvió como herramienta para consultar el estado de las tareas y visualizar el progreso del equipo. Las tareas completadas se trasladaron a la lista correspondiente de finalizadas, mientras que las que todavía estaban pendientes permanecieron en sus listas.

## 4. Funcionalidades desarrolladas

Durante el Sprint 2, Daniel trabajó principalmente en las consultas del backend y en la configuración necesaria para permitir la comunicación entre el frontend y el backend.

### 4.1. Consulta de establecimientos

Se implementaron endpoints GET que permiten obtener todos los establecimientos y buscar uno mediante su identificador.

| Método HTTP | Ruta | Funcionalidad |
|---|---|---|
| GET | `/api/establecimientos` | Obtener todos los establecimientos. |
| GET | `/api/establecimientos/{id}` | Buscar un establecimiento por ID. |

### 4.2. Consulta de categorías

Se implementaron endpoints GET que permiten obtener todas las categorías y buscar una mediante su identificador.

| Método HTTP | Ruta | Funcionalidad |
|---|---|---|
| GET | `/api/categorias` | Obtener todas las categorías. |
| GET | `/api/categorias/{id}` | Buscar una categoría por ID. |

### 4.3. Consulta de productos

Se implementaron endpoints GET que permiten obtener todos los productos y buscar uno mediante su identificador.

| Método HTTP | Ruta | Funcionalidad |
|---|---|---|
| GET | `/api/productos` | Obtener todos los productos. |
| GET | `/api/productos/{id}` | Buscar un producto por ID. |

### 4.4. Configuración de CORS

También se añadió una configuración de CORS en el backend mediante una clase llamada `CorsConfig`. Esta configuración permite que el frontend desarrollado con Angular pueda realizar peticiones HTTP al backend desde el origen local `http://localhost:4200`.

Se permitieron los métodos HTTP GET, POST, PUT, PATCH, DELETE y OPTIONS, además de las cabeceras necesarias para las peticiones. De esta forma se prepara el backend para la comunicación entre ambas partes de la aplicación.

### 4.5. Otras funcionalidades del equipo

Además de los endpoints GET desarrollados por Daniel, Ildefonso completó los endpoints de escritura POST, PUT y PATCH del backend. El frontend Angular y la integración final de las funcionalidades corresponden al trabajo de Alexis.

## 5. Pruebas realizadas

Para comprobar el funcionamiento de los endpoints se utilizó Postman. Se realizaron peticiones GET a los diferentes recursos de la API para comprobar que el backend recuperaba los datos almacenados en MySQL.

### 5.1. Pruebas de establecimientos

- `GET http://localhost:8080/api/establecimientos`
- `GET http://localhost:8080/api/establecimientos/1`

### 5.2. Pruebas de categorías

- `GET http://localhost:8080/api/categorias`
- `GET http://localhost:8080/api/categorias/1`

### 5.3. Pruebas de productos

- `GET http://localhost:8080/api/productos`
- `GET http://localhost:8080/api/productos/1`

Las peticiones probadas devolvieron respuestas satisfactorias y permitieron comprobar que los datos se recuperaban correctamente.

### 5.4. Evidencias de las pruebas


1. Respuesta de Postman para el listado de establecimientos: ![Listado de establecimientos](img/CapturaEstablecimientos.png).
2. Respuesta de Postman para el listado de categorías: ![Listado de categorías](img/CapturaCategoria.png).
3. Respuesta de Postman para el listado de productos: ![Listado de productos](img/CapturaProductos.png).
4. Código de la clase `CorsConfig`: ![Código de la clase CorsConfig](img/CapturaCorsConfig.png).
5. Backend iniciado correctamente, sin errores: ![Backend arrancado](img/CapturaIniciado.png).

## 6. Herramientas utilizadas

| Herramienta | Uso |
|---|---|
| GitHub | Control de versiones y gestión del código fuente. |
| Trello | Organización y seguimiento de las tareas mediante Scrum. |
| Visual Studio Code | Edición y desarrollo del código. |
| Spring Boot | Desarrollo del backend y de la API REST. |
| MySQL | Almacenamiento y gestión de los datos. |
| MySQL Workbench | Administración y consulta de la base de datos. |
| Postman | Pruebas de los endpoints de la API. |
| Angular | Desarrollo del frontend. |

## 7. Dificultades encontradas y tareas pendientes

### 7.1. Dificultades encontradas

Durante el desarrollo se encontraron algunas dificultades técnicas que fue necesario resolver para continuar con el trabajo.

Una de ellas estuvo relacionada con la conexión del backend a la base de datos MySQL. El problema se debía a que la variable de entorno que contenía la contraseña de la base de datos no estaba disponible en la terminal. Se solucionó configurando de nuevo dicha variable antes de iniciar Spring Boot.

También se encontraron algunos problemas al realizar las primeras peticiones desde Postman, relacionados con la introducción incorrecta de la dirección de la API y con la actualización del backend después de crear nuevos controladores.

Por último, se añadió una configuración de CORS para preparar la comunicación entre el frontend Angular y el backend Spring Boot.

## 8. Resultados y evidencias por integrante

La siguiente tabla resume el reparto del trabajo y los resultados que se han podido confirmar hasta el momento:

| Integrante | Trabajo del Sprint 2 | Resultado conocido | Evidencia que debe adjuntarse |
|---|---|---|---|
| Daniel | Scrum Master; endpoints GET de establecimientos, categorías y productos; CORS; memoria Scrum. | Endpoints GET desarrollados y probados con Postman; configuración CORS añadida; cambios integrados en `develop`. | Capturas de Postman, `CorsConfig`, backend iniciado, Trello y commits/PR de GitHub. |
| Ildefonso | Endpoints POST, PUT y PATCH; PDF 2 de diseño funcional. | **Trabajo confirmado como terminado.** | Enlace o captura del código/commits y PDF 2 final. |
| Curro | Diseño y preparación de base de datos; PDF 1; pruebas de base de datos. | **Trabajo confirmado como terminado.** | Modelo y scripts de base de datos, pruebas realizadas y PDF 1 final. |
| Alexis | Frontend Angular; integración con la API; PDF 3 de diseño técnico. | **Trabajo confirmado como terminado.** | Capturas de las pantallas, pruebas de integración, commits y PDF 3 final. |

## 9. Retrospectiva del Sprint 2

La retrospectiva permite valorar el trabajo realizado durante el Sprint, identificar los aspectos positivos y detectar posibles mejoras para los siguientes periodos de desarrollo.

### 9.1. Aspectos positivos

- Se han desarrollado y probado diferentes endpoints GET del backend.
- Se ha avanzado en la implementación de las operaciones de escritura del backend.
- Se ha progresado en la construcción de los diferentes componentes del proyecto.
- Se ha utilizado Trello para organizar y consultar el estado de las tareas.
- Se han resuelto problemas técnicos durante el desarrollo.

### 9.2. Aspectos que se pueden mejorar

- Mejorar la coordinación y comunicación entre los integrantes.
- Mantener actualizado el tablero de Trello.
- Documentar los cambios realizados para facilitar el seguimiento del proyecto.
- Reservar tiempo para realizar pruebas conjuntas de frontend, backend y base de datos antes de la entrega.

### 9.3. Acuerdos de mejora

Para los siguientes Sprints se propone mantener una comunicación constante entre los integrantes.

También se considera importante mantener la documentación actualizada durante todo el desarrollo del proyecto y comprobar la integración entre los distintos componentes antes de cerrar cada tarea.


## 10. Enlaces del proyecto

- **Tablero de Trello:** (https://trello.com/invite/b/6af204b262775d40494d0bf1/ATTI8832b36292dc54455cdc0326bc38bbf952A8DA07/t-raza-gestion-scrum)
- **Repositorio de GitHub:** (https://github.com/DanielAltair/ProyectoFinalTRaza.git)

## 11. Conclusiones

El desarrollo del proyecto T-RAZA está permitiendo poner en práctica los conocimientos adquiridos durante el ciclo formativo, tanto en programación como en gestión de proyectos.

La utilización de Scrum, Trello y GitHub facilita la organización del equipo y el seguimiento del trabajo. Durante este Sprint se ha avanzado en el backend, en la preparación de la comunicación con el frontend y en la organización de las distintas partes del proyecto.

En mi caso, he participado en la gestión del equipo como Scrum Master y en el desarrollo de diferentes funcionalidades del backend, además de preparar la configuración CORS y documentar el trabajo realizado.

Este trabajo servirá como base para continuar desarrollando e integrando las diferentes partes de la aplicación en los siguientes Sprints.
