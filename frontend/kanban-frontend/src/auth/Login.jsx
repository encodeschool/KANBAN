import { useState } from "react";
import api from '../api/axios';
import { useAuth } from "./AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const {login} = useAuth();

    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try  {
            const res = await api.post('/auth/login', {username, password});
            login(res.data.token);
            navigate('/boards');
        } catch (err) {
            console.error('Login failed');
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={submit} className="auth-card">
                <h2>Login</h2>
                <input type="text" value={username} placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
                <input type="password" value={password} placeholder="Password" onChange={e => setPassword(e.target.value)} />
                <button type="submit">Login</button>
                <div className="auth-link">
                    <Link to='/register'>Donot you have an account</Link>
                </div>
            </form>
        </div>
    )
}