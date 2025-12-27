import { useState } from "react";
import api from '../api/axios';
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', {username, password});
            alert("Registered!");
            navigate('/login');
        } catch (err) {
            console.error(err);
        }
        
    };

    return (
        <div className="auth-container">
            <form onSubmit={submit} className="auth-card">
                <h2>Register</h2>
                <input type="text" onChange={e => setUsername(e.target.value)} placeholder="Username" />
                <input type="password" onChange={e => setPassword(e.target.value)} placeholder="Password" />
                <button type="submit">Register</button>
                <div className="auth-link">
                    <Link to='/login'>Already have an account</Link>
                </div>
            </form>
        </div>
    )
}