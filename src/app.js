import express from "express";
import {
  crearPartida,
  listarPartidas,
  adivinarNumero
} from "./service/partidasService.js";

const app = express();

app.use(express.json());

// 1. Registrar una nueva partida
app.post("/partidas", (req, res) => {
  const { jugador } = req.body;
  const respuesta = crearPartida(jugador);

  if (respuesta.error) {
    return res.status(respuesta.status).json({ error: respuesta.mensaje });
  }

  return res.status(respuesta.status).json(respuesta.data);
});

// 2. Consultar partidas
app.get("/partidas", (req, res) => {
  const lista = listarPartidas();
  return res.status(200).json(lista);
});

// 3. Adivinar número
app.post("/partidas/:id/adivinar", (req, res) => {
  const { id } = req.params;
  const { numero } = req.body;
  const respuesta = adivinarNumero(id, numero);

  if (respuesta.error) {
    return res.status(respuesta.status).json({ error: respuesta.mensaje });
  }

  return res.status(respuesta.status).json(respuesta.resultado);
});

export default app;