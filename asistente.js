/ === ASISTENTE DE ESTUDIO: TEMPORIZADOR EN TIEMPO REAL === /

const nombreUsuario = "Estudiante";
const metaMinutos = 60; // 1 hora de estudio
const tiempoInicio = Date.now(); // Marca de tiempo exacta del inicio

console.log(`=== INICIANDO SESIÓN DE ESTUDIO DE ${nombreUsuario} ===`);
console.log(`Meta diaria: ${metaMinutos} minutos.`);
console.log("El reloj ha comenzado a contar... (Presiona Ctrl + C en la terminal para salir)\n");

// Función que se ejecuta cada 1 segundo (1000 milisegundos)
const temporizador = setInterval(() => {
    // Calculamos el tiempo transcurrido desde que inició el programa
    const milisegundosTranscurridos = Date.now() - tiempoInicio;
    const segundosTranscurridos = Math.floor(milisegundosTranscurridos / 1000);
    const minutosTranscurridos = Math.floor(segundosTranscurridos / 60);
    const segundosRestantes = segundosTranscurridos % 60;

    // Limpiamos la consola para mostrar el reloj actualizado en una sola pantalla
    console.clear();
    console.log(`==========================================`);
    console.log(`   ⏱️  ASISTENTE DE ESTUDIO DE ${nombreUsuario.toUpperCase()}`);
    console.log(`==========================================`);
    console.log(`Tiempo activo hoy: ${minutosTranscurridos} min ${segundosRestantes} seg`);

    // Porcentaje completado hacia la meta de 60 minutos
    const porcentaje = Math.min(((segundosTranscurridos / (metaMinutos * 60)) * 100), 100).toFixed(1);
    console.log(`Progreso de tu meta diaria: [${porcentaje}%]`);
    console.log(`==========================================`);

    // Notificación cuando cumples la hora de estudio
    if (minutosTranscurridos >= metaMinutos) {
        console.log("\n🎉 ¡FELICIDADES! Has completado tu hora de estudio de hoy.");
        clearInterval(temporizador); // Detiene el temporizador
    }
}, 1000);