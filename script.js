// script.js
document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('loginForm').addEventListener('submit', function (e) {
        e.preventDefault();

        // Get input values
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('remember').checked;

        // Simple validation
        if (!username || !password) {
            alert('Please enter both username and password');
            return;
        }

        // Here you would typically send the data to your server
        console.log('Login attempt:', { username, password, rememberMe });

        // For demo purposes, just show a success message
        alert('Login successful! Redirecting...');

        // Redirect to dashboard or main page
        window.location.href = 'C:/Users/DELL/Desktop/Agricultural control system_Frontend/index.html';
    });

    // Animation for input labels
    const inputs = document.querySelectorAll('.input-group input');
    inputs.forEach(input => {
        // If the input has value on page load (like if remember me was checked)
        if (input.value) {
            input.nextElementSibling.style.top = '-10px';
            input.nextElementSibling.style.left = '10px';
            input.nextElementSibling.style.fontSize = '14px';
            input.nextElementSibling.style.color = 'var(--main-color)';
            input.nextElementSibling.style.background = '#fff';
            input.nextElementSibling.style.padding = '0 10px';
        }
    });
});