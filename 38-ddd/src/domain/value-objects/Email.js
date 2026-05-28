export class Email {
  constructor(value) {
    if (!value || !value.includes('@')) throw new Error('Email inválido');
    this.value = value;
  }

  get domain() { return this.value.split('@')[1]; }

  equals(other) { return this.value === other.value; }

  toString() { return this.value; }
}
