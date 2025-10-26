import net from "node:net";

const clients = [];

const server = net.createServer((socket) => {
  console.log("New client connected.");
  clients.push(socket);
  console.log(`Total clients now: ${clients.length}\n`);

  socket.write("Welcome to Coders TCP Chat!\n");
  socket.write("Type your message and press enter to broadcast...\n");

  // Handle incoming data
  socket.on("data", (chunk) => {
    const message = chunk.toString().trim();
    console.log(`Received: ${message}`);

    // Broadcast to all clients
    clients.forEach((client) => {
      if (client !== socket) {
        client.write(`Client says: ${message}\n`);
      }
    });
  });

  // Handle client disconnect
  socket.on("end", () => {
    const index = clients.indexOf(socket);
    if (index !== -1) {
      clients.splice(index, 1);
    }
    console.log("Client disconnected.");
    console.log(`Total clients: ${clients.length}`);
  });

  // Handle errors
  socket.on("error", (err) => {
    console.log("Error:", err.message);
  });
});

server.listen(1337, "0.0.0.0", () => {
  console.log("Server is listening at port 1337");
});
