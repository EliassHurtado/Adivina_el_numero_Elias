const BASE_URL = "http://localhost:3000/partidas";

async function probarApi() {
  // 1. Listar partidas iniciales
  let res = await fetch(BASE_URL);
  console.log("Iniciales:", await res.json());

  // 2. Crear partida para Emilio
  res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jugador: "Emilio" })
  });
  const nueva = await res.json();
  console.log("Partida creada:", nueva);

  // 3. Intentar adivinar el número 5 en la partida creada
  res = await fetch(`${BASE_URL}/${nueva.id}/adivinar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ numero: 5 })
  });
  console.log("Intento con 5:", await res.json());

  // 4. Intentar jugar en partida finalizada (id: 2 es Ana)
  res = await fetch(`${BASE_URL}/2/adivinar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ numero: 3 })
  });
  console.log("Intento en partida finalizada:", await res.json());
}

probarApi().catch(console.error);