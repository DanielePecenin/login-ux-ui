const express = require("express");
const path = require("path");

const app = express();

/* permitir acessar arquivos html, css e js */
app.use(express.static(__dirname));

app.get("/", (req, res) => {
res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(3000, () => {
console.log("Servidor rodando em http://localhost:3000");
});