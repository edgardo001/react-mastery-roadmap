export default function UserList({ users, currentUserId }) {
  return (
    <div className="user-list">
      <h3>Usuarios Conectados ({users.length})</h3>
      <div className="user-list-items">
        {users.map((user) => (
          <div
            key={user.clientId}
            className={`user-item ${user.isLocal ? 'local-user' : ''}`}
          >
            <div
              className="user-avatar"
              style={{ backgroundColor: user.color }}
            >
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="user-info">
              <span className="user-name">
                {user.name}
                {user.isLocal && ' (tú)'}
              </span>
            </div>
            <div className="user-status">
              <span
                className={`status-dot ${user.isLocal ? 'online' : 'online'}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
