import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import './Room.css';

// Configuração fora do componente para evitar múltiplas instâncias
const socket = io('http://localhost:3000', {
    autoConnect: false 
});

export function Room() {
    const { code } = useParams();
    const navigate = useNavigate();
    const [message, setMessage] = useState('');
    const [chat, setChat] = useState([]);
    const [userName, setUserName] = useState('');
    const [isTeacher, setIsTeacher] = useState(false);
    const chatEndRef = useRef(null);

    const stringToColor = (str) => {
        if (!str) return "#ccc";
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }
        return `hsl(${Math.abs(hash) % 360}, 70%, 45%)`;
    };

    // Unificado em um único useEffect para gerenciar o Socket
    useEffect(() => {
        // 1. Conectar e carregar dados do usuário
        socket.connect();
        const storedUser = JSON.parse(localStorage.getItem('student'));
        if (storedUser && storedUser.name) setUserName(storedUser.name);

        const roomCodeFixed = code?.toUpperCase().trim();

        const connectToRoom = () => {
            if (storedUser && roomCodeFixed) {
                socket.emit('join_with_code', {
                    studentId: storedUser._id || storedUser.id,
                    roomCode: roomCodeFixed
                });
            }
        };

        // Gerenciar conexão
        if (socket.connected) connectToRoom();
        socket.on('connect', connectToRoom);

        // 2. Limpeza prévia de ouvintes (Garante que não haverá duplicatas)
        socket.off("joined_success");
        socket.off("receive_message");
        socket.off("room_closed_by_teacher");

        // 3. Configuração dos ouvintes
        socket.on("joined_success", (data) => {
            setIsTeacher(data.isTeacher);
        });

        socket.on("receive_message", (data) => {
            setChat((prev) => [...prev, data]);
        });

        socket.on("room_closed_by_teacher", () => {
            alert("A aula foi encerrada pelo professor.");
            navigate('/dashboardStudent');
        });

        // 4. Cleanup (Executado ao sair da página ou fechar o componente)
        return () => {
            socket.emit('leave_room', { room: roomCodeFixed });
            socket.off('connect');
            socket.off('joined_success');
            socket.off('receive_message');
            socket.off('room_closed_by_teacher');
            socket.disconnect(); // Importante para matar a conexão ao sair
        };
    }, [code, navigate]);

    // Scroll automático do chat
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chat]);

    const handleLeaveRoom = () => {
        navigate('/dashboardStudent');
    };

    const handleCloseRoom = () => {
        if (window.confirm("Deseja encerrar a aula para todos os alunos?")) {
            const storedUser = JSON.parse(localStorage.getItem('student'));
            socket.emit("close_room", { 
                roomCode: code, 
                userId: storedUser._id || storedUser.id 
            });
        }
    };

    const sendMessage = () => {
        if (message.trim() !== "" && userName) {
            socket.emit("send_message", {
                room: code.toUpperCase().trim(),
                author: userName,
                text: message
            });
            setMessage("");
        }
    };

    return (
        <div className="room-container">
            <header className="room-header">
                <div className="header-info">
                    <h2>Aula: {code?.toUpperCase()}</h2>
                    <span className="badge-code">AO VIVO</span>
                </div>
                <div className="header-actions">
                    <button className="btn-leave" onClick={handleLeaveRoom}>Sair</button>
                    {isTeacher && (
                        <button className="btn-close-room" onClick={handleCloseRoom}>Encerrar Aula</button>
                    )}
                </div>
            </header>

            <div className="room-content">
                <div className="video-section">
                    <div className="video-placeholder">📹 Aula ao vivo</div>
                </div>

                <aside className="chat-section">
                    <div className="chat-messages">
                        {chat.map((msg, index) => {
                            const isMe = msg.author === userName;
                            const isSystem = msg.author === "Sistema";
                            
                            return (
                                <div key={index} className={`message ${isMe ? 'me' : ''} ${isSystem ? 'system' : ''}`}>
                                    {!isSystem && (
                                        <strong style={{ color: isMe ? '#2563eb' : stringToColor(msg.author) }}>
                                            {isMe ? 'Você' : msg.author}
                                        </strong>
                                    )}
                                    <span>{msg.text}</span>
                                    {msg.time && <small>{msg.time}</small>}
                                </div>
                            );
                        })}
                        <div ref={chatEndRef} />
                    </div>
                    <div className="chat-input">
                        <input 
                            type="text" 
                            value={message} 
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && sendMessage()} 
                            placeholder="Chat..." 
                        />
                        <button onClick={sendMessage}>Enviar</button>
                    </div>
                </aside>
            </div>
        </div>
    );
}