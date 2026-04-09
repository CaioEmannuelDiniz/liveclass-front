import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Login.css';

export function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userType, setUserType] = useState('teacher'); // Define se loga como prof ou aluno

    useEffect(() => {
        // Limpa o token e os dados do usuário assim que a tela abre
        localStorage.clear();

        console.log("Sessão limpa ao entrar no Login");
    }, []); // Os colchetes vazios garantem que rode apenas uma vez ao abrir a tela

    async function handleLogin(e) {
        e.preventDefault();

        try {
            // Faz a chamada para a rota dinâmica do seu backend
            const response = await api.post(`/${userType}/login`, { email, password });

            // Salva o token e os dados no LocalStorage
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('student', JSON.stringify(response.data.student));

            alert(`Bem-vindo, ${response.data.student.name}!`);

            // Redireciona para o dashboard
            navigate('/dashboardStudent');
        } catch (err) {
            alert(err.response?.data?.message || 'Erro ao realizar login. Verifique os dados.');
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className='icon'>
                    <div className='login-icon'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-log-in w-8 h-8 text-white" data-fg-caxq4="1.26:1.3120:/src/app/components/Login.tsx:40:13:1255:40:e:LogIn::::::BiDX"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" x2="3" y1="12" y2="12"></line></svg>
                    </div>
                </div>
                <h1>LiveClass</h1>
                <p className=''>Entre na sua conta</p>

                <div className="user-type-selector">
                    <button
                        className={userType === 'teacher' ? 'active' : ''}
                        onClick={() => setUserType('teacher')}
                    >
                        Professor
                    </button>
                    <button
                        className={userType === 'student' ? 'active' : ''}
                        onClick={() => setUserType('student')}
                    >
                        Aluno
                    </button>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>E-mail</label>
                        <input
                            type="email"
                            placeholder="exemplo@email.com"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Senha</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-submit">
                        Entrar
                    </button>

                    <div className='form-register'>
                        <p>Não tem uma conta? <button onClick={() => {
                            navigate('/register');
                        }}>Criar conta</button></p>
                    </div>
                </form>
            </div>
        </div>
    );
}