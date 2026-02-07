const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

// rota para salas
app.get("/sala/:nome", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

io.on("connection", (socket) => {
  socket.on("entrarSala", (sala) => {
    socket.join(sala);
    socket.sala = sala;
    console.log("Usuário entrou na sala:", sala);
  });

  socket.on("mensagem", (dados) => {
    io.to(socket.sala).emit("mensagem", dados);
  });
});

http.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});