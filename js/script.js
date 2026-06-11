/**
 * Premium SaaS Portfolio Javascript
 * Handles Typing Effects, Particles, Scroll Interactions, and Forms
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Typing Animation Logic
    const roles = ["MCA Student"];
    const typeTarget = document.getElementById('typewriter');
    
    if(typeTarget) {
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function typeLoop() {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                typeTarget.innerText = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typeTarget.innerText = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                if (roles.length <= 1) return; // Stop permanently if only 1 role
                isDeleting = true;
                typingSpeed = 2000; // Pause at end of word
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 500; // Pause before typing new word
            }

            setTimeout(typeLoop, typingSpeed);
        }

        // Start typing loop
        setTimeout(typeLoop, 1000);
    }

    // 2. Intersection Observer for Scroll Reveals
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-up, .reveal-zoom');
    revealElements.forEach(el => observer.observe(el));


    // 3. Advanced ParticlesJS Configuration
    if (window.particlesJS) {
        particlesJS("particles-container", {
            "particles": {
                "number": { "value": 60, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": ["#8B5CF6", "#06B6D4", "#ffffff"] },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.4, "random": true, "anim": { "enable": true, "speed": 0.5, "opacity_min": 0.1, "sync": false } },
                "size": { "value": 3, "random": true, "anim": { "enable": false } },
                "line_linked": { "enable": true, "distance": 150, "color": "#06B6D4", "opacity": 0.2, "width": 1 },
                "move": { "enable": true, "speed": 1.5, "direction": "none", "random": true, "straight": false, "out_mode": "out", "bounce": false }
            },
            "interactivity": {
                "detect_on": "window",
                "events": {
                    "onhover": { "enable": true, "mode": "grab" },
                    "onclick": { "enable": true, "mode": "push" },
                    "resize": true
                },
                "modes": {
                    "grab": { "distance": 150, "line_linked": { "opacity": 0.5 } },
                    "push": { "particles_nb": 4 }
                }
            },
            "retina_detect": true
        });
    }

    // 4. Navbar Background on Scroll
    const navbar = document.getElementById('mainNavbar');
    const backToTopBtn = document.querySelector('.back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.9)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
            if(backToTopBtn) backToTopBtn.style.opacity = '1';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.7)';
            navbar.style.boxShadow = 'none';
            if(backToTopBtn) backToTopBtn.style.opacity = '0';
        }
    });

});

// 5. Contact Form Handler (Mock Submission)
function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = document.getElementById('saasContactForm');
    const overlay = document.getElementById('successOverlay');
    const btn = form.querySelector('button[type="submit"]');

    // Simulate loading
    const originalText = btn.innerHTML;
    btn.innerHTML = 'PROCESSING...';
    btn.disabled = true;

    // Simulate network request
    setTimeout(() => {
        overlay.classList.remove('d-none');
        btn.innerHTML = originalText;
        btn.disabled = false;
        form.reset();
    }, 1500);
}

function resetForm() {
    document.getElementById('successOverlay').classList.add('d-none');
}
