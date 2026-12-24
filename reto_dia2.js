// === RETO DÍA 2: ASISTENTE DE ESTUDIO CON FUNCIONES Y OBJETOS ===

// 1. Objeto con tus datos iniciales
const usuario = {
    nombre: "Kevin", // Pon tu nombre
    metaDiariaMinutos: 60,
    diasConsecutivos: 1
};

// 2. Función para evaluar cualquier sesión de estudio
function evaluarSesion(minutosHoy) {
    let porcentaje = (minutosHoy / usuario.metaDiariaMinutos) * 100;
    let cumplido = minutosHoy >= usuario.metaDiariaMinutos;

    // TU CÓDIGO AQUÍ: 
    // Devuelve (return) un objeto que contenga las dos variables creadas arriba:
    // { porcentaje: porcentaje, cumplido: cumplido }
    return { porcentaje: porcentaje, cumplido: cumplido };
}

// === PRUEBA DE TU CÓDIGO ===
// 3. Simulamos que hoy estudiamos 45 minutos
let resultado = evaluarSesion(45);

console.log("=== REPORTE DEL DÍA 2 ===");
console.log("Estudiante: " + usuario.nombre);
console.log("Porcentaje alcanzado: " + resultado.porcentaje + "%");
console.log("¿Meta cumplida hoy?: " + resultado.cumplido);