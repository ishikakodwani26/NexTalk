const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);



app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.json({
    app: 'NexTalk Backend',
    version: '1.0.0',
    status: 'running',
    time: new Date().toISOString()
  });
});

app.get('/test', (req, res) => {
  res.json({ message: '✅ Backend is working!' });
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    uptime: process.uptime()
  });
});

app.post('/api/login', (req, res) => {
  console.log('🔐 Login attempt:', req.body.username);
  
  const { username } = req.body;
  
  if (!username || username.trim().length < 3) {
    return res.status(400).json({
      success: false,
      message: 'Username must be at least 3 characters'
    });
  }
  
  const trimmedUsername = username.trim();
  
  res.json({
    success: true,
    username: trimmedUsername,
    userId: 'user-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9)
  });
});

app.get('/api/users/online', (req, res) => {
  res.json([
    { username: 'System', lastSeen: new Date().toISOString() },
    { username: 'DemoUser', lastSeen: new Date().toISOString() }
  ]);
});

app.get('/api/messages/:room', (req, res) => {
  const { room } = req.params;
  res.json([
    {
      id: 1,
      username: 'System',
      text: `Welcome to #${room}!`,
      timestamp: new Date().toISOString(),
      room: room
    },
    {
      id: 2,
      username: 'System',
      text: 'This is a demo message',
      timestamp: new Date(Date.now() - 60000).toISOString(),
      room: room
    }
  ]);
});

app.get('/api/logout', (req, res) => {
  res.json({ success: true, message: 'Logged out' });
});


const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});




const onlineUsers = new Map();

io.on('connection', (socket) => {
  console.log('🔌 New connection:', socket.id);
  
  socket.on('join', (data) => {
    console.log('👤 User joined:', data.username);
    socket.username = data.username;
    socket.userId = data.userId;
    

    onlineUsers.set(socket.id, {
      username: data.username,
      userId: data.userId
    });
    

    socket.join('general');

    socket.emit('message', {
      id: Date.now(),
      username: 'System',
      text: `Welcome ${data.username}!`,
      timestamp: new Date(),
      type: 'system'
    });
    

    socket.broadcast.to('general').emit('message', {
      id: Date.now(),
      username: 'System',
      text: `${data.username} joined the chat`,
      timestamp: new Date(),
      type: 'system'
    });
    

    io.emit('onlineUsers', Array.from(onlineUsers.values()));
  });
  
  socket.on('sendMessage', (data) => {
    const { text, room = 'general' } = data;
    
    if (!text || !text.trim()) return;
    
    const message = {
      id: Date.now(),
      username: socket.username,
      text: text.trim(),
      timestamp: new Date(),
      room: room,
      type: 'user'
    };


    io.to(room).emit('message', message);
    console.log(`💬 Message in ${room} from ${socket.username}: ${text}`);
  });
  
  socket.on('disconnect', () => {
    console.log('❌ User disconnected:', socket.id);
    
    if (socket.username) {
      onlineUsers.delete(socket.id);
      

      io.emit('message', {
        id: Date.now(),
        username: 'System',
        text: `${socket.username} left the chat`,
        timestamp: new Date(),
        type: 'system'
      });
      
      // Update online users
      io.emit('onlineUsers', Array.from(onlineUsers.values()));
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
  console.log('Socket.IO ready for connections');
  console.log('Frontend should connect to: http://localhost:5173');
});