document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simple validation
    if (name === '' || email === '' || message === '') {
        alert('Please fill in all fields.');
        return;
    }

    // Simulate form submission success
    alert('Thank you for your message! We will get back to you soon.');
    document.getElementById('contactForm').reset(); // Reset the form
});

// Show modal with more information
const modal = document.createElement('div');
modal.classList.add('modal'); // Use CSS class for styling
modal.innerHTML = '<h2>More Information</h2><p>This is a dynamic website created to showcase our projects and services.</p><button id="closeModal">Close</button>';
document.body.appendChild(modal);

document.getElementById('closeModal').addEventListener('click', function() {
    document.body.removeChild(modal);
});

// Dynamic content for the About section
const aboutContent = [
    "At LEGENDDYNAMIC.INC, we specialize in cybersecurity solutions, providing top-notch services to safeguard your business from cyber threats.",
    "Our team is dedicated to ensuring your online safety and protecting your digital assets."
];

let currentIndex = 0;
document.getElementById('about').addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % aboutContent.length;
    document.querySelector('#about p').textContent = aboutContent[currentIndex];
});
