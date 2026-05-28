document.addEventListener("DOMContentLoaded", function () {
    // Initialize Particles.js
    particlesJS("particles-js", {
        particles: {
            number: { value: 100 },
            size: { value: 3 },
            move: { speed: 1 },
            line_linked: { enable: true },
        },
        interactivity: {
            events: { onhover: { enable: true, mode: "repulse" } },
        },
    });

    // Animated Statistics
    const statItems = document.querySelectorAll('.stat-number');
    window.addEventListener('scroll', function () {
        statItems.forEach(item => {
            const value = +item.getAttribute('data-value');
            item.textContent = value; // Demo purposes
        });
    });
});