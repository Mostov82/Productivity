import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';

export interface Position {
    x: number;
    y: number;
}

export enum TaskArea {
    CODING = 'Coding',
    HOUSE_WORK = 'House work',
    BILLS_AND_BUREAUCRACY = 'Bills & Bureaucracy',
}

export interface Task {
    _id: string;
    title: string;
    description: string;
    area: TaskArea;
    isPinned: boolean;
    status: string;
    position: Position;
}

export const fetchTasks = async (area?: string): Promise<Task[]> => {
    const url = area ? `${API_URL}?area=${encodeURIComponent(area)}` : API_URL;
    const res = await axios.get(url);
    return res.data;
};

export const createTask = async (task: Partial<Task>): Promise<Task> => {
    const res = await axios.post(API_URL, task);
    return res.data;
};

export const updateTask = async (id: string, updates: Partial<Task>): Promise<Task> => {
    const res = await axios.put(`${API_URL}/${id}`, updates);
    return res.data;
};

export const deleteTask = async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
};
