document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const message = document.getElementById('loginMessage');

    // Simple validation
    if (!email || !password) {
        message.style.color = 'red';
        message.textContent = "Please fill in all fields!";
        return;
    }

    if (password.length < 6) {
        message.style.color = 'red';
        message.textContent = "Password must be at least 6 characters!";
        return;
    }

    // Simulated login success (no backend)
    message.style.color = 'green';
    message.textContent = "Login successful! ✅";

    // Reset form (optional)
    this.reset();
});