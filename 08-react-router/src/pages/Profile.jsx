const Profile = () => {
  return (
    <div className="page">
      <div className="profile-card">
        <div className="profile-avatar">D</div>
        <h2>Desarrollador React</h2>
        <p className="profile-email">dev@react.com</p>
        <p className="profile-bio">
          Desarrollador full-stack apasionado por el ecosistema React.
          Esta es una página de perfil de demostración.
        </p>
        <div className="profile-stats">
          <div className="profile-stat">
            <strong>42</strong> Proyectos
          </div>
          <div className="profile-stat">
            <strong>12</strong> Clientes
          </div>
          <div className="profile-stat">
            <strong>5</strong> Años
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
