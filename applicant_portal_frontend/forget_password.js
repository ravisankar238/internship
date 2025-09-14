    // ... (previous JavaScript code for navbar, profile, browse, detail, applications) ...

    // --- Forgot Password Page Logic ---
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent default form submission

            const emailInput = document.getElementById('email');
            const emailError = document.getElementById('emailError');
            const email = emailInput.value.trim();

            let isValid = true;

            // Basic email validation
            if (!email) {
                emailError.textContent = 'Email address is required.';
                isValid = false;
            } else if (!/\S+@\S+\.\S+/.test(email)) {
                emailError.textContent = 'Please enter a valid email address.';
                isValid = false;
            } else {
                emailError.textContent = ''; // Clear error
            }

            if (isValid) {
                // In a real application, you would send this email to your backend
                console.log('Forgot Password Request for:', email);
                alert(`If an account exists for ${email}, a password reset link has been sent.`);
                // You might redirect the user or show a success message on the page
                // For now, redirect to login page after a short delay
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            }
        });
    }