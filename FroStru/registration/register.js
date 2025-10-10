document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
    const message = document.getElementById('message');

    // Simple validation
    if (!username || !email || !password || !confirmPassword) {
        message.textContent = "All fields are required!";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Password must be at least 6 characters!";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        return;
    }

    message.style.color = 'green';
    message.textContent = "Registration successful! ✅";

    // Reset form (optional)
    this.reset();
});