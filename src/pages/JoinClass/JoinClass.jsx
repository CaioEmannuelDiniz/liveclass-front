import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './JoinClass.css';

export function JoinClass() {
    const navigate = useNavigate();
    const [roomCode, setRoomCode] = useState('');
    const [userName, setUserName] = useState('');

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('student'));
        if (user) setUserName(user.name);
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const handleJoin = async (e) => {
        e.preventDefault();
        try {
            // Exemplo de chamada: api.post('/rooms/join', { code: roomCode });
            console.log("Entrando na sala:", roomCode);
        } catch (err) {
            alert("Erro ao entrar na sala.");
        }
    };

    return (
        <div className="join-container">
            <div className="join-card">
                <header className="join-header">
                    <div className="brand">
                        <h1>LiveClass</h1>
                        <p>Bem-vindo, {userName || 'usuário'}!</p>
                    </div>
                    <button className="logout-icon-btn" onClick={handleLogout} title="Sair">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                    </button>
                </header>

                <div className="join-content">
                    <div className="room-icon-bg">
                        {/* Ícone da porta */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>
                    </div>

                    <h2>Entrar em uma Sala</h2>
                    <p>Digite o código fornecido pelo professor</p>

                    <form onSubmit={handleJoin}>
                        <div className="input-group">
                            <label>Código da Sala</label>
                            <input 
                                type="text" 
                                placeholder="ABCD12" 
                                value={roomCode}
                                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-enter">Entrar na Sala</button>
                    </form>
                </div>
            </div>
        </div>
    );
}