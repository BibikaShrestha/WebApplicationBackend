let tasks = [
    {id: 1, title: 'Task 1', description: 'Description for Task 1', priority:'high', completed: false},
    {id: 2, title: 'Task 2', description: 'Description for Task 2', priority:'medium', completed: false},
]

let nextId = 3;

const getAllTasks = () => {
    return tasks;
}

const getTaskById = (id) => {
    const taskId = parseInt(id);
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    if (taskIndex !== -1) {
        return tasks[taskIndex];
    } else {
        return null;
    }
}

const createTask = (newTask) => {
    newTask.id = nextId++;
    tasks.push(newTask);
    return newTask;
}

const updateTask = (id, updatedTask) => {
    const taskId = parseInt(id);
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    if (taskIndex !== -1) {
        tasks[taskIndex] = { ...tasks[taskIndex], ...updatedTask };
        return tasks[taskIndex];
    } else {
        return null;
    }
}

const deleteTask = (id) => {
    const taskId = parseInt(id);
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    if (taskIndex !== -1) {
        const deletedTask = tasks.splice(taskIndex, 1);
        return deletedTask[0];
    } else {
        return null;
    }
}

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};