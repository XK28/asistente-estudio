// === RETO DÍA 2: ASISTENTE DE ESTUDIO CON FUNCIONES Y OBJETOS ===

// 1. Objeto del usuario
const usuario = {
    nombre: "Estudiante", // Puedes poner tu nombre real
    metaDiariaMinutos: 60,
    diasConsecutivos: 1
};

// 2. Función para evaluar la sesión
function evaluarSesion(minutosHoy) {
    let porcentaje = (minutosHoy / usuario.metaDiariaMinutos) * 100;
    let cumplido = minutosHoy >= usuario.metaDiariaMinutos;

    // Retornamos directamente el objeto (sin llaves extra alrededor de return)
    return { porcentaje: porcentaje, cumplido: cumplido };
}

// 3. Prueba de la función
let resultado = evaluarSesion(45);

console.log("=== REPORTE DEL DÍA 2 ===");
console.log("Estudiante: " + usuario.nombre);
console.log("Porcentaje alcanzado: " + resultado.porcentaje + "%");
console.log("¿Meta cumplida hoy?: " + resultado.cumplido);