import { useEffect, useState } from "react";
import api from '../api/axios';
import { DragDropContext } from "react-beautiful-dnd";
import Column from '../components/Column';
import { connectSocket } from '../websocket/socket';

export default function KanbanBoard({ board }) {
    const [columns, setColumns] = useState([]);

    useEffect(() => {
        fetchColumns();

        connectSocket(board.id, (event) => {
            console.log("WebSocket event:", event);
            fetchColumns(); // refresh columns on any event
        });
    }, [board.id]);

    const fetchColumns = async () => {
        try {
            const res = await api.get(`/columns/board/${board.id}`);
            setColumns(res.data || []);
        } catch (err) {
            console.error("Failed to fetch columns", err);
        }
    };

    const addColumn = async () => {
        try {
            const res = await api.post('/columns', null, {
                params: {
                    boardId: board.id,
                    title: "New Column",
                    position: columns.length
                }
            });
            setColumns(prev => [...prev, res.data]);
        } catch (err) {
            console.error("Failed to add column", err);
        }
    };

    const removeColumn = (id) => {
        setColumns(prev => prev.filter(c => c.id !== id));
    };

    const updateColumn = (updated) => {
        setColumns(prev => prev.map(c => c.id === updated.id ? updated : c));
    };

    const removeTask = (taskId, columnId) => {
        setColumns(prev => prev.map(col =>
            col.id === columnId
                ? { ...col, tasks: col.tasks.filter(t => t.id !== taskId) }
                : col
        ));
    };

    const updateTask = (updatedTask, columnId) => {
        setColumns(prev => prev.map(col =>
            col.id === columnId
                ? { ...col, tasks: col.tasks.map(t => t.id === updatedTask.id ? updatedTask : t) }
                : col
        ));
    };

    const onDragEnd = async (result) => {
        const { source, destination, draggableId } = result;
        if (!destination) return;

        const taskId = Number(draggableId);
        const fromColId = Number(source.droppableId);
        const toColId = Number(destination.droppableId);
        const fromIndex = source.index;
        const toIndex = destination.index;

        if (fromColId === toColId && fromIndex === toIndex) return;

        // Optimistic frontend update
        setColumns(prev => {
            const newCols = prev.map(c => ({ ...c, tasks: [...c.tasks] }));
            const fromCol = newCols.find(c => c.id === fromColId);
            const toCol = newCols.find(c => c.id === toColId);
            const [task] = fromCol.tasks.splice(fromIndex, 1);
            toCol.tasks.splice(toIndex, 0, task);
            return newCols;
        });

        try {
            await api.put('/tasks/move', null, {
                params: { taskId, columnId: toColId, position: toIndex }
            });
        } catch (err) {
            console.error("Move failed", err);
            fetchColumns(); // rollback
        }
    };

    return (
        <div style={{ marginTop: 30 }}>
            <h3>{board.name}</h3>
            <button onClick={addColumn} style={{ marginBottom: 20 }}>Add Column</button>

            <DragDropContext onDragEnd={onDragEnd}>
                <div style={{ display: "flex", gap: 20, overflowX: "auto", padding: 10 }}>
                    {columns.map(col => (
                        <Column
                            key={col.id}
                            column={col}
                            onDeleted={removeColumn}
                            onUpdated={updateColumn}
                            onTaskDeleted={removeTask}
                            onTaskUpdated={updateTask}
                        />
                    ))}
                </div>
            </DragDropContext>
        </div>
    );
}
