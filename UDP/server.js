import net from "node:net";

const PORT = 1337;
const clients=[];
const server = net.createServer((socket) => {
  console.log("Client connected!");

  // socket.write('Welcome to CHAT server');
  socket.setEncoding('utf-8');
  socket.authCommand=false;

  socket.joined=false;
  socket.username=false;
  socket.username=''

  clients.push(socket);
  
  socket.on("data", (data) => {
    //parse the message

    const message=parseMessage(data);
  });

  socket.on("end", () => {
    console.log("Client disconnected");
  });

  socket.on("error", (err) => {
    console.log("Socket error:", err);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is listening on port No: ${PORT}`);
});

server.on("error", (err) => {
  console.log("Server error:", err);
});


function parseMessage(message) {
  console.log("Raw message:", JSON.stringify(message));

  const parts = message.split("\r\n\r\n");
  console.log("Split parts:", parts);

  if (parts.length < 2) {
    console.log("Message missing body or delimiter.");
    return null;
  }

  const headerPart = parts[0];
  const body = parts[1];

  console.log("Header:", headerPart);
  console.log("Body:", body);

  return { header: headerPart, body };
}