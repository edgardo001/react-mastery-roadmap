import restar, { sumar, multiplicar, dividir } from './helper.js';

const outputDiv = document.getElementById('output');

function log(...args) {
  const line = document.createElement('div');
  line.className = 'log-entry';
  line.innerHTML = args.map(arg => {
    if (typeof arg === 'string') return `<span class="string">"${arg}"</span>`;
    if (typeof arg === 'number') return `<span class="number">${arg}</span>`;
    if (typeof arg === 'boolean') return `<span class="value">${arg}</span>`;
    if (arg === null) return `<span class="value">null</span>`;
    if (arg === undefined) return `<span class="value">undefined</span>`;
    return `<span class="object">${JSON.stringify(arg, null, 1)}</span>`;
  }).join(' ');
  outputDiv.appendChild(line);
  console.log(...args);
}

function label(text) {
  const line = document.createElement('div');
  line.className = 'log-entry';
  line.innerHTML = `<span class="label">▸ ${text}</span>`;
  outputDiv.appendChild(line);
}

// ============================================================
// 1. let / const vs var
// ============================================================
function demoLetConstVar() {
  outputDiv.innerHTML = '';
  label('let / const vs var');

  var oldVar = 'soy var';
  let modernLet = 'soy let';
  const modernConst = 'soy const';

  log('var (function scoped):', oldVar);
  log('let (block scoped):', modernLet);
  log('const (block scoped, no reasignable):', modernConst);

  // var tiene hoisting problemático
  if (true) {
    var hoisted = 'esto se filtra fuera del bloque';
  }
  log('var traspasa el bloque:', hoisted);

  // const no se reasigna
  const persona = { nombre: 'Ana' };
  persona.nombre = 'Luis';
  log('const objeto mutable:', persona);
}

// ============================================================
// 2. Arrow Functions
// ============================================================
function demoArrowFunctions() {
  outputDiv.innerHTML = '';
  label('Arrow Functions');

  function tradicional(a, b) { return a + b; }
  const arrow = (a, b) => a + b;
  const unParam = x => x * x;
  const sinParams = () => 'sin parámetros';

  log('Función tradicional:', tradicional(5, 3));
  log('Arrow function:', arrow(5, 3));
  log('Arrow un parámetro (cuadrado):', unParam(4));
  log('Arrow sin parámetros:', sinParams());

  // Arrow + this léxico
  const objeto = {
    nombre: 'Demo',
    tradicional: function () { return this.nombre; },
    arrowFn: () => this.nombre,
  };
  log('this en tradicional:', objeto.tradicional());
  log('this en arrow (global):', objeto.arrowFn());
}

// ============================================================
// 3. Template Strings
// ============================================================
function demoTemplateStrings() {
  outputDiv.innerHTML = '';
  label('Template Strings');

  const nombre = 'María';
  const edad = 28;
  const ciudad = 'Madrid';

  const saludo = `Hola, me llamo ${nombre}, tengo ${edad} años y vivo en ${ciudad}.`;
  log('Interpolación:', saludo);

  const multiLinea = `
  Esto es un string
  multilínea sin usar \\n
  ¡Template literals!`;
  log('Multilínea:', multiLinea);

  const suma = `5 + 3 = ${5 + 3}`;
  log('Expresiones:', suma);
}

// ============================================================
// 4. Destructuring
// ============================================================
function demoDestructuring() {
  outputDiv.innerHTML = '';
  label('Destructuring');

  // Arrays
  const numeros = [10, 20, 30, 40];
  const [a, b, , d] = numeros;
  log('Array destructuring:', a, b, d);

  // Intercambio de variables
  let x = 5; let y = 10;
  [x, y] = [y, x];
  log('Intercambio:', `x=${x}`, `y=${y}`);

  // Objetos
  const usuario = { nombre: 'Carlos', email: 'carlos@mail.com', edad: 32 };
  const { nombre, email } = usuario;
  log('Object destructuring:', nombre, email);

  // Alias
  const { nombre: nombreCompleto } = usuario;
  log('Con alias:', nombreCompleto);

  // Anidado
  const persona = { datos: { pais: 'Chile', ciudad: 'Santiago' } };
  const { datos: { pais } } = persona;
  log('Anidado:', pais);
}

// ============================================================
// 5. Spread / Rest
// ============================================================
function demoSpreadRest() {
  outputDiv.innerHTML = '';
  label('Spread / Rest Operators');

  // Spread arrays
  const arr1 = [1, 2, 3];
  const arr2 = [...arr1, 4, 5];
  log('Spread array:', arr2);

  // Spread objetos
  const obj1 = { a: 1, b: 2 };
  const obj2 = { ...obj1, c: 3, b: 99 };
  log('Spread object:', obj2);

  // Clonación
  const original = [1, 2, 3];
  const copia = [...original];
  copia.push(4);
  log('Original inmutable:', original);
  log('Copia modificada:', copia);

  // Rest parameters
  function sumarTodos(...numeros) {
    return numeros.reduce((acc, n) => acc + n, 0);
  }
  log('Rest params (suma):', sumarTodos(1, 2, 3, 4, 5));

  // Rest en destructuring
  const [primero, segundo, ...resto] = [10, 20, 30, 40, 50];
  log('Rest en array:', primero, segundo, resto);
}

// ============================================================
// 6. ES Modules (importando desde helper.js)
// ============================================================
function demoESModules() {
  outputDiv.innerHTML = '';
  label('ES Modules');

  log('Import sumar:', sumar(10, 5));
  log('Import restar (default):', restar(10, 5));
  log('Import multiplicar:', multiplicar(6, 7));
  log('Import dividir:', dividir(20, 4));
  log('Import dividir (error):', dividir(10, 0));
}

// ============================================================
// 7. Promesas
// ============================================================
function demoPromises() {
  outputDiv.innerHTML = '';
  label('Promesas');

  const promesa = new Promise((resolve, reject) => {
    setTimeout(() => {
      const exito = true;
      if (exito) resolve('✅ Promesa resuelta');
      else reject('❌ Promesa rechazada');
    }, 500);
  });

  log('Iniciando promesa...');
  promesa
    .then(result => {
      log(result);
      // Fetch real a jsonplaceholder
      return fetch('https://jsonplaceholder.typicode.com/todos/1');
    })
    .then(res => res.json())
    .then(data => log('Fetch desde promesa:', data))
    .catch(err => log('Error:', err));
}

// ============================================================
// 8. Async / Await
// ============================================================
async function demoAsyncAwait() {
  outputDiv.innerHTML = '';
  label('Async / Await');

  try {
    log('Obteniendo usuarios...');
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);

    const usuarios = await res.json();
    log(`Se obtuvieron ${usuarios.length} usuarios:`);

    usuarios.slice(0, 3).forEach(u => {
      log(`  - ${u.name} (${u.email})`);
    });

    // Simular retraso
    await new Promise(r => setTimeout(r, 500));
    log('✅ Datos cargados correctamente');
  } catch (err) {
    log('Error en async/await:', err.message);
  }
}

// ============================================================
// 9. Array Methods
// ============================================================
function demoArrayMethods() {
  outputDiv.innerHTML = '';
  label('Array Methods (map, filter, find, some, every, reduce)');

  const numeros = [5, 12, 8, 130, 44, 3];
  log('Array original:', numeros);

  // map
  const cuadrados = numeros.map(n => n * n);
  log('map (cuadrados):', cuadrados);

  // filter
  const mayores10 = numeros.filter(n => n > 10);
  log('filter (>10):', mayores10);

  // find
  const primeroMayor10 = numeros.find(n => n > 10);
  log('find (primero >10):', primeroMayor10);

  // some
  const hayMayor100 = numeros.some(n => n > 100);
  log('some (¿hay >100?):', hayMayor100);

  // every
  const todosPositivos = numeros.every(n => n > 0);
  log('every (¿todos positivos?):', todosPositivos);

  // reduce
  const sumaTotal = numeros.reduce((acc, n) => acc + n, 0);
  log('reduce (suma total):', sumaTotal);

  // reduce avanzado
  const productos = [
    { nombre: 'Laptop', precio: 1200 },
    { nombre: 'Mouse', precio: 25 },
    { nombre: 'Teclado', precio: 80 },
  ];
  const totalCarrito = productos.reduce((acc, p) => acc + p.precio, 0);
  log('reduce (total carrito):', totalCarrito);
}

// ============================================================
// Runner: ejecuta todo
// ============================================================
function runAll() {
  demoLetConstVar();
  setTimeout(demoArrowFunctions, 100);
  setTimeout(demoTemplateStrings, 200);
  setTimeout(demoDestructuring, 300);
  setTimeout(demoSpreadRest, 400);
  setTimeout(demoESModules, 500);
  setTimeout(demoPromises, 600);
  setTimeout(demoAsyncAwait, 900);
  setTimeout(demoArrayMethods, 1400);
}

// ============================================================
// Window hook para botones
// ============================================================
window.runConcept = (concept) => {
  switch (concept) {
    case 'letConst': demoLetConstVar(); break;
    case 'arrow': demoArrowFunctions(); break;
    case 'template': demoTemplateStrings(); break;
    case 'destructuring': demoDestructuring(); break;
    case 'spread': demoSpreadRest(); break;
    case 'modules': demoESModules(); break;
    case 'promises': demoPromises(); break;
    case 'async': demoAsyncAwait(); break;
    case 'arrayMethods': demoArrayMethods(); break;
    case 'all': runAll(); break;
    default: log('Concepto no encontrado');
  }
};

console.log('✅ ejercicios.js cargado. Usa los botones o escribe runConcept("nombre") en la consola.');
