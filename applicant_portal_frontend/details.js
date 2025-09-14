    // ... (previous JavaScript code for navbar, browse page, profile page) ...

    // --- Internship Detail Page Logic ---
    const internshipDetailContainer = document.getElementById('internshipDetail');

    // Function to get query parameter from URL
    function getQueryParam(param) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    }

    function loadInternshipDetails() {
        const internshipId = getQueryParam('id');

        if (!internshipId) {
            internshipDetailContainer.innerHTML = '<p>Internship ID not found in URL.</p>';
            return;
        }

        // Use the same internshipListings array from the browse page
        const internship = internshipListings.find(item => item.id === internshipId);

        if (internship) {
            internshipDetailContainer.innerHTML = `
                <h1>${internship.title}</h1>
                <div class="company-info">
                    <span>${internship.company}</span>
                    <span>${internship.location}</span>
                </div>

                <h2 class="section-title">Job Description</h2>
                <p class="description-text">${internship.description}</p>

                <h2 class="section-title">Key Details</h2>
                <ul class="detail-list">
                    <li><strong>Sector:</strong> ${internship.sector}</li>
                    <li><strong>Duration:</strong> ${internship.duration} Months</li>
                    <li><strong>Stipend:</strong> ${internship.stipend}</li>
                    <li><strong>Type:</strong> Internship</li>
                    <li><strong>Experience:</strong> Fresher / Student</li>
                </ul>

                <h2 class="section-title">Required Skills</h2>
                <div class="skills-list">
                    ${internship.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>

                <div class="apply-button-wrapper">
                    <button class="btn" id="applyNowButton" data-id="${internship.id}">Apply Now</button>
                </div>
            `;

            // Add event listener for the Apply Now button
            const applyNowButton = document.getElementById('applyNowButton');
            applyNowButton.addEventListener('click', () => {
                alert(`Applying for "${internship.title}" at "${internship.company}"! (Action pending backend integration)`);
                console.log('Applied to Internship:', internship.id);
                // In a real application, you would send this to the backend
                // and potentially redirect to an application confirmation page or track it.
            });

        } else {
            internshipDetailContainer.innerHTML = '<p>Internship not found.</p>';
        }
    }

    // Check if we are on the internship detail page
    if (internshipDetailContainer && window.location.pathname.includes('internship_detail.html')) {
        loadInternshipDetails();
    }