const TaskModel = require('../models/TaskModel');

const getAllTasks = async (req, res) => {
    try {
        const tasks = TaskModel.getAllTasks();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving tasks', error });
    }
};

const getTaskById = async (req, res) => {
    try {
        const task = TaskModel.getTaskById(req.params.id);
        if (task) {
            res.status(200).json(task);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving task', error });
    }
};

const createTask = async (req, res) => {
    try {
        const newTask = TaskModel.createTask(req.body);
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: 'Error creating task', error });
    }
};

const updateTask = async (req, res) => {
    try {
        const updatedTask = TaskModel.updateTask(req.params.id, req.body);
        if (updatedTask) {
            res.status(200).json(updatedTask);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error updating task', error });
    }
};

const deleteTask = async (req, res) => {
    try {
        const deletedTask = TaskModel.deleteTask(req.params.id);
        if (deletedTask) {
            res.status(200).json(deletedTask);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error deleting task', error });
    }
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};