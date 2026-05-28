export class AuthService {
  constructor() {
    this._user = null;
  }

  async login(email, password) {
    if (!email || !password) throw new Error('Email y contraseña requeridos');
    this._user = { id: 1, name: 'Admin', email, role: 'admin' };
    return this._user;
  }

  logout() {
    this._user = null;
  }

  isAuthenticated() {
    return this._user !== null;
  }

  getUser() {
    return this._user;
  }
}

export const authService = new AuthService();
