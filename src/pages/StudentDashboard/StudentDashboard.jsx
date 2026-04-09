import React, { useState, useEffect } from 'react'; // Removido o 'use'
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './StudentDashboard.css';

export function StudentDashboard() {
    const navigate = useNavigate();
    const [userName, setUserName] = useState('');
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1)

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const handleJoinRoom = async (room) => {
        try {
            // 1. Chamada ao backend para registrar a entrada
            // Substitua '/room/join' pela sua rota real
            console.log(room);
            await api.post(`/room/${room._id}/join`,);

            // 2. Se deu certo, navega para a sala específica
            navigate(`/room/${room.code}`);
        } catch (error) {
            console.error("Erro ao entrar na sala:", error);
            alert("Não foi possível entrar na sala. Verifique se o código é válido.");
        }
    };

    // Busca as salas da API
    useEffect(() => {
        async function fetchRooms() {
            try {
                // Verifique se a sua API retorna o array direto ou dentro de um objeto (ex: response.data.rooms)
                const response = await api.get(`/room?page=${currentPage}&limit=10`);
                setRooms(response.data.rooms || []);
                setTotalPages(response.data.totalPages); // Ex: 5
            } catch (error) {
                console.error("Erro ao buscar salas:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchRooms();
    }, [currentPage]);

    // Busca o nome do usuário
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('student'));
        if (storedUser) {
            setUserName(storedUser.name);
        } else {
            setUserName('Estudante');
        }
    }, []);

    // LÓGICA DE BUSCA: Filtra as salas pelo nome ou código
    const filteredRooms = rooms.filter(room =>
        room.name.toLowerCase().includes(search.toLowerCase()) ||
        room.code.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="dash-container">
            <header className="dash-header">
                <div className="header-left">
                    <div className="logo-box">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" x2="3" y1="12" y2="12"></line></svg>
                    </div>
                    <div>
                        <h1 className="brand-name">LiveClass</h1>
                        <p className="sub-logo">Dashboard do Aluno</p>
                    </div>
                </div>
                <div className="header-right">
                    <span>Olá, <strong>{userName}</strong></span>
                    <button onClick={handleLogout} className="logout-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                        Sair
                    </button>
                </div>
            </header>

            <main className="dash-main">
                <section className="welcome-text">
                    <h2>Salas Disponíveis</h2>
                    <p>Selecione uma sala para entrar ou busque pelo nome/código</p>
                </section>

                <div className="search-bar">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <input
                        type="text"
                        placeholder="Buscar por nome ou código da sala..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="rooms-grid">
                    {loading ? (
                        <p>Carregando salas...</p>
                    ) : filteredRooms.length > 0 ? (
                        filteredRooms.map((room) => (
                            <div className="room-card" key={room.id || room._id}>
                                <div className="room-card-header">
                                    <h3>{room.name}</h3>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                                        <line x1="5" y1="12" x2="19" y2="12"></line>
                                        <polyline points="12 5 19 12 12 19"></polyline>
                                    </svg>
                                </div>
                                <p className="room-code"># {room.code}</p>
                                <div className="room-info">
                                    <span>👥 {room.studentsCount || 0} alunos online</span>
                                    <span>👨‍🏫 Professor: {room.teacher.name}</span>
                                    <span>🕒 {room.createdAt ? new Date(room.createdAt).toLocaleDateString() : 'Criada Hoje'}</span>
                                </div>
                                <button className="btn-enter-room" onClick={() => handleJoinRoom(room)}>
                                    Entrar na Sala
                                </button>
                            </div>
                        ))
                    ) : (
                        <p>Nenhuma sala encontrada.</p>
                    )}
                </div>
                <div className="pagination-container">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                        className="btn-pagination"
                    >
                        Anterior
                    </button>

                    <span className="page-indicator">Página {currentPage}</span>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(prev => prev + 1)}
                        className="btn-pagination"
                    >
                        Próxima
                    </button>
                </div>
                <footer className="stats-footer">
                    <div className="stat-item">
                        <div className="stat-icon blue">🏠</div>
                        <div>
                            <p>Total de Salas</p>
                            <strong>{rooms.length}</strong>
                        </div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon green">📡</div>
                        <div>
                            <p>Salas Ativas</p>
                            <strong>{rooms.filter(r => r.isActive).length || 0}</strong>
                        </div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon purple">👥</div>
                        <div>
                            <p>Total de Alunos</p>
                            <strong>0</strong>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}