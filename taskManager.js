// Gestor de Tareas en JavaScript
// Un simple sistema para gestionar tareas con prioridades.

// Constantes para prioridades
const MIN_PRIORITY = 1;
const MAX_PRIORITY = 5;

// Array para almacenar todas las tareas
let tareas = [];

/**
 * Valida si una prioridad es válida (entre 1 y 5).
 * @param {number} priority - La prioridad a validar.
 * @returns {boolean} True si es válida, false en caso contrario.
 */
function isValidPriority(priority) {
    return Number.isInteger(priority) && priority >= MIN_PRIORITY && priority <= MAX_PRIORITY;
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

/**
 * Crea una nueva tarea y la añade al array de tareas.
 * @param {string} title - El título de la tarea.
 * @param {number} priority - La prioridad de la tarea (1-5).
 */
function createTask(title, priority) {
    // Validar entrada
    if (!title || typeof title !== 'string' || title.trim() === '') {
        console.error('El título debe ser una cadena no vacía.');
        return;
    }

    if (!isValidPriority(priority)) {
        console.error(`La prioridad debe ser un número entero entre ${MIN_PRIORITY} y ${MAX_PRIORITY}.`);
        return;
    }

    // Crear el objeto tarea
    const task = {
        id: getMaxId() + 1,
        title: title.trim(),
        priority: priority,
        done: false
    };

    // Añadir al array
    tareas.push(task);
    console.log(`Tarea "${task.title}" creada con ID ${task.id}.`);
}

/**
 * Muestra las tareas por consola.
 * @param {number} [priority] - Opcional: prioridad para filtrar (1-5). Si no se proporciona, muestra todas.
 */
function showTasks(priority) {
    let tasksToShow = tareas;

    // Si se proporciona priority, filtrar
    if (priority !== undefined) {
        if (!isValidPriority(priority)) {
            console.error(`La prioridad debe ser un número entero entre ${MIN_PRIORITY} y ${MAX_PRIORITY}.`);
            return;
        }
        tasksToShow = tareas.filter(task => task.priority === priority);
    }

    // Mostrar las tareas
    if (tasksToShow.length === 0) {
        console.log('No hay tareas para mostrar.');
        return;
    }

    console.log('Lista de tareas:');
    for (let i = 0; i < tasksToShow.length; i++) {
        const task = tasksToShow[i];
        const status = task.done ? 'Completada' : 'Pendiente';
        console.log(`${i + 1}. ID: ${task.id} - ${task.title} - Prioridad: ${task.priority} - Estado: ${status}`);
    }
}

// Ejemplos de uso del gestor de tareas
console.log('=== Demostración del Gestor de Tareas ===');

// Crear algunas tareas
createTask("Estudiar JavaScript avanzado", 4);
createTask("Hacer ejercicio diario", 2);
createTask("Comprar víveres para la semana", 3);
createTask("Revisar correos electrónicos", 1);

// Mostrar todas las tareas
console.log("\n--- Todas las tareas ---");
showTasks();

// Mostrar solo tareas de prioridad alta (4-5)
console.log("\n--- Tareas de prioridad 4 ---");
showTasks(4);

// Intentar crear una tarea con prioridad inválida
console.log("\n--- Intentando crear tarea con prioridad inválida ---");
createTask("Tarea inválida", 6);

// Intentar mostrar tareas con prioridad inválida
console.log("\n--- Intentando mostrar tareas con prioridad inválida ---");
showTasks(0);