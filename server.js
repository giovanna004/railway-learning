const http = require("node:http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.url === "/") {
        res.writeHead(200);
        res.end(JSON.stringify({
            message: "Minha primeira aplicação no Railway!",
            version: "2.0.0"
        }));
        return;
    }

    if (req.url === "/about") {
        res.writeHead(200);
        res.end(JSON.stringify({
            projetc: "Railway Learning",
            technology: "Node.js",
            purpose: "Aprender deploy"
        }));
        return;
    }
    
    res.writeHead(404);
    res.end(JSON.stringify({
        error: "Rota não encontrada;"
    }))

});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});