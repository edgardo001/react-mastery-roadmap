const UserCard = ({ name, email, avatar }) => {
  const initials = name
    ? name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '??';

  return (
    <div className="user-card">
      <div className="user-avatar">
        {avatar ? (
          <img src={avatar} alt={name} className="user-avatar-img" />
        ) : (
          <span className="user-avatar-fallback">{initials}</span>
        )}
      </div>
      <div className="user-info">
        <h3 className="user-name">{name}</h3>
        <p className="user-email">{email}</p>
      </div>
    </div>
  );
};

export default UserCard;
