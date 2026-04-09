import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from '../../services/api';
import './Register.css';

export function Register() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [userType, setUserType] = useState('teacher');

    // NOVO: Estados para o sucesso e para o contador
    const [isSuccess, setIsSuccess] = useState(false);
    const [seconds, setSeconds] = useState(5);


    // Lógica do contador (só roda quando isSuccess for verdadeiro)
    useEffect(() => {
        if (isSuccess) {
            if (seconds === 0) {
                navigate("/"); // Redireciona quando zerar
                return;
            }
            const timer = setInterval(() => {
                setSeconds((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [isSuccess, seconds, navigate]);

    async function handleRegister(e) {
        e.preventDefault();


        if (password !== confirmPassword) {
            return alert("As senhas não coincidem!")
        }

        try {

            await api.post(`${userType}/register`, { name, email, password });

            // Em vez de só alert, ativamos a tela de sucesso
            setIsSuccess(true);

        } catch (err) {
            alert(err.response?.data?.message || 'Erro ao cadastrar.. Verifique os dados.');
        }

    }

    // Se o cadastro foi um sucesso, mostra esta tela em vez do formulário
    if (isSuccess) {
        return (
            <div className="register-container">
                <div className="register-card success-card">
                    <h1>🎉 Conta criada!</h1>
                    <p>Bem-vindo ao LiveClass, <strong>{name}</strong>.</p>
                    <p>Você será redirecionado para o login em <strong>{seconds}</strong> segundos...</p>
                    <button className="btn-submit" onClick={() => navigate('/')}>Ir agora</button>
                </div>
            </div>
        );
    }


    return (
        <div className="register-container">
            <div className="register-card">
                <div className='icon'>
                    <div className='register-icon'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-log-in w-8 h-8 text-white" data-fg-caxq4="1.26:1.3120:/src/app/components/Login.tsx:40:13:1255:40:e:LogIn::::::BiDX"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" x2="3" y1="12" y2="12"></line></svg>
                    </div>
                </div>
                <h1>LiveClass</h1>
                <p className=''>Cadastre sua conta</p>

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

                <form onSubmit={handleRegister}>
                    <div className="form-group">
                        <label>Nome Completo</label>
                        <input
                            type="text"
                            placeholder="Digite seu nome completo"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                        />
                    </div>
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
                    <div className="form-group">
                        <label>Confirmar Senha</label>
                        <input
                            type="password"
                            placeholder="Repita sua senha"
                            value={confirmPassword}
                            onChange={e => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-submit">
                        Cadastrar
                    </button>

                    <div className='form-login'>
                        <p>Já possui uma conta? <button onClick={() => { navigate('/login'); }}>Entrar na conta</button></p>
                    </div>
                </form>
            </div>
        </div>
    );
}