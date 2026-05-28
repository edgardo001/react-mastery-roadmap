const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const UsersPage = async () => {
  await delay(1000);

  const users = [
    { id: 1, name: 'Ana García', email: 'ana@mail.com' },
    { id: 2, name: 'Luis Pérez', email: 'luis@mail.com' },
    { id: 3, name: 'María López', email: 'maria@mail.com' },
  ];

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Usuarios (Server Component)</h1>
      <ul className="space-y-2">
        {users.map(user => (
          <li key={user.id} className="bg-white p-3 rounded shadow">
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </section>
  );
};
export default UsersPage;
