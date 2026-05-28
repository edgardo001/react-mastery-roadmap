import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_WS_URL || 'http://localhost:3001');

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typingUser, setTypingUser] = useState('');
  const [connected, setConnected] = useState(socket.connected);
  const [notifications, setNotifications] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onMessage = (msg) => setMessages((prev) => [...prev, msg]);
    const onTyping = (userId) => {
      setTypingUser(userId);
      setTimeout(() => setTypingUser(''), 2000);
    };
    const onUserLeft = (userId) => {
      setNotifications((prev) => [...prev, `Usuario ${userId} se desconectó`]);
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('message', onMessage);
    socket.on('typing', onTyping);
    socket.on('userLeft', onUserLeft);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('message', onMessage);
      socket.off('typing', onTyping);
      socket.off('userLeft', onUserLeft);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (input.trim()) {
      socket.emit('message', input);
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') sendMessage();
    else socket.emit('typing');
  };

  return (
    <div className="chat-container">
      <header className="chat-header">
        <h1>Chat en Tiempo Real</h1>
        <span className={`status ${connected ? 'connected' : 'disconnected'}`}>
          {connected ? '● Conectado' : '○ Desconectado'}
        </span>
      </header>

      <div className="notifications">
        {notifications.map((n, i) => (
          <div key={i} className="notification">{n}</div>
        ))}
      </div>

      <div className="messages">
        {messages.map((msg) => (
          <div key={msg.id} className="message">
            <span className="msg-user">{msg.userId}</span>
            <span className="msg-text">{msg.text}</span>
            <span className="msg-time">{msg.timestamp}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {typingUser && <div className="typing">{typingUser} está escribiendo...</div>}

      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Escribe un mensaje..."
        />
        <button onClick={sendMessage}>Enviar</button>
      </div>
    </div>
  );
}

export default App;
