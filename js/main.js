console.log("Bienvenido! Carga los datos correspondientes");

// Consigna 1:

// Primer dato: Preguntar Nombre y Apellido
let usuarioNombre = prompt("Cual es su nombre?");
let usuarioApellido = prompt("Cual es su apellido?");

// Segundo dato: Anio de nacimiento
const anioDeNacimiento = parseInt(prompt("En que anio naciste?"));

// Tercer dato: Precio de la consulta
const precioConsulta = parseFloat(prompt("Ingresar el precio de la consulta"));


// Consigna 2:

// Calcular la edad
const anioActual = 2026;
const edad = anioActual - anioDeNacimiento;

// Calcular el descuento
const porcentajeDescuento = 0.15;

let descuento = precioConsulta * porcentajeDescuento;

let precioFinal = precioConsulta - descuento;


// Consigna 3:

// Concatenacion de strings y salida de datos
alert("Hola " + usuarioNombre + " " + usuarioApellido +", tienes " + edad + " anios. " + "El precio original es $" + precioConsulta + " y con el 15% de descuento queda en $" + precioFinal + ".")