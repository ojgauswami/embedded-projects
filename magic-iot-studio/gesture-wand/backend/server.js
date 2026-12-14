const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(cors());
app.use(express.json());

// store connected clients
const clients = new Set();

// websocket connection
wss.on('connection', (ws) => {
  console.log('client connected');
  clients.add(ws);

  ws.on('message', (message) => {
    const data = JSON.parse(message);
    console.log('gesture received:', data);

    // broadcast to all connected frontend clients
    clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(data));
      }
    });
  });

  ws.on('close', () => {
    console.log('client disconnected');
    clients.delete(ws);
  });
});

// health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', connectedClients: clients.size });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`gesture wand backend running on port ${PORT}`);
});
