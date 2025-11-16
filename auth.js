// Authentication System
const LOGIN_CREDENTIALS = {
    email: 'team8seproject@gmail.com',
    password: 'saurabh@team8'
};

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// Get current user email
function getCurrentUser() {
    return localStorage.getItem('userEmail') || '';
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');
    
    // Validate credentials
    if (email === LOGIN_CREDENTIALS.email && password === LOGIN_CREDENTIALS.password) {
        // Set login state
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        
        // Close modal
        closeLoginModal();
        
        // Update UI
        updateLoginUI();
        
        // Also trigger a custom event for login
        window.dispatchEvent(new CustomEvent('userLoggedIn'));
        
        // Force check login status on appointment page immediately
        // Check multiple times to ensure it works
        setTimeout(() => {
            if (window.checkLoginStatus) {
                window.checkLoginStatus();
            }
        }, 10);
        
        setTimeout(() => {
            if (window.checkLoginStatus) {
                window.checkLoginStatus();
            }
            if (window.updateAppointmentPageAfterLogin) {
                window.updateAppointmentPageAfterLogin();
            }
        }, 100);
        
        setTimeout(() => {
            if (window.checkLoginStatus) {
                window.checkLoginStatus();
            }
        }, 300);
        
        // Also check if we're on appointment page and directly update
        if (window.location.pathname.includes('appointment.html') || window.location.hash === '#appointment') {
            const appointmentFormContainer = document.getElementById('appointmentFormContainer');
            const loginRequiredMessage = document.getElementById('loginRequiredMessage');
            
            if (appointmentFormContainer) {
                appointmentFormContainer.style.display = 'block';
                appointmentFormContainer.classList.add('show');
            }
            if (loginRequiredMessage) {
                loginRequiredMessage.style.display = 'none';
            }
        }
        
        // Show success message
        showNotification('Login successful! Welcome back.', 'success');
        
        // Clear form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.reset();
        }
    } else {
        // Show error
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'Invalid email or password. Please try again.';
        errorDiv.style.animation = 'shake 0.5s';
        
        setTimeout(() => {
            errorDiv.style.animation = '';
        }, 500);
    }
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        updateLoginUI();
        
        // Update appointment page if open
        if (typeof checkLoginStatus === 'function') {
            checkLoginStatus();
        }
        
        // Trigger logout event
        window.dispatchEvent(new CustomEvent('userLoggedOut'));
        
        showNotification('You have been logged out successfully.', 'info');
    }
}

// Open Login Modal
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Focus on email input
        setTimeout(() => {
            document.getElementById('loginEmail').focus();
        }, 100);
    }
}

// Close Login Modal
function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        
        // Clear form and errors
        document.getElementById('loginForm').reset();
        const errorDiv = document.getElementById('loginError');
        if (errorDiv) {
            errorDiv.style.display = 'none';
            errorDiv.textContent = '';
        }
    }
}

// Update Login UI
function updateLoginUI() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userEmail = localStorage.getItem('userEmail') || '';
    
    const loginMenuItem = document.getElementById('loginMenuItem');
    const registerMenuItem = document.getElementById('registerMenuItem');
    const userMenuItem = document.getElementById('userMenuItem');
    const userEmailSpan = document.getElementById('userEmail');
    
    if (loginMenuItem && userMenuItem) {
        if (isLoggedIn) {
            loginMenuItem.style.display = 'none';
            if (registerMenuItem) registerMenuItem.style.display = 'none';
            userMenuItem.style.display = 'block';
            if (userEmailSpan) {
                userEmailSpan.textContent = userEmail;
            }
        } else {
            loginMenuItem.style.display = 'block';
            if (registerMenuItem) registerMenuItem.style.display = 'block';
            userMenuItem.style.display = 'none';
        }
    }
}

// Check login before booking
function checkLoginBeforeBooking(callback) {
    if (isLoggedIn()) {
        callback();
    } else {
        showNotification('Please login first to book an appointment.', 'warning');
        setTimeout(() => {
            openLoginModal();
        }, 500);
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target === modal) {
        closeLoginModal();
    }
});

// Close modal on ESC key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeLoginModal();
        closeRegisterModal();
    }
});

// Registration Functions
function openRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        // Reset to patient tab
        switchRegisterTab('patient');
    }
}

function closeRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        // Clear forms and errors
        const patientForm = document.getElementById('patientForm');
        const hospitalForm = document.getElementById('hospitalForm');
        if (patientForm) patientForm.reset();
        if (hospitalForm) hospitalForm.reset();
        
        const patientError = document.getElementById('patientRegisterError');
        const hospitalError = document.getElementById('hospitalRegisterError');
        if (patientError) {
            patientError.style.display = 'none';
            patientError.textContent = '';
        }
        if (hospitalError) {
            hospitalError.style.display = 'none';
            hospitalError.textContent = '';
        }
    }
}

function switchRegisterTab(tab) {
    const patientForm = document.getElementById('patientRegisterForm');
    const hospitalForm = document.getElementById('hospitalRegisterForm');
    const tabButtons = document.querySelectorAll('.register-tab-btn');
    
    tabButtons.forEach(btn => btn.classList.remove('active'));
    
    if (tab === 'patient') {
        if (patientForm) patientForm.classList.add('active');
        if (hospitalForm) hospitalForm.classList.remove('active');
        tabButtons[0].classList.add('active');
    } else {
        if (patientForm) patientForm.classList.remove('active');
        if (hospitalForm) hospitalForm.classList.add('active');
        tabButtons[1].classList.add('active');
    }
}

function handlePatientRegistration(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const errorDiv = document.getElementById('patientRegisterError');
    
    // Validate passwords match
    if (password !== confirmPassword) {
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'Passwords do not match. Please try again.';
        errorDiv.style.animation = 'shake 0.5s';
        setTimeout(() => {
            errorDiv.style.animation = '';
        }, 500);
        return;
    }
    
    // Validate password length
    if (password.length < 6) {
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'Password must be at least 6 characters long.';
        errorDiv.style.animation = 'shake 0.5s';
        setTimeout(() => {
            errorDiv.style.animation = '';
        }, 500);
        return;
    }
    
    // Get all form data
    const patientData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        dob: formData.get('dob'),
        gender: formData.get('gender'),
        aadhar: formData.get('aadhar'),
        address: formData.get('address'),
        city: formData.get('city'),
        state: formData.get('state'),
        pincode: formData.get('pincode'),
        password: password,
        type: 'patient'
    };
    
    // Store in localStorage (in a real app, this would be sent to a server)
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // Check if email already exists
    if (users.some(user => user.email === patientData.email)) {
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'This email is already registered. Please use a different email or login.';
        errorDiv.style.animation = 'shake 0.5s';
        setTimeout(() => {
            errorDiv.style.animation = '';
        }, 500);
        return;
    }
    
    // Add user to list
    users.push(patientData);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    
    // Show success message
    showNotification('Registration successful! You can now login with your credentials.', 'success');
    
    // Close modal and open login
    closeRegisterModal();
    setTimeout(() => {
        openLoginModal();
        // Pre-fill email
        document.getElementById('loginEmail').value = patientData.email;
    }, 300);
}

function handleHospitalRegistration(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const errorDiv = document.getElementById('hospitalRegisterError');
    
    // Validate passwords match
    if (password !== confirmPassword) {
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'Passwords do not match. Please try again.';
        errorDiv.style.animation = 'shake 0.5s';
        setTimeout(() => {
            errorDiv.style.animation = '';
        }, 500);
        return;
    }
    
    // Validate password length
    if (password.length < 6) {
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'Password must be at least 6 characters long.';
        errorDiv.style.animation = 'shake 0.5s';
        setTimeout(() => {
            errorDiv.style.animation = '';
        }, 500);
        return;
    }
    
    // Get selected specialties
    const specialties = [];
    form.querySelectorAll('input[name="specialties"]:checked').forEach(checkbox => {
        specialties.push(checkbox.value);
    });
    
    // Get selected schemes
    const schemes = [];
    form.querySelectorAll('input[name="schemes"]:checked').forEach(checkbox => {
        schemes.push(checkbox.value);
    });
    
    // Validate specialties and schemes
    if (specialties.length === 0) {
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'Please select at least one specialty.';
        errorDiv.style.animation = 'shake 0.5s';
        setTimeout(() => {
            errorDiv.style.animation = '';
        }, 500);
        return;
    }
    
    if (schemes.length === 0) {
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'Please select at least one health scheme.';
        errorDiv.style.animation = 'shake 0.5s';
        setTimeout(() => {
            errorDiv.style.animation = '';
        }, 500);
        return;
    }
    
    // Get all form data
    const hospitalData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        regNumber: formData.get('regNumber'),
        type: formData.get('type'),
        address: formData.get('address'),
        locality: formData.get('locality'),
        city: formData.get('city'),
        pincode: formData.get('pincode'),
        specialties: specialties,
        schemes: schemes,
        password: password,
        userType: 'hospital'
    };
    
    // Store in localStorage (in a real app, this would be sent to a server)
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // Check if email already exists
    if (users.some(user => user.email === hospitalData.email)) {
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'This email is already registered. Please use a different email or login.';
        errorDiv.style.animation = 'shake 0.5s';
        setTimeout(() => {
            errorDiv.style.animation = '';
        }, 500);
        return;
    }
    
    // Add hospital to list
    users.push(hospitalData);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    
    // Show success message
    showNotification('Hospital registration successful! Your registration is pending approval.', 'success');
    
    // Close modal
    closeRegisterModal();
}

// Close register modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('registerModal');
    if (event.target === modal) {
        closeRegisterModal();
    }
});

// Update register button visibility
function updateRegisterUI() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const registerMenuItem = document.getElementById('registerMenuItem');
    
    if (registerMenuItem) {
        if (isLoggedIn) {
            registerMenuItem.style.display = 'none';
        } else {
            registerMenuItem.style.display = 'block';
        }
    }
}

// Initialize UI on page load
document.addEventListener('DOMContentLoaded', function() {
    updateLoginUI();
    updateRegisterUI();
});

