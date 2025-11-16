// Hospital Data - 30 Delhi Hospitals
const hospitalsData = [
    {
        id: 1,
        name: "AIIMS Delhi",
        locality: "New Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ECHS"],
        specialties: ["Cardiology", "Neurology", "Oncology"],
        address: "Ansari Nagar, New Delhi",
        bookingLink: "https://www.aiims.edu/onlineappointments.html"
    },
    {
        id: 2,
        name: "Safdarjung Hospital",
        locality: "South Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ESI"],
        specialties: ["General Medicine", "Surgery", "Pediatrics"],
        address: "Safdarjung Enclave, New Delhi"
    },
    {
        id: 3,
        name: "Sir Ganga Ram Hospital",
        locality: "Central Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "State Scheme"],
        specialties: ["Cardiology", "Orthopedics", "Gynecology"],
        address: "Rajinder Nagar, New Delhi",
        bookingLink: "https://www.sgrh.com/appointments"
    },
    {
        id: 4,
        name: "Apollo Hospital",
        locality: "South Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ESI", "ECHS"],
        specialties: ["Cardiology", "Neurology", "Oncology"],
        address: "Sarita Vihar, New Delhi",
        bookingLink: "https://www.apollohospitals.com/book-appointment"
    },
    {
        id: 5,
        name: "Max Super Speciality Hospital",
        locality: "East Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "State Scheme"],
        specialties: ["Cardiology", "Oncology", "Orthopedics"],
        address: "Patparganj, New Delhi",
        bookingLink: "https://www.maxhealthcare.in/book-appointment"
    },
    {
        id: 6,
        name: "Fortis Healthcare",
        locality: "South Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ECHS"],
        specialties: ["Cardiology", "Neurology", "Surgery"],
        address: "Vasant Kunj, New Delhi",
        bookingLink: "https://www.fortishealthcare.com/book-appointment"
    },
    {
        id: 7,
        name: "BLK Super Speciality Hospital",
        locality: "Central Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ESI"],
        specialties: ["Cardiology", "Oncology", "Transplant"],
        address: "Pusa Road, New Delhi",
        bookingLink: "https://www.blkhospital.com/book-appointment"
    },
    {
        id: 8,
        name: "Indraprastha Apollo Hospital",
        locality: "New Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ECHS", "State Scheme"],
        specialties: ["Cardiology", "Neurology", "Oncology"],
        address: "Sarita Vihar, New Delhi",
        bookingLink: "https://www.apollohospitals.com/book-appointment"
    },
    {
        id: 9,
        name: "Ram Manohar Lohia Hospital",
        locality: "Central Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ESI"],
        specialties: ["General Medicine", "Surgery", "Pediatrics"],
        address: "Baba Kharak Singh Marg, New Delhi"
    },
    {
        id: 10,
        name: "Lok Nayak Hospital",
        locality: "Central Delhi",
        schemes: ["Ayushman Bharat", "ESI", "State Scheme"],
        specialties: ["General Medicine", "Surgery", "Emergency"],
        address: "Jawaharlal Nehru Marg, New Delhi"
    },
    {
        id: 11,
        name: "Delhi Heart & Lung Institute",
        locality: "West Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "State Scheme"],
        specialties: ["Cardiology", "Pulmonology", "Cardiac Surgery"],
        address: "Punjabi Bagh, New Delhi"
    },
    {
        id: 12,
        name: "Dharamshila Narayana Hospital",
        locality: "East Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "RSBY"],
        specialties: ["Oncology", "Radiation Therapy", "Hematology"],
        address: "Vasundhara Enclave, New Delhi",
        bookingLink: "https://www.dharamshilahospital.com/book-appointment"
    },
    {
        id: 13,
        name: "Medanta The Medicity",
        locality: "New Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ECHS"],
        specialties: ["Cardiology", "Neurology", "Oncology"],
        address: "Indira Gandhi International Airport, New Delhi",
        bookingLink: "https://www.medanta.org/book-appointment"
    },
    {
        id: 14,
        name: "Batra Hospital",
        locality: "South Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "State Scheme"],
        specialties: ["General Medicine", "Surgery", "Pediatrics"],
        address: "Tughlakabad Institutional Area, New Delhi"
    },
    {
        id: 15,
        name: "Jaipur Golden Hospital",
        locality: "North Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ESI"],
        specialties: ["General Medicine", "Orthopedics", "Gynecology"],
        address: "Rohini, New Delhi"
    },
    {
        id: 16,
        name: "Moolchand Hospital",
        locality: "South Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ECHS"],
        specialties: ["Cardiology", "Orthopedics", "Gynecology"],
        address: "Lajpat Nagar, New Delhi",
        bookingLink: "https://www.moolchandhealthcare.com/appointments"
    },
    {
        id: 17,
        name: "Max Hospital Saket",
        locality: "South Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "State Scheme"],
        specialties: ["Cardiology", "Neurology", "Oncology"],
        address: "Press Enclave Marg, Saket, New Delhi",
        bookingLink: "https://www.maxhealthcare.in/book-appointment"
    },
    {
        id: 18,
        name: "Fortis Escorts Heart Institute",
        locality: "South Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ECHS"],
        specialties: ["Cardiology", "Cardiac Surgery", "Vascular"],
        address: "Okhla Road, New Delhi",
        bookingLink: "https://www.fortishealthcare.com/book-appointment"
    },
    {
        id: 19,
        name: "Pushpawati Singhania Hospital",
        locality: "South Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ESI"],
        specialties: ["Gastroenterology", "Hepatology", "Transplant"],
        address: "Sheikh Sarai Phase II, New Delhi"
    },
    {
        id: 20,
        name: "Venkateshwar Hospital",
        locality: "Dwarka",
        schemes: ["Ayushman Bharat", "CGHS", "State Scheme"],
        specialties: ["General Medicine", "Orthopedics", "Pediatrics"],
        address: "Sector 18, Dwarka, New Delhi"
    },
    {
        id: 21,
        name: "Shanti Mukand Hospital",
        locality: "West Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ESI", "RSBY"],
        specialties: ["General Medicine", "Surgery", "Gynecology"],
        address: "Dayanand Marg, New Delhi"
    },
    {
        id: 22,
        name: "Holy Family Hospital",
        locality: "East Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "State Scheme"],
        specialties: ["General Medicine", "Pediatrics", "Gynecology"],
        address: "Okhla, New Delhi"
    },
    {
        id: 23,
        name: "St. Stephen's Hospital",
        locality: "Central Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ESI"],
        specialties: ["General Medicine", "Pediatrics", "Emergency"],
        address: "Tis Hazari, New Delhi"
    },
    {
        id: 24,
        name: "Metro Hospital",
        locality: "North Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "State Scheme"],
        specialties: ["Cardiology", "Orthopedics", "General Medicine"],
        address: "Preet Vihar, New Delhi"
    },
    {
        id: 25,
        name: "Yashoda Super Speciality Hospital",
        locality: "Dwarka",
        schemes: ["Ayushman Bharat", "CGHS", "ECHS"],
        specialties: ["Oncology", "Cardiology", "Neurology"],
        address: "Sector 12, Dwarka, New Delhi",
        bookingLink: "https://www.yashodahospital.com/appointments"
    },
    {
        id: 26,
        name: "Saket City Hospital",
        locality: "South Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ESI"],
        specialties: ["General Medicine", "Orthopedics", "Pediatrics"],
        address: "Saket, New Delhi"
    },
    {
        id: 27,
        name: "Paras Hospital",
        locality: "West Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "State Scheme", "RSBY"],
        specialties: ["General Medicine", "Surgery", "Cardiology"],
        address: "Sector 38, Gurugram Road, New Delhi"
    },
    {
        id: 28,
        name: "Action Balaji Hospital",
        locality: "North Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ESI"],
        specialties: ["General Medicine", "Orthopedics", "Gynecology"],
        address: "Pitampura, New Delhi"
    },
    {
        id: 29,
        name: "Maharaja Agrasen Hospital",
        locality: "West Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "State Scheme"],
        specialties: ["General Medicine", "Surgery", "Pediatrics"],
        address: "Punjabi Bagh, New Delhi"
    },
    {
        id: 30,
        name: "Sitaram Bhartia Institute",
        locality: "South Delhi",
        schemes: ["Ayushman Bharat", "CGHS", "ECHS"],
        specialties: ["General Medicine", "Pediatrics", "Gynecology"],
        address: "Qutab Institutional Area, New Delhi",
        bookingLink: "https://www.sitarambhartia.org/book-appointment"
    }
];

// Display hospitals
function displayHospitals(hospitals) {
    const hospitalsGrid = document.getElementById('hospitalsGrid');
    const noResults = document.getElementById('noResults');
    
    if (hospitals.length === 0) {
        hospitalsGrid.style.display = 'none';
        noResults.style.display = 'block';
        document.getElementById('resultCount').textContent = '0';
        return;
    }
    
    hospitalsGrid.style.display = 'grid';
    noResults.style.display = 'none';
    document.getElementById('resultCount').textContent = hospitals.length;
    
    hospitalsGrid.innerHTML = hospitals.map(hospital => `
        <div class="hospital-card" data-id="${hospital.id}">
            <div class="hospital-card-header">
                <div class="hospital-icon">
                    <i class="fas fa-hospital"></i>
                </div>
                <div class="hospital-name-address">
                    <h3 class="hospital-name">${hospital.name}</h3>
                    <p class="hospital-address">
                        <i class="fas fa-map-marker-alt"></i> ${hospital.address}
                    </p>
                </div>
            </div>
            
            <div class="hospital-locality">
                <i class="fas fa-location-dot"></i> ${hospital.locality}
            </div>
                
                <div class="hospital-specialties">
                <strong>Specialties:</strong>
                    <div class="specialty-tags">
                    ${hospital.specialties.map(spec => `<span class="specialty-tag">${spec}</span>`).join('')}
                    </div>
                </div>
                
                <div class="hospital-schemes">
                <strong>Accepted Schemes:</strong>
                    <div class="scheme-tags">
                    ${hospital.schemes.map(scheme => `
                        <span class="scheme-tag scheme-${scheme.toLowerCase().replace(/\s+/g, '-')}">${scheme}</span>
                    `).join('')}
                    </div>
                </div>
                
            <div class="booking-buttons">
                ${hospital.bookingLink ? `
                    <a href="${hospital.bookingLink}" target="_blank" rel="noopener noreferrer" class="book-online-btn">
                        <i class="fas fa-globe"></i> Book Online
                    </a>
                ` : ''}
                <button class="book-appointment-btn" onclick="bookAppointment(${hospital.id}, '${hospital.name}')">
                    <i class="fas fa-calendar-check"></i> Book Appointment
                </button>
            </div>
        </div>
    `).join('');
}

// Search Hospitals
function searchHospitals() {
    const searchTerm = document.getElementById('hospitalSearch').value.toLowerCase().trim();
    const schemeFilter = document.getElementById('schemeFilter').value;
    const localityFilter = document.getElementById('localityFilter').value;
    
    let filtered = hospitalsData.filter(hospital => {
        const matchesSearch = !searchTerm || 
            hospital.name.toLowerCase().includes(searchTerm) ||
            hospital.locality.toLowerCase().includes(searchTerm) ||
            hospital.address.toLowerCase().includes(searchTerm) ||
            hospital.specialties.some(spec => spec.toLowerCase().includes(searchTerm));
        
        const matchesScheme = schemeFilter === 'all' || hospital.schemes.includes(schemeFilter);
        const matchesLocality = localityFilter === 'all' || hospital.locality === localityFilter;
        
        return matchesSearch && matchesScheme && matchesLocality;
    });
    
    displayHospitals(filtered);
}

// Filter Hospitals
function filterHospitals() {
    searchHospitals();
}

// Clear Filters
function clearFilters() {
    document.getElementById('hospitalSearch').value = '';
    document.getElementById('schemeFilter').value = 'all';
    document.getElementById('localityFilter').value = 'all';
    displayHospitals(hospitalsData);
}

// Book Appointment
function bookAppointment(hospitalId, hospitalName) {
    // Check if user is logged in
    if (typeof isLoggedIn === 'function' && !isLoggedIn()) {
        if (typeof showNotification === 'function') {
            showNotification('Please login first to book an appointment.', 'warning');
        } else {
            alert('Please login first to book an appointment.');
        }
        setTimeout(() => {
            if (typeof openLoginModal === 'function') {
                openLoginModal();
            } else {
                window.location.href = 'appointment.html';
            }
        }, 500);
        return;
    }
    
    // Store hospital info in sessionStorage
    sessionStorage.setItem('selectedHospital', JSON.stringify({
        id: hospitalId,
        name: hospitalName
    }));
    
    // Redirect to appointment page
    if (typeof showNotification === 'function') {
        showNotification(`Redirecting to book appointment at ${hospitalName}...`, 'info');
    }
    window.location.href = 'appointment.html';
}

// Search on Enter key
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('hospitalSearch');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchHospitals();
            }
        });
        
        // Real-time search (optional - can be removed if too many results)
        searchInput.addEventListener('input', function() {
            // Debounce search for better performance
            clearTimeout(this.searchTimeout);
            this.searchTimeout = setTimeout(() => {
                searchHospitals();
            }, 300);
        });
    }
    
    // Initial display
    displayHospitals(hospitalsData);
    
    // Check for URL search parameter
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    if (searchQuery) {
        document.getElementById('hospitalSearch').value = searchQuery;
        searchHospitals();
    }
});

