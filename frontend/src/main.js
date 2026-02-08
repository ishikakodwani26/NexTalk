document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const loginBtn = document.getElementById('loginBtn');
    const usernameHint = document.getElementById('usernameHint');

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        
        if (username.length < 3 || username.length > 20) {
            usernameHint.textContent = 'Username must be 3-20 characters';
            usernameHint.classList.remove('text-gray-500');
            usernameHint.classList.add('text-red-400');
            return;
        }
        

        loginBtn.disabled = true;
        loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting...';
        
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username })
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Store user info
                sessionStorage.setItem('nextalk_username', data.username);
                sessionStorage.setItem('nextalk_userId', data.userId);
                
                // Redirect to chat
                window.location.href = '/chat.html';
            } else {
                usernameHint.textContent = data.message || 'Username already taken';
                usernameHint.classList.remove('text-gray-500');
                usernameHint.classList.add('text-red-400');
                loginBtn.disabled = false;
                loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Enter Chat';
            }
        } catch (error) {
            console.error('Login error:', error);
            usernameHint.textContent = 'Connection error. Please try again.';
            usernameHint.classList.remove('text-gray-500');
            usernameHint.classList.add('text-red-400');
            loginBtn.disabled = false;
            loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Enter Chat';
        }
    });
});