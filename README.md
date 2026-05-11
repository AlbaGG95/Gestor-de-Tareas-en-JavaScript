# Gestor de Tareas en JavaScript

Un sistema simple y eficiente para gestionar tareas personales mediante la línea de comandos, desarrollado en JavaScript puro. Este proyecto permite crear, almacenar y visualizar tareas con diferentes niveles de prioridad, facilitando la organización diaria.

## 🚀 Características

- **Creación de Tareas**: Añade nuevas tareas con título, prioridad y ID único automático.
- **Gestión de Prioridades**: Soporte para prioridades del 1 al 5 (1 siendo la más baja).
- **Visualización Flexible**: Muestra todas las tareas o filtra por prioridad específica.
- **Validación Robusta**: Verifica entradas para asegurar datos consistentes.
- **Interfaz de Consola**: Funciona completamente desde la terminal, sin dependencias externas.

## 📋 Funcionalidades Principales

### `createTask(title, priority)`
- Crea una nueva tarea y la añade al sistema.
- Valida que el título no esté vacío y la prioridad sea un número entero entre 1 y 5.
- Asigna automáticamente un ID único incremental.

### `showTasks([priority])`
- Muestra todas las tareas si no se especifica prioridad.
- Filtra y muestra solo tareas de una prioridad específica cuando se proporciona.
- Presenta información clara: ID, título, prioridad y estado (Pendiente/Completada).

### `getMaxId()`
- Función auxiliar que devuelve el ID más alto actual para generar nuevos IDs.
- Retorna 0 si no existen tareas.

## 🛠️ Instalación y Ejecución

### Prerrequisitos
- Node.js instalado en el sistema (versión 12 o superior recomendada).

### Pasos de Instalación
1. Clona este repositorio:
   ```bash
   git clone https://github.com/AlbaGG95/Gestor-de-Tareas-en-JavaScript.git
   ```

2. Navega al directorio del proyecto:
   ```bash
   cd Gestor-de-Tareas-en-JavaScript
   ```

3. Ejecuta el script:
   ```bash
   node taskManager.js
   ```

## 📖 Uso

El script incluye ejemplos de uso integrados. Al ejecutarlo, verás:
- Creación de tareas de ejemplo
- Visualización de todas las tareas
- Filtrado por prioridad
- Manejo de errores para entradas inválidas

### Ejemplo de Salida
```
=== Demostración del Gestor de Tareas ===
Tarea "Estudiar JavaScript avanzado" creada con ID 1.
Tarea "Hacer ejercicio diario" creada con ID 2.
...

--- Todas las tareas ---
Lista de tareas:
1. ID: 1 - Estudiar JavaScript avanzado - Prioridad: 4 - Estado: Pendiente
...
```

## 🏗️ Estructura del Proyecto

```
Gestor-de-Tareas-en-JavaScript/
├── taskManager.js    # Archivo principal con todas las funciones
└── README.md         # Este archivo
```

## 🧪 Tecnologías Utilizadas

- **JavaScript (ES6+)**: Lenguaje principal
- **Node.js**: Entorno de ejecución
- **Git**: Control de versiones

## 📝 Notas de Desarrollo

- Código escrito siguiendo principios de Clean Code
- Validación exhaustiva de entradas
- Comentarios JSDoc para documentación
- Manejo de errores graceful
- Diseño modular con funciones reutilizables

## 🤝 Contribución

Si deseas contribuir:
1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'feat: añade nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la [Licencia MIT](LICENSE).

---

Desarrollado con ❤️ para demostrar conceptos fundamentales de JavaScript.