import { Droppable } from "react-beautiful-dnd";
import TaskCard from './TaskCard';
import api from '../api/axios';
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

export default function Column({ column, onDeleted, onUpdated, onTaskDeleted, onTaskUpdated }) {
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(column.title);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const {dark} = useTheme();

    const deleteColumn = async () => {
        if (!window.confirm("Delete column?")) return;
        try {
            await api.delete(`/columns/${column.id}`);
            onDeleted(column.id);
        } catch (err) {
            console.error("Failed to delete column", err);
        }
    };

    const updateColumn = async () => {
        if (!title.trim()) return;
        try {
            const res = await api.put(`/columns/${column.id}`, null, {
                params: { title, position: column.position }
            });
            setEditing(false);
            onUpdated(res.data);
        } catch (err) {
            console.error("Failed to update column", err);
        }
    };

    const addTask = async () => {
        if (!newTaskTitle.trim()) return;
        try {
            const res = await api.post('/tasks', null, {
                params: {
                    columnId: column.id,
                    title: newTaskTitle,
                    position: column.tasks.length
                }
            });
            if (onTaskUpdated) onTaskUpdated(res.data, column.id);
            setNewTaskTitle('');
        } catch (err) {
            console.error("Failed to add task", err);
        }
    };

    const handleDeleteTask = (taskId) => {
        if (onTaskDeleted) onTaskDeleted(taskId, column.id);
    };

    return (
        <div style={{
            width: 280,
            background: dark ? "#3f51b5" : "#f4f4f4",
            borderRadius: 8,
            padding: 12,
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
        }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                {editing ? (
                    <input
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        onBlur={updateColumn}
                        onKeyDown={e => e.key === 'Enter' && updateColumn()}
                        autoFocus
                        style={{ flex: 1, marginRight: 8 }}
                    />
                ) : (
                    <h3
                        onDoubleClick={() => setEditing(true)}
                        style={{ margin: 0, cursor: "pointer", flex: 1 }}
                    >
                        {column.title}
                    </h3>
                )}
                <button className="remove-button" onClick={deleteColumn} style={{ color: "red" }}>❌</button>
            </div>

            <div style={{ marginBottom: 12 }}>
                <input
                    type="text"
                    placeholder="New task..."
                    value={newTaskTitle}
                    onChange={e => setNewTaskTitle(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addTask()}
                    style={{ width: "70%", marginRight: 8 }}
                />
                <button className="add-button bg-transparent" onClick={addTask}>➕</button>
            </div>

            <Droppable droppableId={column.id.toString()} isDropDisabled={false} isCombineEnabled={false} ignoreContainerClipping={false}>
                {(provided) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        style={{
                            minHeight: 100,
                            background: dark ? "#3f51b5" : "#e0e0e0",
                            borderRadius: 4,
                            padding: 8
                        }}
                    >
                        {column.tasks.map((task, index) => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                index={index}
                                onDeleted={handleDeleteTask}
                            />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    );
}
