document.addEventListener('DOMContentLoaded', () => {
    // ... (Keep existing Login and Registration form handlers here) ...

    // --- Dashboard Specific Logic ---
    const welcomeMessage = document.getElementById('welcomeMessage');
    if (welcomeMessage) {
        // In a real app, you'd fetch the logged-in user's name from a session or API
        const userName = 'Jane Doe'; // Placeholder name
        welcomeMessage.textContent = `Welcome, ${userName}!`;
    }

    // Logout button handler
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior
            // In a real app, you'd clear session/local storage tokens here
            alert('Logged out successfully! (Simulated)');
            window.location.href = 'login.html'; // Redirect to login page
        });
    }

    // Set active link in navbar (basic client-side check)
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.navbar nav ul li a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Simulate profile completion progress (for now, just a static update)
    const progressBar = document.querySelector('.progress-bar');
    const progressText = document.querySelector('.progress-text');
    if (progressBar && progressText) {
        // Example: If profile is 75% complete
        const completionPercentage = 75; // This would come from backend in a real app
        progressBar.style.width = `${completionPercentage}%`;
        progressText.textContent = `${completionPercentage}% Complete`;
    }
});

//internship tracking Page Logic
    // ... (previous JavaScript code for navbar, browse page, detail page) ...

    // --- Dummy Application Data (replace with backend data later) ---
    const applicantApplications = [
        {
            id: 'app001',
            internshipId: 'int001',
            title: 'Frontend Web Developer Intern',
            company: 'Tech Solutions Inc.',
            dateApplied: '2023-10-26',
            status: 'Submitted'
        },
        {
            id: 'app002',
            internshipId: 'int003',
            title: 'Digital Marketing Intern',
            company: 'Creative Campaigns Co.',
            dateApplied: '2023-10-20',
            status: 'Under Review'
        },
        {
            id: 'app003',
            internshipId: 'int002',
            title: 'Data Analyst Intern',
            company: 'Data Insights Ltd.',
            dateApplied: '2023-10-15',
            status: 'Interview Scheduled'
        },
        {
            id: 'app004',
            internshipId: 'int004',
            title: 'UX/UI Designer Intern',
            company: 'Innovate Studio',
            dateApplied: '2023-10-10',
            status: 'Rejected'
        },
        {
            id: 'app005',
            internshipId: 'int005',
            title: 'Backend Developer Intern',
            company: 'CloudWorks Tech',
            dateApplied: '2023-10-05',
            status: 'Offered'
        },
        {
            id: 'app006',
            internshipId: 'int001',
            title: 'Frontend Web Developer Intern',
            company: 'Tech Solutions Inc.',
            dateApplied: '2023-09-28',
            status: 'Rejected'
        }
    ];

    const applicationsListContainer = document.getElementById('applicationsList');
    const statusFilter = document.getElementById('statusFilter');

    function renderApplications(filterStatus = 'all') {
        applicationsListContainer.innerHTML = ''; // Clear previous listings

        const filteredApplications = applicantApplications.filter(app => {
            return filterStatus === 'all' || app.status === filterStatus;
        });

        if (filteredApplications.length === 0) {
            applicationsListContainer.innerHTML = `<p>No applications found with status "${filterStatus}".</p>`;
            return;
        }

        filteredApplications.forEach(app => {
            const statusClass = app.status.toLowerCase().replace(/\s/g, '-'); // e.g., "Under Review" -> "under-review"
            const applicationCard = document.createElement('div');
            applicationCard.classList.add('application-card', `status-${statusClass}`);
            applicationCard.innerHTML = `
                <h3>${app.title}</h3>
                <p class="company-name">${app.company}</p>
                <p class="apply-date">Applied on: ${app.dateApplied}</p>
                <div class="status ${statusClass}">${app.status}</div>
                <button class="view-details-btn" data-app-id="${app.id}">View Application Details</button>
            `;
            applicationsListContainer.appendChild(applicationCard);
        });

        // Add event listeners for "View Application Details" buttons
        document.querySelectorAll('.view-details-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const appId = event.target.dataset.appId;
                alert(`Viewing details for application ID: ${appId} (Functionality to be implemented for specific application details or status history.)`);
                console.log('View Application Details clicked for:', appId);
                // Future: Redirect to a more detailed application status page or open a modal
            });
        });
    }

    // Event listener for filter
    if (statusFilter) {
        statusFilter.addEventListener('change', (event) => {
            renderApplications(event.target.value);
        });
    }

    // Load applications when the page loads
    if (applicationsListContainer && window.location.pathname.includes('application_status.html')) {
        renderApplications();
    }