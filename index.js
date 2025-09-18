const http = require("http");
const webSocketServer = require("websocket").server;

const server = http.createServer();
server.listen(9898);
const wsServer = new webSocketServer({
    httpServer: server
});
wsServer.on("request", function (request) {
    const connection = request.accept(null, request.origin);
    connection.on("message", function (m) {
        console.log('Received msg: ' + m.utf8Data);
    });
    connection.sendUTF("Hi this is socket server");
    connection.on("close", function (r, d) {
        console.log("Client Disconnected");
    })
});