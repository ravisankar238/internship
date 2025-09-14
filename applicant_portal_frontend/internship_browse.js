// Dummy Internship Data (replace with actual data from backend later)
const allInternships = [
    {
        id: '1',
        title: 'Software Development Intern',
        company: 'Tech Innovators Inc.',
        location: 'Bangalore',
        stipend: 15000,
        duration: '3 Months',
        durationCategory: '1-3',
        description: 'Develop and maintain web applications using modern technologies like React and Node.js.',
        skills: ['JavaScript', 'React', 'Node.js', 'Express'],
        sector: 'IT',
        matched: false
    },
    {
        id: '2',
        title: 'Marketing Intern',
        company: 'Global Connect Marketing',
        location: 'Mumbai',
        stipend: 10000,
        duration: '6 Months',
        durationCategory: '3-6',
        description: 'Assist in digital marketing campaigns, content creation, and social media management.',
        skills: ['Social Media', 'Content Creation', 'SEO', 'SEM'],
        sector: 'Marketing',
        matched: false
    },
    {
        id: '3',
        title: 'Data Analyst Intern',
        company: 'Data Insights Co.',
        location: 'Hyderabad',
        stipend: 18000,
        duration: '4 Months',
        durationCategory: '3-6',
        description: 'Help analyze large datasets to uncover trends and insights using Python and SQL.',
        skills: ['Python', 'SQL', 'Excel', 'Data Visualization'],
        sector: 'IT',
        matched: true // Example of a matched internship
    },
    {
        id: '4',
        title: 'UI/UX Design Intern',
        company: 'Creative Solutions Agency',
        location: 'Delhi',
        stipend: 12000,
        duration: '3 Months',
        durationCategory: '1-3',
        description: 'Design user interfaces and user experiences for web and mobile applications using Figma.',
        skills: ['Figma', 'Sketch', 'Wireframing', 'Prototyping'],
        sector: 'Design',
        matched: false
    },
    {
        id: '5',
        title: 'Financial Planning Intern',
        company: 'Wealth Management Group',
        location: 'Mumbai',
        stipend: 8000,
        duration: '6 Months',
        durationCategory: '3-6',
        description: 'Assist financial advisors with client portfolio analysis and market research.',
        skills: ['Finance', 'Excel', 'Market Research', 'Analysis'],
        sector: 'Finance',
        matched: false
    },
    {
        id: '6',
        title: 'Content Writing Intern',
        company: 'Digital Stories',
        location: 'Pune',
        stipend: 7000,
        duration: '2 Months',
        durationCategory: '1-3',
        description: 'Create engaging content for blogs, websites, and social media platforms.',
        skills: ['Writing', 'Editing', 'SEO', 'Grammar'],
        sector: 'Marketing',
        matched: true // Another matched internship
    },
    {
        id: '7',
        title: 'Java Developer Intern',
        company: 'Enterprise Solutions',
        location: 'Bangalore',
        stipend: 20000,
        duration: '6 Months',
        durationCategory: '3-6',
        description: 'Work on backend development using Java, Spring Boot, and databases.',
        skills: ['Java', 'Spring Boot', 'SQL', 'REST API'],
        sector: 'IT',
        matched: false
    }
];


// Function to render internship cards
function renderInternships(internshipsToRender) {
    const container = document.getElementById('internshipCardsContainer');
    container.innerHTML = ''; // Clear existing cards

    if (internshipsToRender.length === 0) {
        container.innerHTML = '<p style="text-align: center; width: 100%; color: #777;">No internships found matching your criteria.</p>';
        return;
    }

    internshipsToRender.forEach(internship => {
        const card = document.createElement('div');
        card.classList.add('internship-card');
        if (internship.matched) {
            card.classList.add('matched');
        }

        const skillsHtml = internship.skills.map(skill => `<span>${skill}</span>`).join('');

        card.innerHTML = `
            <h3>${internship.title}</h3>
            <p class="company">${internship.company}</p>
            <p class="location"><i class="fas fa-map-marker-alt"></i> ${internship.location}</p>
            <p class="stipend"><i class="fas fa-rupee-sign"></i> ${internship.stipend.toLocaleString()}/month</p>
            <p class="duration"><i class="fas fa-calendar-alt"></i> ${internship.duration}</p>
            <p class="description">${internship.description}</p>
            <div class="skills">${skillsHtml}</div>
            <button class="btn-primary apply-btn" data-internship-id="${internship.id}">Apply Now</button>
            <a href="internship_detail.html?id=${internship.id}" class="view-details-link">View Details</a>
        `;
        container.appendChild(card);
    });

    // Add event listeners to newly rendered apply buttons
    document.querySelectorAll('.apply-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const internshipId = event.target.dataset.internshipId;
            alert(`You have applied to internship ID: ${internshipId}! (This is a frontend demo)`);
            console.log(`Applied to internship ID: ${internshipId}`);
            // In a real application, this would trigger a backend call to submit the application
        });
    });
}

// Function to filter internships
function filterInternships() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const location = document.getElementById('locationFilter').value;
    const sector = document.getElementById('sectorFilter').value;
    const durationCategory = document.getElementById('durationFilter').value;
    const stipendRange = document.getElementById('stipendFilter').value;
    const matchedOnly = document.getElementById('matchedOnlyFilter').checked;

    let filtered = allInternships.filter(internship => {
        // Search term
        const matchesSearch =
            internship.title.toLowerCase().includes(searchTerm) ||
            internship.company.toLowerCase().includes(searchTerm) ||
            internship.skills.some(skill => skill.toLowerCase().includes(searchTerm)) ||
            internship.description.toLowerCase().includes(searchTerm);

        // Location filter
        const matchesLocation = location === '' || internship.location === location;

        // Sector filter
        const matchesSector = sector === '' || internship.sector === sector;

        // Duration filter
        const matchesDuration = durationCategory === '' || internship.durationCategory === durationCategory;

        // Stipend filter
        const matchesStipend = stipendRange === '' || (function() {
            const [minStr, maxStr] = stipendRange.split('-');
            const minStipend = parseInt(minStr);
            const maxStipend = maxStr ? parseInt(maxStr) : Infinity; // Handle '20000+' case
            return internship.stipend >= minStipend && internship.stipend <= maxStipend;
        })();

        // Matched Only filter
        const matchesMatchedOnly = !matchedOnly || internship.matched;

        return matchesSearch && matchesLocation && matchesSector && matchesDuration && matchesStipend && matchesMatchedOnly;
    });

    renderInternships(filtered);
}

// Event Listeners for Filters and Search
document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the internship_browse.html page
    if (window.location.pathname.includes('internship_browse.html')) {
        renderInternships(allInternships); // Initial render of all internships

        const searchButton = document.getElementById('searchButton');
        const searchInput = document.getElementById('searchInput');
        const locationFilter = document.getElementById('locationFilter');
        const sectorFilter = document.getElementById('sectorFilter');
        const durationFilter = document.getElementById('durationFilter');
        const stipendFilter = document.getElementById('stipendFilter');
        const matchedOnlyFilter = document.getElementById('matchedOnlyFilter');
        const clearFiltersButton = document.getElementById('clearFiltersButton');

        searchButton.addEventListener('click', filterInternships);
        searchInput.addEventListener('keyup', (event) => {
            if (event.key === 'Enter') {
                filterInternships();
            }
        });
        locationFilter.addEventListener('change', filterInternships);
        sectorFilter.addEventListener('change', filterInternships);
        durationFilter.addEventListener('change', filterInternships);
        stipendFilter.addEventListener('change', filterInternships);
        matchedOnlyFilter.addEventListener('change', filterInternships);

        clearFiltersButton.addEventListener('click', () => {
            searchInput.value = '';
            locationFilter.value = '';
            sectorFilter.value = '';
            durationFilter.value = '';
            stipendFilter.value = '';
            matchedOnlyFilter.checked = false;
            filterInternships(); // Re-render with all filters cleared
        });
    }
});