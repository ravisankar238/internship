document.addEventListener('DOMContentLoaded', () => {
    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent default form submission

            const email = loginForm.email.value;
            const password = loginForm.password.value;

            // Basic frontend validation
            if (!email || !password) {
                alert('Please enter both email and password.');
                return;
            }

            console.log('Login Attempt:');
            console.log('Email:', email);
            console.log('Password:', password);

            // In a real application, you would send this to your backend:
            // fetch('/api/login', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({ email, password })
            // })
            // .then(response => response.json())
            // .then(data => {
            //     if (data.success) {
            //         alert('Login successful! Redirecting to dashboard...');
            //         window.location.href = 'dashboard.html'; // Redirect to dashboard
            //     } else {
            //         alert('Login failed: ' + data.message);
            //     }
            // })
            // .catch(error => {
            //     console.error('Error during login:', error);
            //     alert('An error occurred during login.');
            // });

            // For now, simulate success and redirect
            alert('Login successful! Redirecting to dashboard...');
            // Temporarily redirect to dashboard.html, which we will create next
            window.location.href = 'dashboard.html';
        });
    }

    // Registration Form Handler (will be added in the next step for register.html)
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (event) => {
            event.preventDefault();
            // This will be implemented when we do register.html
            console.log('Register form submitted (handler pending)');
        });
    }

    // Profile Form Handler (will be added later for profile.html)
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', (event) => {
            event.preventDefault();
            console.log('Profile form submitted (handler pending)');
        });
    }
});