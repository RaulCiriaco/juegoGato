const MAX = 1 //ORDENADOR   
const MIN = -1 //USUARIO

tablero = [
    0, 0, 0,
    0, 0, 0,
    0, 0, 0
]; //TABLERO DE JUEGO

let juegoActivo = true;

function renderizar() {
    const div = document.getElementById("tablero");
    div.innerHTML = ""; // CORREGIDO: devicePixelRatio.innerHTML no existe
    
    tablero.forEach((val, id) => {
        const casilla = document.createElement("div");
        casilla.classList.add("casilla");
        
        if (val == MAX) {
            casilla.textContent = "X";
            casilla.classList.add("x");
        } else if (val == MIN) {
            casilla.textContent = "O";
            casilla.classList.add("o");
        } else {
            casilla.textContent = ""; // Vacío para casillas sin jugar
        }
        
        // CORREGIDO: Usar 'id' en lugar de 'i'
        casilla.addEventListener("click", () => jugadaHumano(id));
        div.appendChild(casilla);
    });
}

function jugadaHumano(i) {
    if (!juegoActivo || tablero[i] !== 0) return;
    
    tablero[i] = MIN;
    renderizar();
    
    if (gameOver(tablero)) {
        mostrarResultado();
        return;
    }
    
    document.getElementById("mensaje").textContent = "Pensando...";
    setTimeout(() => { jugadaOrdenador()}, 300);
}

function jugadaOrdenador() {
    let [, jugada] = minmax([...tablero], MAX); // Pasamos copia del tablero
    
    if (jugada != null) {
        tablero[jugada] = MAX;
        renderizar();
        
        if (gameOver(tablero)) {
            mostrarResultado(); // CORREGIDO: nombre correcto
            return;
        }
    }
    
    document.getElementById("mensaje").textContent = "¡Tu Turno! Eres O";
}

function mostrarResultado() { // CORREGIDO: nombre consistente
    juegoActivo = false;
    const g = ganador(tablero);
    
    if (g === MAX) {
        document.getElementById("mensaje").textContent = "¡Perdiste! El ordenador gana.";
    } else if (g === MIN) {
        document.getElementById("mensaje").textContent = "¡Ganaste! Felicidades.";
    } else {
        document.getElementById("mensaje").textContent = "¡Empate!";
    }
}

function ganador(tablero) {
    const lineasGanadoras = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], //filas
        [0, 3, 6], [1, 4, 7], [2, 5, 8], //columnas
        [0, 4, 8], [2, 4, 6] //diagonales
    ];
    
    for (let linea of lineasGanadoras) {
        if (tablero[linea[0]] !== 0 && 
            tablero[linea[0]] === tablero[linea[1]] && 
            tablero[linea[0]] === tablero[linea[2]]) {
            return tablero[linea[0]];
        }
    }
    return 0;
}

function gameOver(tablero) {
    return ganador(tablero) !== 0 || tablero.every(casilla => casilla !== 0);
}

function minmax(tablero, jugador) {
    // Si el juego terminó, devolver puntuación
    if (gameOver(tablero)) {
        let ganadorActual = ganador(tablero);
        if (ganadorActual === MAX) return [1, null];
        if (ganadorActual === MIN) return [-1, null];
        return [0, null]; // Empate
    }
    
    let movimientos = [];
    
    // Probar cada casilla vacía
    for (let i = 0; i < 9; i++) {
        if (tablero[i] === 0) {
            let tAux = [...tablero];
            tAux[i] = jugador;
            
            // CORREGIDO: Cambiar jugador en la llamada recursiva
            let [puntuacion] = minmax(tAux, jugador*-1);
            movimientos.push([puntuacion, i]);
        }
    }
    
    // Elegir mejor movimiento según el jugador
    if (jugador === MAX) {
        // MAX busca maximizar (elegir la puntuación más alta)
        return movimientos.reduce((mejor, actual) => 
            actual[0] > mejor[0] ? actual : mejor);
    } else {
        // MIN busca minimizar (elegir la puntuación más baja)
        return movimientos.reduce((mejor, actual) => 
            actual[0] < mejor[0] ? actual : mejor);
    }
}

// NUEVA FUNCIÓN: Reiniciar juego
function reiniciar() {
    tablero = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    juegoActivo = true;
    document.getElementById("mensaje").textContent = "¡Tu turno! Eres O";
    renderizar();
}

// Iniciar juego
renderizar();