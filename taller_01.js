//Ejercicio 1: Calculadora de Descuento
function calcularDescuento(nombreProducto, precio, porcentajeDescuento) {
  const montoDescuento = precio * (porcentajeDescuento / 100);
  const precioFinal = precio - montoDescuento;

  return {
    producto: nombreProducto,
    precioOriginal: precio,
    descuento: `${porcentajeDescuento}%`,
    precioFinal: parseFloat(precioFinal.toFixed(2))
  };
}

//Prueba
console.log("=== Ejercicio 1: Calculadora de Descuento ===");
const resultado1 = calcularDescuento("Teclado mecánico", 45.99, 15);
console.log(
  `${resultado1.producto} - Precio original: $${resultado1.precioOriginal} ` +
  `- Descuento: ${resultado1.descuento} - Precio final: $${resultado1.precioFinal}`
);

//Ejercicio 2: Clasificación de notas
function clasificarNota(nota) {
  if (nota < 0 || nota > 100) {
    return "Nota inválida";
  }

  if (nota >= 90) {
    return "Excelente";
  } else if (nota >= 80) {
    return "Muy Bueno";
  } else if (nota >= 70) {
    return "Bueno";
  } else if (nota >= 60) {
    return "Regular";
  } else {
    return "Reprobado";
  }
}

// Prueba
console.log("\n=== Ejercicio 2: Clasificación de Notas ===");
let nota = 0;
nota = prompt("Ingrese la nota del estudiante (0-100):");
const clasificacion = clasificarNota(nota);
console.log(`La nota ingresada es: ${nota} - Clasificación: ${clasificacion}`);

//Ejercicio 3: Conversión de Temperatura
function convertirTemperatura(valor) {
  let resultado;

  // Convertir de Celsius a Fahrenheit
    resultado = (valor * 9/5) + 32;
    return `${valor}°C son = ${resultado.toFixed(2)}°F`;
  
}

// Prueba
console.log("\n=== Ejercicio 3: Conversión de Temperatura ===");
let temperatura = 0;
temperatura = prompt("Ingrese la temperatura en Celsius:");
const conversion = convertirTemperatura(temperatura);
console.log(conversion);

//Ejercicio 4: Menú de Operaciones Matemáticas
function operacionesMatematicas(num1, num2) {
  const suma = num1 + num2;
  const resta = num1 - num2;
  const multiplicacion = num1 * num2;
  let division = undefined; 

  if(num2 === 0) {
    console.log("Advertencia: División por cero no permitida.");
  }else{
    division = num1 / num2;
  }

  return {
    suma,
    resta,
    multiplicacion,
    division
  };
}

// Prueba
console.log("\n=== Ejercicio 4: Menú de Operaciones Matemáticas ===");
let numero1 = parseFloat(prompt("Ingrese el primer número:"));
let numero2 = parseFloat(prompt("Ingrese el segundo número:"));
const resultados = operacionesMatematicas(numero1, numero2);
console.log(`Suma: ${resultados.suma}`);
console.log(`Resta: ${resultados.resta}`);
console.log(`Multiplicación: ${resultados.multiplicacion}`);
console.log(`División: ${resultados.division}`);

//Ejercicio 5: Generador de Usuario
function generarUsuario(nombreCompleto) {
  return nombreCompleto
    .toLowerCase()
    .replace(/\s+/g, "") + "_dev"; // Esta parte elimina espacios y agrega "_dev" :)
}

// Prueba
console.log("\n=== Ejercicio 5: Generador de Usuario ===");
let nombreUsuario = prompt("Ingrese su nombre completo:");
const usuarioGenerado = generarUsuario(nombreUsuario);
console.log(`Nombre de usuario generado: ${usuarioGenerado}`);

// Ejercicio 6: Clase Producto
class Producto {
  constructor(nombre, precio, stock) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  mostrarInfo() {
    console.log(`Producto: ${this.nombre}`);
    console.log(`Precio: $${this.precio}`);
    console.log(`Stock: ${this.stock} unidades`);
  }
}

// Prueba
console.log("\n=== Ejercicio 6: Clase Producto ===");
const producto1 = new Producto("Fresas", 5, 100);
const producto2 = new Producto("Teclado", 40, 15);

producto1.mostrarInfo();
console.log("");
producto2.mostrarInfo();




