import React, { useRef, useState } from 'react';
import Draggable from 'react-draggable';
import type { DraggableData, DraggableEvent } from 'react-draggable';
import { Pin, PinOff, Trash2, Edit2, Check, X } from 'lucide-react';
import type { Task } from '../api/taskApi';
import { TaskArea } from '../api/taskApi';

interface TaskCardProps {
    task: Task;
    onUpdatePosition: (id: string, x: number, y: number) => void;
    onTogglePin: (id: string, isPinned: boolean) => void;
    onDelete: (id: string) => void;
    onUpdateTask: (id: string, updates: Partial<Task>) => void;
}

const getAreaColor = (area: TaskArea) => {
    switch (area) {
        case TaskArea.CODING: return 'rgba(59, 130, 246, 0.15)';
        case TaskArea.HOUSE_WORK: return 'rgba(16, 185, 129, 0.15)';
        case TaskArea.BILLS_AND_BUREAUCRACY: return 'rgba(245, 158, 11, 0.15)';
        default: return 'rgba(255, 255, 255, 0.05)';
    }
};

const getAreaBorder = (area: TaskArea) => {
    switch (area) {
        case TaskArea.CODING: return 'rgba(59, 130, 246, 0.4)';
        case TaskArea.HOUSE_WORK: return 'rgba(16, 185, 129, 0.4)';
        case TaskArea.BILLS_AND_BUREAUCRACY: return 'rgba(245, 158, 11, 0.4)';
        default: return 'rgba(255, 255, 255, 0.1)';
    }
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onUpdatePosition, onTogglePin, onDelete, onUpdateTask }) => {
    const nodeRef = useRef(null);
    const isNewTask = task.title === '' && task.description === '';
    const [isEditing, setIsEditing] = useState(isNewTask);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editDescription, setEditDescription] = useState(task.description);

    const handleStop = (_e: DraggableEvent, data: DraggableData) => {
        // Only update if it actually moved
        if (data.x !== task.position.x || data.y !== task.position.y) {
            onUpdatePosition(task._id, data.x, data.y);
        }
    };

    const handleSave = () => {
        if (editTitle.trim() === '') return;
        onUpdateTask(task._id, { title: editTitle, description: editDescription });
        setIsEditing(false);
    };

    const handleCancel = () => {
        if (isNewTask && task.title === '' && task.description === '') {
            onDelete(task._id);
            return;
        }
        setEditTitle(task.title);
        setEditDescription(task.description);
        setIsEditing(false);
    };

    return (
        <Draggable
            nodeRef={nodeRef}
            defaultPosition={{ x: task.position?.x || 0, y: task.position?.y || 0 }}
            position={{ x: task.position?.x || 0, y: task.position?.y || 0 }}
            onStop={handleStop}
            disabled={task.isPinned || isEditing} // Disable drag if pinned or editing
            bounds="parent"
            cancel=".non-draggable" // Let user click input elements
        >
            <div
                ref={nodeRef}
                className={`task-card glass ${task.isPinned ? 'pinned' : ''}`}
                style={{
                    backgroundColor: getAreaColor(task.area),
                    borderColor: getAreaBorder(task.area)
                }}
            >
                <div className="task-header">
                    {isEditing ? (
                        <input
                            type="text"
                            className="edit-title non-draggable"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            placeholder="Task Title"
                            autoFocus
                        />
                    ) : (
                        <h3 className="task-title">{task.title}</h3>
                    )}
                    <div style={{ display: 'flex', gap: '4px' }}>
                        {isEditing ? (
                            <>
                                <button className="action-btn non-draggable" onClick={handleSave} title="Save">
                                    <Check size={16} />
                                </button>
                                <button className="action-btn non-draggable" onClick={handleCancel} title="Cancel">
                                    <X size={16} />
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    className="action-btn non-draggable"
                                    onClick={() => setIsEditing(true)}
                                    title="Edit Task"
                                >
                                    <Edit2 size={16} />
                                </button>
                                <button
                                    className="action-btn non-draggable"
                                    onClick={() => onTogglePin(task._id, !task.isPinned)}
                                    title={task.isPinned ? "Unpin Task" : "Pin Task"}
                                >
                                    {task.isPinned ? <PinOff size={16} /> : <Pin size={16} />}
                                </button>
                                <button
                                    className="action-btn non-draggable"
                                    onClick={() => onDelete(task._id)}
                                    title="Delete Task"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </>
                        )}
                    </div>
                </div>
                {isEditing ? (
                    <textarea
                        className="edit-desc non-draggable"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        placeholder="Task Description"
                    />
                ) : (
                    <p className="task-desc">{task.description}</p>
                )}
            </div>
        </Draggable>
    );
};

export default TaskCard;
