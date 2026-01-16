// script.js - JavaScript for NAZER Restaurant Website

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        // Close mobile menu after clicking
        document.getElementById('hamburger').classList.remove('active');
        document.querySelector('.nav-links').classList.remove('active');
    });
});

// Hamburger menu toggle for mobile
document.getElementById('hamburger').addEventListener('click', function () {
    this.classList.toggle('active');
    document.querySelector('.nav-links').classList.toggle('active');
});

// Reservation form submission
document.getElementById('reservation-form').addEventListener('submit', function (e) {
    e.preventDefault();
    // Basic validation (HTML5 handles most, but add custom if needed)
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;

    if (!name || !phone || !date || !time || !guests) {
        alert('Please fill in all fields.');
        return;
    }

    // In a real deployment, send data to a backend (e.g., via fetch to an API)
    // For now, simulate success
    alert(`Thank you, ${name}! Your reservation for ${guests} guests on ${date} at ${time} has been submitted. We'll confirm via phone at ${phone}.`);
    this.reset();
});

// Contact form submission
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
    }

    // In a real deployment, integrate with EmailJS or a backend service
    // For now, simulate success
    alert(`Thank you, ${name}! Your message has been sent. We'll respond to ${email} soon.`);
    this.reset();
});

// Optional: Simple fade-in animation on scroll for sections (enhances UX)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Add fade-in class to CSS if not already present (ensure it's in style.css)
/*
.fade-in {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s ease, transform 0.6s ease;
}
.fade-in.fade-in {
    opacity: 1;
    transform: translateY(0);
}
*/

// Parallax 3D background effect
function updateParallax() {
    const scrollY = window.scrollY;
    document.querySelectorAll('.parallax-layer').forEach((layer, index) => {
        const speed = (index + 1) * 0.5; // Different speeds for each layer
        layer.style.transform = `translateY(${scrollY * speed}px) translateZ(${index * -0.5}px)`;
    });
}

window.addEventListener('scroll', updateParallax);