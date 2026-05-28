const roles = ['admin', 'editor', 'viewer'];
const statuses = ['active', 'inactive'];
const firstNames = ['Luis','Ana','Carlos','Maria','Pedro','Sofia','Juan','Elena','Diego','Laura','Pablo','Claudia','Andres','Valeria','Jorge','Camila','Fernando','Daniela','Ricardo','Gabriela'];
const lastNames = ['Garcia','Rodriguez','Martinez','Lopez','Gonzalez','Perez','Sanchez','Ramirez','Torres','Flores','Rivera','Gomez','Diaz','Morales','Cruz','Reyes','Ortiz','Moreno','Alvarez','Castillo'];

function generateUsers(count) {
  const users = [];
  const usedEmails = new Set();
  for (let i = 1; i <= count; i++) {
    const first = firstNames[Math.floor(Math.random() * firstNames.length)];
    const last = lastNames[Math.floor(Math.random() * lastNames.length)];
    let email = `${first.toLowerCase()}.${last.toLowerCase()}${i}@example.com`;
    while (usedEmails.has(email)) {
      email = `${first.toLowerCase()}.${last.toLowerCase()}${i}_${Math.random().toString(36).slice(2, 5)}@example.com`;
    }
    usedEmails.add(email);
    users.push({
      id: i,
      name: `${first} ${last}`,
      email,
      role: roles[Math.floor(Math.random() * roles.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      createdAt: new Date(2024, 0, 1 + Math.floor(Math.random() * 500)).toISOString().split('T')[0],
    });
  }
  return users;
}

const allUsers = generateUsers(55);

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function fetchUsers({ page = 1, pageSize = 10, search = '', sortField = 'id', sortDirection = 'asc', role, status }) {
  await delay(300 + Math.random() * 200);
  let filtered = [...allUsers];
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  }
  if (role) filtered = filtered.filter(u => u.role === role);
  if (status) filtered = filtered.filter(u => u.status === status);

  filtered.sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];
    if (typeof valA === 'string') {
      return sortDirection === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    return sortDirection === 'asc' ? valA - valB : valB - valA;
  });

  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = filtered.slice(start, start + pageSize);

  return { data, total, totalPages, page, pageSize };
}

export async function fetchUserById(id) {
  await delay(200);
  return allUsers.find(u => u.id === id) || null;
}
