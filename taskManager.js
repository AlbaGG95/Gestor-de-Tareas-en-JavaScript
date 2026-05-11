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
        id: getMaxId() + 1,
        title: title,
        priority: priority,
        done: false
    };

    // Añadir al array
    tareas.push(nuevaTarea);
}

/**
 * Muestra las tareas por consola.
 * @param {number} [priority] - Opcional: prioridad para filtrar (1-5). Si no se proporciona, muestra todas.
 */
function showTasks(priority) {
    let tareasAMostrar = tareas;

    // Si se proporciona priority, filtrar
    if (priority !== undefined) {
        if (priority < 1 || priority > 5) {
            console.error('La prioridad debe estar entre 1 y 5.');
            return;
        }
        tareasAMostrar = tareas.filter(tarea => tarea.priority === priority);
    }

    // Mostrar las tareas
    if (tareasAMostrar.length === 0) {
        console.log('No hay tareas para mostrar.');
        return;
    }

    console.log('Lista de tareas:');
    tareasAMostrar.forEach((tarea, index) => {
        const estado = tarea.done ? 'Completada' : 'Pendiente';
        console.log(`${index + 1}. ID: ${tarea.id} - ${tarea.title} - Prioridad: ${tarea.priority} - Estado: ${estado}`);
    });
}

/**
 * Obtiene el ID más alto existente en el array de tareas.
 * @returns {number} El ID más alto o 0 si no hay tareas.
 */
function getMaxId() {
    if (tareas.length === 0) {
        return 0;
    }
    return Math.max(...tareas.map(tarea => tarea.id));
}

// Ejemplos de uso
createTask("Estudiar JavaScript", 4);
createTask("Hacer ejercicio", 2);
createTask("Comprar víveres", 3);

console.log("Todas las tareas:");
showTasks();

console.log("\nTareas de prioridad 3:");
showTasks(3);