/**
 * Blade & Fade - Barber Booking System
 * Interactive JavaScript functionality
 */

// ========================================
// Theme Toggle
// ========================================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-theme', 'dark');
}

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ========================================
// Booking Form State
// ========================================
const bookingState = {
    step: 1,
    service: null,
    servicePrice: 0,
    barber: null,
    date: null,
    time: null,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    notes: ''
};

const totalSteps = 5;

// ========================================
// Step Navigation
// ========================================
const formSteps = document.querySelectorAll('.form-step');
const progressSteps = document.querySelectorAll('.progress-step');

function showStep(stepNum) {
    // Hide all steps
    formSteps.forEach(step => step.classList.remove('active'));
    
    // Show current step
    const currentStep = document.querySelector(`.form-step[data-step="${stepNum}"]`);
    if (currentStep) {
        currentStep.classList.add('active');
    }
    
    // Update progress bar
    progressSteps.forEach((pStep, index) => {
        const stepIndex = index + 1;
        pStep.classList.remove('active', 'completed');
        if (stepIndex === stepNum) {
            pStep.classList.add('active');
        } else if (stepIndex < stepNum) {
            pStep.classList.add('completed');
        }
    });
    
    bookingState.step = stepNum;
    updateNextButtonState();
}

function nextStep() {
    if (bookingState.step < totalSteps) {
        showStep(bookingState.step + 1);
    }
}

function prevStep() {
    if (bookingState.step > 1) {
        showStep(bookingState.step - 1);
    }
}

// Next/Prev button event listeners
document.querySelectorAll('.next-step').forEach(btn => {
    btn.addEventListener('click', nextStep);
});

document.querySelectorAll('.prev-step').forEach(btn => {
    btn.addEventListener('click', prevStep);
});

// ========================================
// Step 1: Service Selection
// ========================================
const serviceInputs = document.querySelectorAll('input[name="service"]');
serviceInputs.forEach(input => {
    input.addEventListener('change', (e) => {
        bookingState.service = e.target.value;
        bookingState.servicePrice = parseInt(e.target.dataset.price);
        updateNextButtonState();
    });
});

// ========================================
// Step 2: Barber Selection
// ========================================
const barberInputs = document.querySelectorAll('input[name="barber"]');
barberInputs.forEach(input => {
    input.addEventListener('change', (e) => {
        bookingState.barber = e.target.value;
        updateNextButtonState();
    });
});

// ========================================
// Step 3: Calendar & Time Selection
// ========================================
const calendarGrid = document.getElementById('calendarGrid');
const calendarMonth = document.getElementById('calendarMonth');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const timeSlotsContainer = document.getElementById('timeSlots');

let currentDate = new Date();
let selectedDate = null;

const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM'
];

function generateCalendar(year, month) {
    // Clear existing days (keep headers)
    const dayHeaders = calendarGrid.querySelectorAll('.calendar-day-header');
    calendarGrid.innerHTML = '';
    dayHeaders.forEach(h => calendarGrid.appendChild(h));
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    calendarMonth.textContent = `${monthNames[month]} ${year}`;
    
    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = document.createElement('div');
        day.className = 'calendar-day other-month disabled';
        day.textContent = daysInPrevMonth - i;
        calendarGrid.appendChild(day);
    }
    
    // Current month days
    const today = new Date();
    for (let i = 1; i <= daysInMonth; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day';
        day.textContent = i;
        
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        
        // Disable past dates
        const checkDate = new Date(year, month, i);
        const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        
        if (checkDate < todayStart) {
            day.classList.add('disabled');
        } else {
            day.addEventListener('click', () => selectDate(dateStr, day));
        }
        
        // Mark today
        if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            day.classList.add('today');
        }
        
        // Mark selected
        if (bookingState.date === dateStr) {
            day.classList.add('selected');
        }
        
        calendarGrid.appendChild(day);
    }
    
    // Next month days to fill grid
    const totalCells = firstDay + daysInMonth;
    const remainingCells = 42 - totalCells; // 6 rows * 7 cols
    for (let i = 1; i <= remainingCells; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day other-month disabled';
        day.textContent = i;
        calendarGrid.appendChild(day);
    }
}

function selectDate(dateStr, dayElement) {
    // Remove previous selection
    document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
    dayElement.classList.add('selected');
    
    bookingState.date = dateStr;
    selectedDate = new Date(dateStr);
    
    // Generate time slots
    generateTimeSlots();
    updateNextButtonState();
}

function generateTimeSlots() {
    timeSlotsContainer.innerHTML = '<h4>Available Times</h4>';
    
    const grid = document.createElement('div');
    grid.className = 'time-slots-grid';
    
    // Randomly disable some slots to simulate availability
    const disabledSlots = new Set();
    while (disabledSlots.size < 6) {
        disabledSlots.add(Math.floor(Math.random() * timeSlots.length));
    }
    
    timeSlots.forEach((time, index) => {
        const slot = document.createElement('button');
        slot.type = 'button';
        slot.className = 'time-slot';
        slot.textContent = time;
        
        if (disabledSlots.has(index)) {
            slot.disabled = true;
            slot.style.opacity = '0.3';
            slot.style.cursor = 'not-allowed';
            slot.title = 'Unavailable';
        } else {
            slot.addEventListener('click', () => selectTime(time, slot));
        }
        
        if (bookingState.time === time) {
            slot.classList.add('selected');
        }
        
        grid.appendChild(slot);
    });
    
    timeSlotsContainer.appendChild(grid);
}

function selectTime(time, slotElement) {
    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    slotElement.classList.add('selected');
    bookingState.time = time;
    updateNextButtonState();
}

prevMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    generateCalendar(currentDate.getFullYear(), currentDate.getMonth());
});

nextMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    generateCalendar(currentDate.getFullYear(), currentDate.getMonth());
});

// Initialize calendar
generateCalendar(currentDate.getFullYear(), currentDate.getMonth());

// ========================================
// Step 4: Personal Details
// ========================================
const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const notesInput = document.getElementById('notes');

function validateDetails() {
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\d\s\-\(\)\+]{10,}$/;
    
    return firstName && lastName && emailRegex.test(email) && phoneRegex.test(phone);
}

[firstNameInput, lastNameInput, emailInput, phoneInput].forEach(input => {
    input.addEventListener('input', () => {
        bookingState.firstName = firstNameInput.value;
        bookingState.lastName = lastNameInput.value;
        bookingState.email = emailInput.value;
        bookingState.phone = phoneInput.value;
        bookingState.notes = notesInput.value;
        updateNextButtonState();
    });
});

// ========================================
// Update Next Button State
// ========================================
function updateNextButtonState() {
    const currentStepEl = document.querySelector(`.form-step[data-step="${bookingState.step}"]`);
    const nextBtn = currentStepEl?.querySelector('.next-step');
    
    if (!nextBtn) return;
    
    let canProceed = false;
    
    switch (bookingState.step) {
        case 1:
            canProceed = !!bookingState.service;
            break;
        case 2:
            canProceed = !!bookingState.barber;
            break;
        case 3:
            canProceed = !!bookingState.date && !!bookingState.time;
            break;
        case 4:
            canProceed = validateDetails();
            break;
        case 5:
            canProceed = true;
            break;
    }
    
    nextBtn.disabled = !canProceed;
}

// ========================================
// Step 5: Booking Summary
// ========================================
function generateSummary() {
    const summaryContainer = document.getElementById('bookingSummary');
    
    const serviceNames = {
        haircut: 'Precision Haircut',
        beard: 'Beard Sculpting',
        shave: 'Hot Towel Shave',
        combo: 'The Full Package'
    };
    
    const barberNames = {
        marcus: 'Marcus Johnson',
        diego: 'Diego Rodriguez',
        alex: 'Alex Chen',
        jordan: 'Jordan Smith'
    };
    
    const formattedDate = selectedDate ? selectedDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }) : '';
    
    summaryContainer.innerHTML = `
        <div class="summary-item">
            <span class="summary-label">Service</span>
            <span class="summary-value">${serviceNames[bookingState.service]}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Barber</span>
            <span class="summary-value">${barberNames[bookingState.barber]}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Date</span>
            <span class="summary-value">${formattedDate}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Time</span>
            <span class="summary-value">${bookingState.time}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Customer</span>
            <span class="summary-value">${bookingState.firstName} ${bookingState.lastName}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Contact</span>
            <span class="summary-value">${bookingState.email}</span>
        </div>
        ${bookingState.notes ? `
        <div class="summary-item">
            <span class="summary-label">Notes</span>
            <span class="summary-value">${bookingState.notes}</span>
        </div>
        ` : ''}
        <div class="summary-total">
            <span class="summary-label">Total</span>
            <span class="summary-value">₦${bookingState.servicePrice.toLocaleString()}</span>
        </div>
    `;
}

// When entering step 5, generate summary
const step5Observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target.classList.contains('active') && mutation.target.dataset.step === '5') {
            generateSummary();
        }
    });
});

const step5El = document.querySelector('.form-step[data-step="5"]');
if (step5El) {
    step5Observer.observe(step5El, { attributes: true, attributeFilter: ['class'] });
}

// ========================================
// Flutterwave Payment Integration
// ========================================
const payButton = document.getElementById('payButton');

// IMPORTANT: Replace this with your actual Flutterwave public key.
// Get your key from: https://dashboard.flutterwave.com/dashboard/settings/apis
// Test mode key format: FLWPUBK_TEST-xxxxxxxxxxxxxxxxxxxxxxxx-X
// Live mode key format: FLWPUBK-xxxxxxxxxxxxxxxxxxxxxxxx-X
const FLW_PUBLIC_KEY = 'FLWPUBK_TEST-d5ad41452d6fabd5c00bc6355bd97fb9-X';

function generateTxRef() {
    return 'BLADE-' + Date.now() + '-' + Math.floor(Math.random() * 1000000);
}

function showBookingSuccess() {
    formSteps.forEach(step => step.classList.remove('active'));
    const successStep = document.querySelector('.form-step[data-step="success"]');
    successStep.classList.add('active');

    const successDetails = document.getElementById('successDetails');
    const serviceNames = {
        haircut: 'Precision Haircut',
        beard: 'Beard Sculpting',
        shave: 'Hot Towel Shave',
        combo: 'The Full Package'
    };

    const barberNames = {
        marcus: 'Marcus Johnson',
        diego: 'Diego Rodriguez',
        alex: 'Alex Chen',
        jordan: 'Jordan Smith'
    };

    const formattedDate = selectedDate ? selectedDate.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    }) : '';

    successDetails.innerHTML = `
        <div class="success-details-item">
            <span>Service:</span>
            <span>${serviceNames[bookingState.service]}</span>
        </div>
        <div class="success-details-item">
            <span>Barber:</span>
            <span>${barberNames[bookingState.barber]}</span>
        </div>
        <div class="success-details-item">
            <span>Date:</span>
            <span>${formattedDate} at ${bookingState.time}</span>
        </div>
        <div class="success-details-item">
            <span>Total:</span>
            <span style="color: var(--accent-red); font-weight: 700;">₦${bookingState.servicePrice.toLocaleString()}</span>
        </div>
    `;

    document.querySelector('.progress-bar').style.display = 'none';
}

function makePayment() {
    // Guard against placeholder key
    if (FLW_PUBLIC_KEY.includes('YOUR_TEST_KEY_HERE')) {
        alert('Please configure your Flutterwave public key in script.js before processing payments.\n\nGet your key from: https://dashboard.flutterwave.com/dashboard/settings/apis');
        return;
    }

    if (!bookingState.service || !bookingState.barber || !bookingState.date || !bookingState.time) {
        alert('Please complete all booking details before payment.');
        return;
    }

    const txRef = generateTxRef();

    payButton.classList.add('btn-loading');
    payButton.textContent = 'Processing...';

    FlutterwaveCheckout({
        public_key: FLW_PUBLIC_KEY,
        tx_ref: txRef,
        amount: bookingState.servicePrice,
        currency: 'NGN',
        payment_options: 'card, banktransfer, ussd, mobilemoney, mpesa',
        customer: {
            email: bookingState.email,
            phone_number: bookingState.phone,
            name: `${bookingState.firstName} ${bookingState.lastName}`,
        },
        customizations: {
            title: 'Blade & Fade Barbershop',
            description: `Booking: ${bookingState.service}`,
            logo: 'https://cdn-icons-png.flaticon.com/512/32/32441.png',
        },
        callback: function(data) {
            console.log('Flutterwave payment callback:', data);
            payButton.classList.remove('btn-loading');
            payButton.textContent = 'Pay & Book Appointment';

            if (data.status === 'successful' || data.status === 'completed') {
                showBookingSuccess();
            } else {
                alert('Payment was not successful. Please try again.');
            }
        },
        onclose: function() {
            payButton.classList.remove('btn-loading');
            payButton.textContent = 'Pay & Book Appointment';
            // User closed the payment modal — allow them to retry
        }
    });
}

if (payButton) {
    payButton.addEventListener('click', makePayment);
}

// New booking button
document.getElementById('newBooking').addEventListener('click', () => {
    // Reset state
    bookingState.step = 1;
    bookingState.service = null;
    bookingState.servicePrice = 0;
    bookingState.barber = null;
    bookingState.date = null;
    bookingState.time = null;
    bookingState.firstName = '';
    bookingState.lastName = '';
    bookingState.email = '';
    bookingState.phone = '';
    bookingState.notes = '';
    
    // Reset form inputs
    document.querySelectorAll('input[type="radio"]').forEach(input => input.checked = false);
    document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], textarea').forEach(input => input.value = '');
    
    // Reset calendar
    selectedDate = null;
    currentDate = new Date();
    generateCalendar(currentDate.getFullYear(), currentDate.getMonth());
    timeSlotsContainer.innerHTML = '<h4>Available Times</h4><p class="time-hint">Select a date first</p>';
    
    // Show progress bar
    document.querySelector('.progress-bar').style.display = 'flex';
    
    // Go to step 1
    showStep(1);
});

// ========================================
// Scroll Animations
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Add reveal class to sections
document.querySelectorAll('.service-card, .section-title, .section-subtitle').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
});

// ========================================
// Service Card Click (from Services Section)
// ========================================
document.querySelectorAll('.services-grid .service-card').forEach(card => {
    card.addEventListener('click', () => {
        const serviceValue = card.dataset.service;
        const radioInput = document.querySelector(`input[name="service"][value="${serviceValue}"]`);
        if (radioInput) {
            radioInput.checked = true;
            radioInput.dispatchEvent(new Event('change'));
            document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========================================
// Phone Input Formatting
// ========================================
phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 6) {
        value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
    } else if (value.length >= 3) {
        value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
    }
    e.target.value = value;
});

// ========================================
// Initialize
// ========================================
updateNextButtonState();

