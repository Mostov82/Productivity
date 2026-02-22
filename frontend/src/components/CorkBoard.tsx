import React, { useEffect, useState } from 'react';
import type { Task } from '../api/taskApi';
import { fetchTasks, updateTask, createTask, deleteTask, TaskArea } from '../api/taskApi';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';

const CorkBoard: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [activeArea, setActiveArea] = useState<TaskArea>(TaskArea.CODING);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        loadTasks(activeArea);
    }, [activeArea]);

    const loadTasks = async (area: TaskArea) => {
        setIsLoading(true);
        try {
            const fetched = await fetchTasks(area);
            setTasks(fetched);
        } catch (err) {
            console.error('Failed to load tasks', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdatePosition = async (id: string, x: number, y: number) => {
        // Optimistic UI update
        setTasks(prev => prev.map(t => t._id === id ? { ...t, position: { x, y } } : t));

        try {
            await updateTask(id, { position: { x, y } });
        } catch (err) {
            console.error('Failed to save position', err);
            // Revert optimization if necessary
            loadTasks(activeArea);
        }
    };

    const handleTogglePin = async (id: string, isPinned: boolean) => {
        setTasks(prev => prev.map(t => t._id === id ? { ...t, isPinned } : t));
        try {
            await updateTask(id, { isPinned });
        } catch (err) {
            console.error('Failed to update pin', err);
            loadTasks(activeArea);
        }
    };

    const handleUpdateTask = async (id: string, updates: Partial<Task>) => {
        setTasks(prev => prev.map(t => t._id === id ? { ...t, ...updates } : t));
        try {
            await updateTask(id, updates);
        } catch (err) {
            console.error('Failed to update task details', err);
            loadTasks(activeArea);
        }
    };

    const handleCreateTask = async () => {
        const newTaskParams = {
            title: '',
            description: '',
            area: activeArea,
            position: { x: (Math.random() * 300) + 300, y: (Math.random() * 300) + 100 },
            isPinned: false
        };

        try {
            const created = await createTask(newTaskParams);
            setTasks(prev => [...prev, created]);
        } catch (err) {
            console.error('Failed to create task', err);
        }
    };

    const handleDelete = async (id: string) => {
        // Optimistic UI update
        setTasks(prev => prev.filter(t => t._id !== id));
        try {
            await deleteTask(id);
        } catch (err) {
            console.error('Failed to delete task', err);
            loadTasks(activeArea);
        }
    };

    return (
        <div className="corkboard-container">
            <div className="sidebar glass">
                <h1>Productivity</h1>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {Object.values(TaskArea).map(area => (
                        <button
                            key={area}
                            className={`area-btn ${activeArea === area ? 'active' : ''}`}
                            onClick={() => setActiveArea(area)}
                        >
                            {area}
                        </button>
                    ))}
                </div>
                <button className="add-btn" onClick={handleCreateTask}>
                    <Plus size={20} />
                    <span>New Task</span>
                </button>
            </div>

            {isLoading && tasks.length === 0 ? (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'white' }}>
                    Loading Tasks...
                </div>
            ) : (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    {tasks.map(task => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onUpdatePosition={handleUpdatePosition}
                            onTogglePin={handleTogglePin}
                            onDelete={handleDelete}
                            onUpdateTask={handleUpdateTask}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default CorkBoard;
