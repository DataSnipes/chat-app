// Import required modules
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

// Initialize the Express app and create an HTTP server
const app = express();
const server = http.createServer(app);

// Initialize Socket.IO and attach it to the HTTP server.
// The `cors` option allows connections from different origins,
// which is necessary for the app to work across devices on a local network.
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all origins for local development
        methods: ["GET", "POST"]
    }
});

// Serve the HTML file when a user navigates to the root URL
app.get('/', (req, res) => {
    // We use `path.join` to ensure the path to index.html is correct
    // regardless of the operating system.
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Listen for new Socket.IO connections
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Listen for the 'chat message' event from a client
    socket.on('chat message', (msg) => {
        console.log('Received message:', msg);
        // Broadcast the message to all connected clients, including the sender
        io.emit('chat message', msg);
    });

    // Listen for when a user disconnects
    socket.on('disconnect', () => {
        console.log('A user disconnected:', socket.id);
    });
});

// Set the port for the server to listen on.
// The server will use port 3000 by default.
const PORT = process.env.PORT || 3000;

// Start the server, listening on all available network interfaces ('0.0.0.0')
// This makes the server accessible from other devices on the same network.
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
});