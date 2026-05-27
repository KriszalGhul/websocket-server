const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();

const server = http.createServer(app);

const wss = new WebSocket.Server({ server });

app.get('/', (req, res) => {
    res.send('WebSocket server is running');
});

wss.on('connection', (ws, req) => {
    console.log('Client connected');

    ws.send('Connected to online WebSocket server');

    ws.on('message', (message) => {
        console.log('Received:', message.toString());

        // broadcast back
        ws.send(`Server got: ${message}`);
    });

    ws.on('close', () => {
        console.log('Disconnected');
    });
});

// IMPORTANT FOR CLOUD HOSTING
const PORT = process.env.PORT || 3000;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Running on port ${PORT}`);
});