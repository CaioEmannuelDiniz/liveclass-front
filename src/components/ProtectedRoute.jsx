import { Navigate } from 'react-router-dom';

export function ProtectedRoute({ children }) {
    const token = localStorage.getItem('token');

    // Se NÃO tiver token, manda o usuário de volta para o Login
    if (!token) {
        return <Navigate to="/" replace />;
    }

    // Se tiver token, deixa carregar o componente filho (o Dashboard)
    return children;
}