// Appointment Booking System
let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');

// Load hospitals for dropdown
function loadHospitals() {
    const hospitalSelect = document.getElementById('hospitalName');
    if (!hospitalSelect) return;
    
    // Clear existing options
    hospitalSelect.innerHTML = '<option value="">Select Hospital</option>';
    
    // Try to load hospitals from hospitals.js or use static list
    let hospitals = [];
    
    if (typeof hospitalsData !== 'undefined' && Array.isArray(hospitalsData)) {
        hospitals = hospitalsData;
    } else {
        // Static fallback list
        hospitals = [
        { id: 1, name: "AIIMS Delhi" },
        { id: 2, name: "Safdarjung Hospital" },
        { id: 3, name: "Sir Ganga Ram Hospital" },
        { id: 4, name: "Apollo Hospital" },
        { id: 5, name: "Max Super Speciality Hospital" },
        { id: 6, name: "Fortis Healthcare" },
        { id: 7, name: "BLK Super Speciality Hospital" },
        { id: 8, name: "Indraprastha Apollo Hospital" },
        { id: 9, name: "Ram Manohar Lohia Hospital" },
        { id: 10, name: "Lok Nayak Hospital" },
        { id: 11, name: "Delhi Heart & Lung Institute" },
        { id: 12, name: "Dharamshila Narayana Hospital" },
        { id: 13, name: "Medanta The Medicity" },
        { id: 14, name: "Batra Hospital" },
        { id: 15, name: "Jaipur Golden Hospital" },
        { id: 16, name: "Moolchand Hospital" },
        { id: 17, name: "Max Hospital Saket" },
        { id: 18, name: "Fortis Escorts Heart Institute" },
        { id: 19, name: "Pushpawati Singhania Hospital" },
        { id: 20, name: "Venkateshwar Hospital" },
        { id: 21, name: "Shanti Mukand Hospital" },
        { id: 22, name: "Holy Family Hospital" },
        { id: 23, name: "St. Stephen's Hospital" },
        { id: 24, name: "Metro Hospital" },
        { id: 25, name: "Yashoda Super Speciality Hospital" },
        { id: 26, name: "Saket City Hospital" },
        { id: 27, name: "Paras Hospital" },
        { id: 28, name: "Action Balaji Hospital" },
        { id: 29, name: "Maharaja Agrasen Hospital" },
        { id: 30, name: "Sitaram Bhartia Institute" }
    ];
    
    hospitals.forEach(hospital => {
        const option = document.createElement('option');
        option.value = hospital.name;
        option.textContent = hospital.name;
        option.setAttribute('data-id', hospital.id);
        hospitalSelect.appendChild(option);
    });
    
    // Check if hospital was pre-selected from hospitals page
    const selectedHospital = sessionStorage.getItem('selectedHospital');
    if (selectedHospital) {
        try {
            const hospital = JSON.parse(selectedHospital);
            hospitalSelect.value = hospital.name;
            loadHospitalDepartments();
            sessionStorage.removeItem('selectedHospital');
        } catch (e) {
            console.error('Error parsing selected hospital:', e);
        }
    }
}

// Load hospital departments
function loadHospitalDepartments() {
    const departmentSelect = document.getElementById('department');
    const specialtySelect = document.getElementById('specialty');
    const hospitalName = document.getElementById('hospitalName').value;
    
    if (!hospitalName) {
        departmentSelect.innerHTML = '<option value="">Select Department</option>';
        specialtySelect.innerHTML = '<option value="">Select Specialty</option>';
        return;
    }
    
    // Common departments
    const departments = [
        'Cardiology',
        'Neurology',
        'Orthopedics',
        'Pediatrics',
        'Gynecology',
        'Oncology',
        'General Medicine',
        'Surgery',
        'Emergency',
        'Dermatology',
        'Ophthalmology',
        'ENT',
        'Urology',
        'Gastroenterology'
    ];
    
    // Common specialties based on department
    const specialties = {
        'Cardiology': ['Heart Failure', 'Arrhythmia', 'Coronary Artery Disease', 'Heart Valve Disease'],
        'Neurology': ['Epilepsy', 'Stroke', 'Migraine', 'Parkinson\'s Disease'],
        'Orthopedics': ['Fracture', 'Arthritis', 'Sports Injury', 'Joint Replacement'],
        'Pediatrics': ['Child Health', 'Vaccination', 'Growth Issues', 'Child Development'],
        'Gynecology': ['Pregnancy', 'Menstrual Issues', 'PCOS', 'Menopause'],
        'Oncology': ['Cancer Treatment', 'Chemotherapy', 'Radiation Therapy', 'Cancer Screening'],
        'General Medicine': ['Fever', 'Cold & Cough', 'Diabetes', 'Hypertension'],
        'Surgery': ['General Surgery', 'Laparoscopic Surgery', 'Minimal Invasive Surgery'],
        'Emergency': ['Emergency Care', 'Trauma', 'Accident'],
        'Dermatology': ['Skin Diseases', 'Acne', 'Hair Loss', 'Allergies'],
        'Ophthalmology': ['Eye Examination', 'Cataract', 'Glaucoma', 'Retinal Issues'],
        'ENT': ['Ear Problems', 'Nose Issues', 'Throat Problems', 'Hearing Loss'],
        'Urology': ['Kidney Stones', 'Urinary Issues', 'Prostate Problems'],
        'Gastroenterology': ['Digestive Issues', 'Liver Problems', 'Stomach Disorders']
    };
    
    departmentSelect.innerHTML = '<option value="">Select Department</option>';
    departments.forEach(dept => {
        const option = document.createElement('option');
        option.value = dept;
        option.textContent = dept;
        departmentSelect.appendChild(option);
    });
    
    // Update specialties when department changes
    departmentSelect.addEventListener('change', function() {
        const dept = this.value;
        specialtySelect.innerHTML = '<option value="">Select Specialty</option>';
        
        if (specialties[dept]) {
            specialties[dept].forEach(spec => {
                const option = document.createElement('option');
                option.value = spec;
                option.textContent = spec;
                specialtySelect.appendChild(option);
            });
        }
    });
}

// Set minimum date to today
function setMinDate() {
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
}

// Submit Appointment
function submitAppointment(event) {
    event.preventDefault();
    
    // Check login status directly from localStorage
    const userLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!userLoggedIn) {
        if (typeof showNotification === 'function') {
            showNotification('Please login first to book an appointment.', 'warning');
        } else {
            alert('Please login first to book an appointment.');
        }
        if (typeof openLoginModal === 'function') {
            openLoginModal();
        }
        return;
    }
    
    // Get form data
    const formData = {
        appointmentId: 'APT' + Date.now(),
        patientName: document.getElementById('patientName').value,
        patientAge: document.getElementById('patientAge').value,
        patientGender: document.getElementById('patientGender').value,
        patientPhone: document.getElementById('patientPhone').value,
        patientAddress: document.getElementById('patientAddress').value,
        hospitalName: document.getElementById('hospitalName').value,
        department: document.getElementById('department').value,
        specialty: document.getElementById('specialty').value,
        appointmentDate: document.getElementById('appointmentDate').value,
        appointmentTime: document.getElementById('appointmentTime').value,
        healthScheme: document.getElementById('healthScheme').value,
        symptoms: document.getElementById('symptoms').value,
        emergencyName: document.getElementById('emergencyName').value,
        emergencyPhone: document.getElementById('emergencyPhone').value,
        bookingDate: new Date().toISOString(),
        status: 'Confirmed',
        userEmail: localStorage.getItem('userEmail') || ''
    };
    
    // Add to appointments
    appointments.push(formData);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    
    // Show success modal
    showSuccessModal(formData);
    
    // Reset form
    document.getElementById('appointmentForm').reset();
}

// Show Success Modal
function showSuccessModal(appointmentData) {
    const modal = document.getElementById('successModal');
    const detailsDiv = document.getElementById('appointmentDetails');
    
    const formattedDate = new Date(appointmentData.appointmentDate).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    detailsDiv.innerHTML = `
        <div class="appointment-detail-item">
            <strong>Appointment ID:</strong> ${appointmentData.appointmentId}
        </div>
        <div class="appointment-detail-item">
            <strong>Patient Name:</strong> ${appointmentData.patientName}
        </div>
        <div class="appointment-detail-item">
            <strong>Hospital:</strong> ${appointmentData.hospitalName}
        </div>
        <div class="appointment-detail-item">
            <strong>Department:</strong> ${appointmentData.department}
        </div>
        <div class="appointment-detail-item">
            <strong>Date:</strong> ${formattedDate}
        </div>
        <div class="appointment-detail-item">
            <strong>Time:</strong> ${appointmentData.appointmentTime}
        </div>
        <div class="appointment-detail-item">
            <strong>Status:</strong> <span class="status-badge status-confirmed">${appointmentData.status}</span>
        </div>
    `;
    
    modal.style.display = 'flex';
}

// Close Success Modal
function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'none';
}

// Print Appointment
function printAppointment() {
    const details = document.getElementById('appointmentDetails').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Appointment Receipt</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .appointment-detail-item { margin: 10px 0; }
                    .status-badge { padding: 5px 10px; border-radius: 5px; }
                    .status-confirmed { background: #4CAF50; color: white; }
                </style>
            </head>
            <body>
                <h2>Appointment Receipt</h2>
                ${details}
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Check login status and show appropriate content
function checkLoginStatus() {
    // Check login status from localStorage directly to avoid dependency issues
    const userLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const loginRequiredMessage = document.getElementById('loginRequiredMessage');
    const appointmentFormContainer = document.getElementById('appointmentFormContainer');
    
    console.log('checkLoginStatus called - userLoggedIn:', userLoggedIn);
    console.log('loginRequiredMessage:', loginRequiredMessage);
    console.log('appointmentFormContainer:', appointmentFormContainer);
    
    if (userLoggedIn) {
        // Hide login required message
        if (loginRequiredMessage) {
            loginRequiredMessage.style.display = 'none';
            console.log('Hidden login required message');
        }
        // Show appointment form
        if (appointmentFormContainer) {
            appointmentFormContainer.style.display = 'block';
            appointmentFormContainer.classList.add('show');
            // Force a reflow to trigger animation
            void appointmentFormContainer.offsetHeight;
            console.log('Showing appointment form - display:', appointmentFormContainer.style.display);
        } else {
            console.error('appointmentFormContainer not found!');
        }
    } else {
        // Show login required message
        if (loginRequiredMessage) {
            loginRequiredMessage.style.display = 'block';
        }
        // Hide appointment form
        if (appointmentFormContainer) {
            appointmentFormContainer.style.display = 'none';
            appointmentFormContainer.classList.remove('show');
        }
    }
}

// Update login status after successful login
function updateAppointmentPageAfterLogin() {
    console.log('Updating appointment page after login'); // Debug log
    checkLoginStatus();
    if (typeof updateLoginUI === 'function') {
        updateLoginUI();
    }
}

// Make function globally accessible IMMEDIATELY
window.checkLoginStatus = checkLoginStatus;
window.updateAppointmentPageAfterLogin = updateAppointmentPageAfterLogin;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOMContentLoaded - Initializing appointment page');
    
    // First check login status immediately
    checkLoginStatus();
    
    // Then set up the rest
    setMinDate();
    loadHospitals();
    
    // Update login UI if function exists
    if (typeof updateLoginUI === 'function') {
        updateLoginUI();
    } else {
        console.warn('updateLoginUI function not found');
    }
    
    // Listen for login status changes (works across tabs)
    window.addEventListener('storage', function(e) {
        if (e.key === 'isLoggedIn') {
            console.log('Storage event detected for isLoggedIn');
            checkLoginStatus();
        }
    });
    
    // Listen for custom login event (works on same page)
    window.addEventListener('userLoggedIn', function() {
        console.log('userLoggedIn event received - checking status');
        setTimeout(function() {
            checkLoginStatus();
        }, 10);
        setTimeout(function() {
            checkLoginStatus();
        }, 100);
        setTimeout(function() {
            checkLoginStatus();
        }, 300);
    });
    
    // Listen for logout event
    window.addEventListener('userLoggedOut', function() {
        console.log('userLoggedOut event received');
        checkLoginStatus();
    });
    
    // Poll for login status changes (fallback) - check every 200ms
    let lastLoginStatus = localStorage.getItem('isLoggedIn');
    setInterval(function() {
        const currentLoginStatus = localStorage.getItem('isLoggedIn');
        if (currentLoginStatus !== lastLoginStatus) {
            console.log('Login status changed from', lastLoginStatus, 'to', currentLoginStatus);
            lastLoginStatus = currentLoginStatus;
            checkLoginStatus();
        }
    }, 200);
    
    // Also check login status after delays to ensure all scripts are loaded
    setTimeout(checkLoginStatus, 100);
    setTimeout(checkLoginStatus, 300);
    setTimeout(checkLoginStatus, 500);
    setTimeout(checkLoginStatus, 1000);
    
    console.log('Appointment page initialization complete');
});

