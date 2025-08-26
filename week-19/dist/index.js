"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const http_1 = __importDefault(require("http"));
const server = http_1.default.createServer(function (request, response) {
    console.log(new Date() + "  recieved request for" + request.url);
    console.log("hi there");
});
const wss = new ws_1.WebSocketServer({ server });
//const wss = new WebSocketServer({ noServer : true})
let usercount = 0;
wss.on("connection", function connection(socket) {
    socket.on("error", console.error);
    socket.on("message", function message(data, isBinary) {
        wss.clients.forEach(function each(client) {
            if (client.readyState === WebSocket.OPEN) {
                client.send("fuck you !");
                // console.log("message %s", data);
            }
        });
    });
    console.log("user count", ++usercount);
    socket.send("hello ! Message from the server");
});
server.listen(8080, function () {
    console.log(new Date() + "Server is listening on port 8080");
});
