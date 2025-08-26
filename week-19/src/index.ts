import Websockets, { WebSocketServer } from "ws";

import http from "http";

const server = http.createServer(function (request: any, response: any) {
  console.log(new Date() + "  recieved request for" + request.url);
  console.log("hi there");
});

const wss = new WebSocketServer({ server });
//const wss = new WebSocketServer({ noServer : true})
let usercount = 0;
wss.on("connection", function connection(socket) {
  socket.on("error", console.error);
  socket.on("message", function message(data, isBinary) {
    wss.clients.forEach(function each(client) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data, { binary: isBinary }); // relays data sent by client to all the connected clients
        // console.log("message %s", data);
      }
    });
  });
  console.log("user count", ++usercount);
  socket.send("hello ! Message from the server"); // initial message rendered in every clients screen when they connect to server for the first time
});

server.listen(8080, function () {
  console.log(new Date() + "Server is listening on port 8080");
});
