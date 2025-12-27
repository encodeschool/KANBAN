import {useAuth} from '../auth/AuthContext';

export default function AdminOnly ({children}) {
    const {user} = useAuth();

    if (user?.role !== 'ADMIN') {
        return <h2>Access denied</h2>
    }

    return children;
}