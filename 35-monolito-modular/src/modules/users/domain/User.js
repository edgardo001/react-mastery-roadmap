export class User {
  constructor({ id, name, email, role }) {
    if (!email || !email.includes('@')) throw new Error('Email inválido');
    if (!name || name.trim().length === 0) throw new Error('Nombre requerido');
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role || 'user';
  }

  isAdmin() { return this.role === 'admin'; }
}
