// profile.js

document.addEventListener('DOMContentLoaded', () => {
    // Accordion Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling; // Get the accordion-content sibling
            header.classList.toggle('active');
            content.classList.toggle('active');

            // If you only want one accordion open at a time, uncomment this:
            /*
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header && otherHeader.classList.contains('active')) {
                    otherHeader.classList.remove('active');
                    otherHeader.nextElementSibling.classList.remove('active');
                }
            });
            */
        });
    });

    // Form Submission Logics (Frontend only for now)
    const forms = document.querySelectorAll('.profile-accordion form');
    forms.forEach(form => {
        form.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent actual form submission
            const formData = new FormData(form);
            const data = {};
            for (let [key, value] of formData.entries()) {
                // Handle multi-selects specially
                if (form.querySelector(`[name="${key}"]`) && form.querySelector(`[name="${key}"]`).multiple) {
                    if (!data[key]) {
                        data[key] = [];
                    }
                    data[key].push(value);
                } else {
                    data[key] = value;
                }
            }
            console.log(`Form "${form.id}" submitted:`, data);
            alert(`"${form.id}" data saved! (Check console for details)`);

            // Specific logic for resume upload to update filename display
            if (form.id === 'resumeUploadForm') {
                const resumeFile = document.getElementById('resumeFile').files[0];
                if (resumeFile) {
                    document.getElementById('currentResumeFileName').textContent = resumeFile.name;
                } else {
                    document.getElementById('currentResumeFileName').textContent = 'No file uploaded';
                }
            }
        });
    });

    // Resume Remove Button
    const removeResumeBtn = document.getElementById('removeResumeBtn');
    if (removeResumeBtn) {
        removeResumeBtn.addEventListener('click', () => {
            console.log("Removing current resume.");
            document.getElementById('currentResumeFileName').textContent = 'No file uploaded';
            document.getElementById('resumeFile').value = ''; // Clear the file input
            alert("Current resume removed!");
        });
    }


    // Past Internships - Add/Edit/Delete Logic (more complex, simplified for frontend)
    const addInternshipBtn = document.getElementById('addInternshipBtn');
    const addEditInternshipForm = document.getElementById('addEditInternshipForm');
    const cancelInternshipEdit = document.getElementById('cancelInternshipEdit');
    const pastInternshipList = document.getElementById('pastInternshipList');

    let editingInternshipEntry = null; // To keep track if we are editing an existing one

    addInternshipBtn.addEventListener('click', () => {
        addEditInternshipForm.style.display = 'block';
        addEditInternshipForm.reset(); // Clear form fields
        editingInternshipEntry = null; // Not editing existing, so reset
        // Open the 'Past Internship Participation' accordion if it's not already
        const pastInternshipsHeader = document.getElementById('pastInternshipsHeader');
        if (!pastInternshipsHeader.classList.contains('active')) {
            pastInternshipsHeader.click();
        }
    });

    cancelInternshipEdit.addEventListener('click', () => {
        addEditInternshipForm.style.display = 'none';
    });

    addEditInternshipForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const company = document.getElementById('internCompany').value;
        const role = document.getElementById('internRole').value;
        const duration = document.getElementById('internDuration').value;
        const description = document.getElementById('internDescription').value;

        const newEntryHTML = `
            <h4>${role} at ${company}</h4>
            <p><strong>Duration:</strong> ${duration}</p>
            <p><strong>Description:</strong> ${description}</p>
            <button type="button" class="btn btn-sm btn-secondary edit-internship">Edit</button>
            <button type="button" class="btn btn-sm btn-danger delete-internship">Delete</button>
        `;

        if (editingInternshipEntry) {
            // Edit existing
            editingInternshipEntry.innerHTML = newEntryHTML;
            alert(`Internship for ${company} updated!`);
            console.log("Updated Internship:", { company, role, duration, description });
        } else {
            // Add new
            const newEntryDiv = document.createElement('div');
            newEntryDiv.classList.add('internship-entry');
            newEntryDiv.innerHTML = newEntryHTML;
            pastInternshipList.appendChild(newEntryDiv);
            alert(`New internship for ${company} added!`);
            console.log("Added New Internship:", { company, role, duration, description });
        }

        // Re-attach event listeners for new/updated entries
        attachInternshipEntryListeners(pastInternshipList);
        addEditInternshipForm.style.display = 'none';
    });

    // Function to attach/re-attach listeners for edit/delete buttons
    function attachInternshipEntryListeners(container) {
        container.querySelectorAll('.edit-internship').forEach(button => {
            button.onclick = (e) => {
                const entryDiv = e.target.closest('.internship-entry');
                editingInternshipEntry = entryDiv; // Set the entry being edited

                // Populate form with current data (simplified as we parse from innerHTML)
                document.getElementById('internCompany').value = entryDiv.querySelector('h4').textContent.split(' at ')[1] || '';
                document.getElementById('internRole').value = entryDiv.querySelector('h4').textContent.split(' at ')[0] || '';
                document.getElementById('internDuration').value = entryDiv.querySelector('p:nth-of-type(1) strong').nextSibling.textContent.trim();
                document.getElementById('internDescription').value = entryDiv.querySelector('p:nth-of-type(2)').textContent.replace('Description:', '').trim();

                addEditInternshipForm.style.display = 'block';
                 const pastInternshipsHeader = document.getElementById('pastInternshipsHeader');
                if (!pastInternshipsHeader.classList.contains('active')) {
                    pastInternshipsHeader.click(); // Open accordion
                }
            };
        });

        container.querySelectorAll('.delete-internship').forEach(button => {
            button.onclick = (e) => {
                if (confirm("Are you sure you want to delete this internship entry?")) {
                    const entryDiv = e.target.closest('.internship-entry');
                    console.log("Deleting Internship:", entryDiv.querySelector('h4').textContent);
                    entryDiv.remove();
                    alert("Internship entry deleted!");
                }
            };
        });
    }

    // Attach listeners for initial entries
    attachInternshipEntryListeners(pastInternshipList);
});