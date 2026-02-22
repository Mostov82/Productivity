import { Request, Response } from 'express';
import Task, { ITask, TaskArea } from '../models/Task';

export const getTasks = async (req: Request, res: Response) => {
    try {
        const { area } = req.query;
        const filter = area ? { area: area as string } : {};
        const tasks = await Task.find(filter);
        res.status(200).json(tasks);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const createTask = async (req: Request, res: Response) => {
    try {
        const { title, description, area, position } = req.body;

        // Quick validation
        if (!Object.values(TaskArea).includes(area)) {
            return res.status(400).json({ message: 'Invalid Task Area' });
        }

        const newTask: ITask = new Task({ title, description, area, position });
        const savedTask = await newTask.save();
        res.status(201).json(savedTask);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const updateTask = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedTask = await Task.findByIdAndUpdate(id, updates, { new: true });
        if (!updatedTask) return res.status(404).json({ message: 'Task not found' });

        res.status(200).json(updatedTask);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteTask = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const deletedTask = await Task.findByIdAndDelete(id);
        if (!deletedTask) return res.status(404).json({ message: 'Task not found' });

        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
