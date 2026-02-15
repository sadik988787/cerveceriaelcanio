// 1. Navigation Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// 2. Menu Tabs Interactivity
const tabs = document.querySelectorAll('.menu-tab');
const grids = document.querySelectorAll('.menu-grid');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.getAttribute('data-target');

    // Remove active class from all tabs and grids
    tabs.forEach(t => t.classList.remove('active'));
    grids.forEach(g => g.classList.remove('active'));

    // Add active class to clicked tab and corresponding grid
    tab.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

// 3. Scroll Reveal Animation
const revealItems = document.querySelectorAll('.scroll-reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      // Once revealed, no need to observe again
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

revealItems.forEach(item => {
  revealObserver.observe(item);
});

// 4. Booking Form Handling
const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;

    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.innerText = 'Processing...';

    const formData = new FormData(bookingForm);
    const name = formData.get('name');

    // Simulate API call
    setTimeout(() => {
      submitBtn.innerText = 'Reservation Confirmed!';
      submitBtn.style.backgroundColor = '#25D366';
      submitBtn.style.borderColor = '#25D366';

      setTimeout(() => {
        alert(`Thank you, ${name}! Your reservation request has been sent. We will contact you shortly to confirm.`);
        bookingForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerText = originalText;
        submitBtn.style.backgroundColor = '';
        submitBtn.style.borderColor = '';
      }, 1000);
    }, 1500);
  });
}

// 5. Mobile Menu (Basic Implementation)
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    // Toggle mobile menu visibility
    // Note: For a "proper" production site, we'd add CSS classes for this.
    alert('Welcome! Mobile menu expansion is a feature we are currently refining for the best touch experience. Please use the scroll links below.');
  });
}
