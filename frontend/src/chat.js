import { io } from 'socket.io-client';

class NexTalkChat {
    constructor() {
        this.socket = null;
        this.currentRoom = 'general';
        this.username = sessionStorage.getItem('nextalk_username');
        this.userId = sessionStorage.getItem('nextalk_userId');
        
        this.init();
    }

    init() {
        if (!this.username || !this.userId) {
            window.location.href = '/';
            return;
        }

        document.getElementById('currentUser').textContent = this.username;
        
        this.connectSocket();
        
        this.setupEventListeners();
    }

    connectSocket() {
        this.socket = io();
        
        this.socket.on('connect', () => {
            console.log('Connected to server');
            

            this.socket.emit('join', {
                username: this.username,
                userId: this.userId
            });
        });

        this.socket.on('message', (message) => {
            this.displayMessage(message);
        });

        this.socket.on('onlineUsers', (users) => {
            this.updateOnlineUsersList(users);
        });
    }

    displayMessage(message) {
        const messagesContainer = document.getElementById('messages');
        
 
        const welcomeMsg = messagesContainer.querySelector('.text-center');
        if (welcomeMsg) {
            welcomeMsg.remove();
        }
        
        const messageElement = document.createElement('div');
        messageElement.className = 'message';
        
        const time = new Date(message.timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        messageElement.innerHTML = `
            <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i class="fas fa-user text-white text-sm"></i>
                </div>
                <div class="flex-1">
                    <div class="flex items-baseline gap-2">
                        <span class="font-bold text-white">${message.username}</span>
                        <span class="text-xs text-gray-400">${time}</span>
                    </div>
                    <p class="text-gray-300 mt-1">${message.text}</p>
                </div>
            </div>
        `;
        
        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    updateOnlineUsersList(users) {
        const onlineUsersContainer = document.getElementById('onlineUsers');
        const onlineCount = document.getElementById('onlineCount');
        
        onlineCount.textContent = users.length;
        
        onlineUsersContainer.innerHTML = '';
        users.forEach(user => {
            const userElement = document.createElement('div');
            userElement.className = 'flex items-center gap-3';
            userElement.innerHTML = `
                <div class="relative">
                    <div class="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-400 rounded-full flex items-center justify-center">
                        <i class="fas fa-user text-white text-xs"></i>
                    </div>
                    <div class="absolute -bottom-1 -right-1 w-2 h-2 bg-green-500 rounded-full border border-gray-800"></div>
                </div>
                <div>
                    <p class="text-sm font-medium text-white">${user.username}</p>
                </div>
            `;
            onlineUsersContainer.appendChild(userElement);
        });
    }

    joinRoom(room) {
        if (room !== this.currentRoom) {
            this.currentRoom = room;
            document.getElementById('currentRoom').textContent = 
                room.charAt(0).toUpperCase() + room.slice(1) + ' Chat';
            

            const messagesContainer = document.getElementById('messages');
            messagesContainer.innerHTML = `
                <div class="text-center mt-20">
                    <div class="inline-flex items-center justify-center w-20 h-20 bg-gray-800 rounded-full mb-4">
                        <i class="fas fa-comments text-3xl text-gray-400"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-white mb-2">Welcome to #${room}!</h3>
                    <p class="text-gray-400">Start chatting in this room.</p>
                </div>
            `;
            
            if (this.socket) {
                this.socket.emit('joinRoom', room);
            }
        }
    }

    sendMessage(text) {
        if (this.socket && text.trim()) {
            this.socket.emit('sendMessage', {
                text: text.trim(),
                room: this.currentRoom
            });
        }
    }

    setupEventListeners() {
        const messageInput = document.getElementById('messageInput');
        const charCount = document.getElementById('charCount');
        
        messageInput.addEventListener('input', () => {
            charCount.textContent = `${messageInput.value.length}/500`;
        });
    }
}


document.addEventListener('DOMContentLoaded', () => {
    window.chatApp = new NexTalkChat();
});