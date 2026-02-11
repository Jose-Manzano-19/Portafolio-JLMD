document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.querySelector('i').classList.toggle('fa-bars');
            menuToggle.querySelector('i').classList.toggle('fa-times');
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links li a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.querySelector('i').classList.add('fa-bars');
                menuToggle.querySelector('i').classList.remove('fa-times');
            });
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Sticky Navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            navbar.style.padding = '0.5rem 0';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '1rem 0';
        }
    });

    // Stats Counter Animation
    const statsSection = document.querySelector('.stats');
    const statsNumbers = document.querySelectorAll('.stat-number');
    let started = false;

    if (statsSection && statsNumbers.length > 0) {
        const startCount = (el) => {
            const goal = parseInt(el.dataset.target);
            const count = setInterval(() => {
                const currentText = el.textContent;
                let current = parseInt(currentText);
                if (isNaN(current)) current = 0;

                if (current < goal) {
                    el.textContent = current + 1;
                } else {
                    el.textContent = goal;
                    clearInterval(count);
                }
            }, 2000 / goal);
        };

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !started) {
                statsNumbers.forEach(startCount);
                started = true;
            }
        });

        observer.observe(statsSection);
    }

    // Scroll Reveal Animation (Simple version)
    const revealElements = document.querySelectorAll('.project-card, .skill-item, .contact-wrapper, .section-title');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        revealObserver.observe(el);
    });
    // Contact Form Handling with EmailJS
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Change button text to indicate loading
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.textContent;
            submitButton.textContent = 'Enviando...';
            submitButton.disabled = true;

            // Prepare template parameters
            // These names must match variables in your EmailJS email template
            const templateParams = {
                from_name: name,
                from_email: email,
                message: message,
                to_name: 'Jose Manzano'
            };

            // Send email using EmailJS
            // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with actual values from EmailJS dashboard
            emailjs.send('service_d2y7twt', 'template_u8yqmkk', templateParams)
                .then(function () {
                    alert('¡Mensaje enviado con éxito! Me pondré en contacto contigo pronto.');
                    contactForm.reset();
                }, function (error) {
                    alert('Hubo un error al enviar el mensaje. Por favor intenta nuevamente o contáctame directamente a josemanzanod.19@gmail.com');
                    console.error('EmailJS Error:', error);
                })
                .finally(function () {
                    // Restore button state
                    submitButton.textContent = originalButtonText;
                    submitButton.disabled = false;
                });
        });
    }
});
