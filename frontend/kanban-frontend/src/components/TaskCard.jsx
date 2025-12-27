import { Draggable } from "react-beautiful-dnd";
import api from '../api/axios';
import { useTheme } from "../context/ThemeContext";

export default function TaskCard({ task, index, onDeleted }) {

    const {dark} = useTheme();
 
    const deleteTask = async () => {
        if (!window.confirm("Delete task?")) return;
        try {
            await api.delete(`/tasks/${task.id}`);
            onDeleted(task.id);
        } catch (err) {
            console.error("Failed to delete task", err);
        }
    };

    return (
        <Draggable draggableId={task.id.toString()} index={index}>
            {(provided) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={{
                        padding: 12,
                        marginBottom: 8,
                        background: dark ? "#344397ff" : "#fff",
                        borderRadius: 4,
                        boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        ...provided.draggableProps.style
                    }}
                >
                    <span>{task.title}</span>
                    <button className="remove-button" onClick={deleteTask} style={{ color: "red", fontSize: "0.9em" }}>❌</button>
                </div>
            )}
        </Draggable>
    );
}