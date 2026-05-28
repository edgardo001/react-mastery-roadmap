export const sumar = (a, b) => a + b;

export default function restar(a, b) {
  return a - b;
}

export const multiplicar = (a, b) => a * b;

export const dividir = (a, b) => (b !== 0 ? a / b : 'Error: división por cero');
