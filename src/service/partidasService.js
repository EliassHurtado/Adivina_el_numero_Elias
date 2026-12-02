const partidas = [
  {
    id: 1,
    jugador: "Carlos",
    numeroSecreto: 7,
    intentos: 0,
    estado: "EN_CURSO",
    ganado: false
  },
  {
    id: 2,
    jugador: "Ana",
    numeroSecreto: 3,
    intentos: 2,
    estado: "FINALIZADA",
    ganado: true
  }
];

function generarNumeroSecreto() {
  return Math.floor(Math.random() * 10) + 1;
}

function obtenerSiguienteId() {
  if (partidas.length === 0) return 1;
  const maxId = Math.max(...partidas.map((p) => p.id));
  return maxId + 1;
}

export function crearPartida(jugador) {
  if (!jugador || typeof jugador !== "string" || !jugador.trim()) {
    return {
      error: true,
      status: 400,
      mensaje: "El campo 'jugador' es obligatorio y debe ser un texto válido"
    };
  }

  const nuevaPartida = {
    id: obtenerSiguienteId(),
    jugador: jugador.trim(),
    numeroSecreto: generarNumeroSecreto(),
    intentos: 0,
    estado: "EN_CURSO",
    ganado: false
  };

  partidas.push(nuevaPartida);

  return {
    error: false,
    status: 201,
    data: nuevaPartida
  };
}

export function listarPartidas() {
  return partidas;
}

export function adivinarNumero(idPartida, numero) {
  const id = Number(idPartida);
  const partida = partidas.find((p) => p.id === id);

  if (!partida) {
    return {
      error: true,
      status: 404,
      mensaje: `No se encontró la partida con id ${idPartida}`
    };
  }

  if (partida.estado === "FINALIZADA") {
    return {
      error: true,
      status: 400,
      mensaje: "No se puede jugar en una partida finalizada"
    };
  }

  if (typeof numero !== "number" || Number.isNaN(numero)) {
    return {
      error: true,
      status: 400,
      mensaje: "El campo 'numero' debe ser un número válido"
    };
  }

  partida.intentos += 1;

  if (numero < partida.numeroSecreto) {
    return {
      error: false,
      status: 200,
      resultado: {
        mensaje: "El número secreto es mayor",
        partida
      }
    };
  }

  if (numero > partida.numeroSecreto) {
    return {
      error: false,
      status: 200,
      resultado: {
        mensaje: "El número secreto es menor",
        partida
      }
    };
  }

  partida.estado = "FINALIZADA";
  partida.ganado = true;

  return {
    error: false,
    status: 200,
    resultado: {
      mensaje: "¡Felicidades! Adivinaste el número secreto",
      partida
    }
  };
}