import readline from "node:readline/promises";
import net from "node:net";

const HOST = "localhost";
const PORT = 1337;

async function startChat() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: ">",
  });

  const client = net.createConnection({ host: HOST, port: PORT }, () => {
    console.log("✅ Connected to server!");
  });

  // Prompt for credentials
  const username = await rl.question("Enter username: ");
  const token = await rl.question("Enter token: ");

  // Build and send AUTH command
  const authCommand = buildCommand(
    "AUTH",
    {
      User: username,
      Token: token,
      "Content-Length": 0,
    },
    ""
  );

  client.write(authCommand);

  // Listen for server responses
  client.on("data", (data) => {
    console.log("\n📨 Received:", data.toString());
    rl.prompt();
  });

  client.on("end", () => {
    console.log("❌ Disconnected from server.");
    rl.close();
  });

  client.on("error", (err) => {
    console.error(" Connection error:", err.message);
    rl.close();
  });

  // Prompt for messages after auth
  rl.prompt();
  rl.on("line", (line) => {
    const msgCommand = buildCommand(
      "MSG",
      {
        "Content-Length": line.length,
      },
      line
    );
    client.write(msgCommand);
    rl.prompt();
  });
}

// Helper to build protocol commands
function buildCommand(command, headers, body) {
  const startLine = `CHAT/1.0 ${command}`;
  const headerLines = [];

  for (const key in headers) {
    const header = `${key}: ${headers[key]}`;
    headerLines.push(header);
  }

  return `${startLine}\r\n${headerLines.join("\r\n")}\r\n\r\n${body}`;
}

startChat();
