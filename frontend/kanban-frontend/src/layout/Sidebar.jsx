import {useAuth} from '../auth/AuthContext';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Sidebar({boards, active, onSelect, onDelete}) {
    
    const {user} = useAuth();
    const {dark} = useTheme();

    return (
        <div style={{
            width: 260,
            padding: 20,
            borderRight: "1px solid #ccc"
        }}>

            <h2 style={{marginBottom: 20}}>Dashboard</h2>

            {
                user?.role === "ROLE_ADMIN" && (
                    <>
                        <Link to='/admin'>ADMIN</Link>
                        <Link to='/users'>Users</Link>
                    </>
                )
            }

            {boards.map(b => (
                <div key={b.id} onClick={() => onSelect(b)} style={{padding: 12, borderRadius: 6, marginBottom: 6, cursor: "pointer", background: active?.id === b.id ? "#3f51b5" : "transparent", color: (active?.id === b.id || dark) ? "#fff" : "#3f51b5"}}>
                    {b.name}
                    <span onClick={(e) => {e.stopPropagation(); onDelete(b.id)}} style={{float: "right", color: "#ff6b6b"}}>
                        ❌
                    </span>
                </div>
            ))}

        </div>
    )
}