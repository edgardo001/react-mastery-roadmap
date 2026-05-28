import type { User } from '../types/user';

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <div className="card-demo">
      <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
        {user.avatar || '👤'}
      </div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <div style={{ marginTop: '0.5rem' }}>
        <span className={`badge-role ${user.role}`}>{user.role}</span>
      </div>
      <p style={{ fontSize: '0.7rem', marginTop: '0.5rem' }}>{user.createdAt}</p>
    </div>
  );
}
