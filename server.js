/*
 * File:   server.js
 * Author: Fabio Jr. Rossi.
 *
 * Main file of the nodejs server project.
 * This file implements the websocket functions using the ws library.
 */

/*const express = require("express"); // Import Express library.
const { Server } = require("ws"); // Import Ws library.
*/

const express = require("express");
const { Server } = require("ws");
const http = require("http"); // Importe o módulo HTTP nativo
const boardController = require("./app/controller/controller");

const port = process.env.PORT || 1988; // Setting the remote or the local port.
//const boardController = require("./app/controller/controller"); // Import the controllers.

// Instantiate the express server on the port.
//const server = express().listen(port, () =>
//  console.log(`Listening on ${port}`)
//);

//const wss = new Server({ server }); // Create a instance of websocket in express server.

const app = express(); // 1. Crie o app Express
const server = http.createServer(app); // 2. Crie o servidor HTTP usando o app
const wss = new Server({ server }); // 3. Anexe o WebSocket ao servidor HTTP

// --- Rota de Health Check (para testes) ---
// Adicionamos esta rota para o Supertest poder verificar
app.get("/health-check", (req, res) => {
  res.status(200).send("OK");
});

// When the client connect trough websocket.
wss.on("connection", (ws) => {
  console.log("Client connected");
  console.log(boardController.findAll());
  ws.send(boardController.findAll()); // Send to client connected the status of all data.
  // When receive data from client.
  ws.on("message", function message(data) {
    console.log("msg - %s", data);
    boardController.convertJson(data); // Call function to convert data received to json object.
    wss.broadcast(); // Send the refreshed data for all client's connected trough broadcasting.
  });

  // Broadcast function, send the server data to all client's connected.
  wss.broadcast = function broadcast() {
    wss.clients.forEach(function each(client) {
      // For each client.
      client.send(boardController.findAll()); // Send data.
      console.log(boardController.findAll()); // Just for testing, send data to log.
    });
  };

  ws.on("close", () => console.log("Client disconnected")); // When the client close connection.
});

// --- Iniciar o Servidor ---
// Esta condição 'if' só será verdadeira quando você rodar 'node server.js'
// Ela será FALSO quando o 'require('./server')' for chamado pelo Jest
if (require.main === module) {
  server.listen(port, () => {
    console.log(`Listening on ${port}`);
  });
}

// --- Exportar o App (para os testes) ---
module.exports = app;
