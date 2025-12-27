import {useAuth} from '../auth/AuthContext';
import {useTheme} from '../context/ThemeContext';

export default function Header({title}) {

    const {logout, user} = useAuth();
    const {dark, setDark} = useTheme();

    return (
        <div style={{
            height: 60,
            borderBottom: "1px solid #ddd",
            display: "flex",
            alignItems: "center",
            padding: "0 24px",
            justifyContent: "space-between",
        }}>
            <span style={{fontWeight: 600, fontSize: 18}}>
                {title}
            </span>
            <div style={{display: "flex", gap: 15, alignItems: "center"}}>
                
                <button onClick={() => setDark(!dark)}>
                    {dark ? '🌞' : "🌛"}
                </button>

                <span>
                    👤 {user?.username}
                </span>

                <button style={{background: "#ff4d4f", color: "#fff", border: "none", padding: "8px 14px", borderRadius: 4, cursor: "pointer"}} onClick={logout}>
                    Logout
                </button>
            </div>
        </div>
    );
}