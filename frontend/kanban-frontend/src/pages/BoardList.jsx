import { useEffect, useState } from "react";
import api from '../api/axios';
import KanbanBoard from './KanbanBoard';
import AdminLayout from '../layout/AdminLayout';
import Header from '../layout/Header';
import Sidebar from '../layout/Sidebar';

export default function BoardList() {
    const [boards, setBoards] = useState([]);
    const [active, setActive] = useState(null);
    const [name, setName] = useState('');

    const createBoard = async () => {
        if (!name.trim()) return;
        try {
            const res = await api.post('/boards', null, { params: { name } });
            setBoards([...boards, res.data]);
            setName("");
        } catch (err) {
            console.error("Failed to create board", err);
        }
    };

    const deleteBoard = async (id) => {
        try {
            await api.delete(`/boards/${id}`);
            setBoards(boards.filter(b => b.id !== id));
            if (active?.id === id) setActive(null);
        } catch (err) {
            console.error("Failed to delete board", err);
        }
    };

    useEffect(() => {
        api.get('/boards')
            .then(res => setBoards(res.data))
            .catch(err => console.error("Failed to load boards", err));
    }, []);

    return (
        <AdminLayout sidebar={<Sidebar boards={boards} active={active} onSelect={setActive} onDelete={deleteBoard} />} header={<Header title={active ? active.name : "Boards"} />}>
            <div style={{ marginBottom: 20 }}>
                <div style={{ marginBottom: 20 }}>
                    <input
                        type="text"
                        placeholder="New Board Name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        style={{ marginRight: 10 }}
                    />
                    <button className="add-button" onClick={createBoard}>Add Board</button>
                </div>

                {active && <KanbanBoard board={active} />}
            </div>
        </AdminLayout>
        
    );
}