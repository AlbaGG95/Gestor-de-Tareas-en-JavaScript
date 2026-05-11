// Gestor de Tareas en JavaScript
// Array para almacenar todas las tareas
let tareas = [];

/**
 * Crea una nueva tarea y la añade al array de tareas.
 * @param {string} title - El título de la tarea.
 * @param {number} priority - La prioridad de la tarea (1-5).
 */
function createTask(title, priority) {
    // Validar que priority esté entre 1 y 5
    if (priority < 1 || priority > 5) {
        console.error('La prioridad debe estar entre 1 y 5.');
        return;
    }

    // Crear el objeto tarea
    const nuevaTarea = {
        title: title,
        priority: priority,
        done: false
    };

    // Añadir al array
    tareas.push(nuevaTarea);
}