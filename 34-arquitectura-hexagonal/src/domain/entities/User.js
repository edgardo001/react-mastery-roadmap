export class User {
  constructor({ id, name, email }) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  isValid() {
    return this.email && this.email.includes('@') && this.name && this.name.length > 0;
  }
}
