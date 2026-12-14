import emailjs from '@emailjs/browser';

/* ==========================================================================
   EmailJS Configuration Placeholders
   ========================================================================== */
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";

if (EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. Typed.js Initialization
       ========================================== */
    if (document.querySelector('.text')) {
        new Typed('.text', {
            strings: [
                "Web Developer",
                "Photographer",
                "Video Editor",
                "AI Enthusiast"
            ],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 1500,
            loop: true
        });
    }

    /* ==========================================
       2. Responsive Navigation & Sticky Header
       ========================================== */
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.querySelector('.navbar');
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.navbar a');
    const sections = document.querySelectorAll('section');

    // Toggle Mobile Navbar
    if (menuIcon && navbar) {
        menuIcon.addEventListener('click', () => {
            navbar.classList.toggle('active');
            menuIcon.querySelector('i').classList.toggle('bx-x');
        });
    }

    // Close Mobile Navbar on Click Link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbar.classList.contains('active')) {
                navbar.classList.remove('active');
                menuIcon.querySelector('i').classList.remove('bx-x');
            }
        });
    });

    // Window Scroll Events: Sticky Header & Active Link Highlight
    window.addEventListener('scroll', () => {
        // Sticky Navbar Toggle
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        // Active Section Scroll Highlight
        let top = window.scrollY;
        sections.forEach(sec => {
            let offset = sec.offsetTop - 150;
            let height = sec.offsetHeight;
            let id = sec.getAttribute('id');

            if (id && top >= offset && top < offset + height) {
                navLinks.forEach(links => {
                    links.classList.remove('active');
                    let activeLink = document.querySelector(`.navbar a[href*="${id}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                });
            }
        });
    });

    /* ==========================================
       3. Animated Stat Counters
       ========================================== */
    const counters = document.querySelectorAll('.counter');
    let countersStarted = false;

    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = 200; // lower is faster
            const increment = target / speed;

            let count = 0;
            const updateCount = () => {
                count += increment;
                if (count < target) {
                    counter.innerText = Math.ceil(count);
                    setTimeout(updateCount, 40);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Trigger counters when About Section is scrolled into view
    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    countersStarted = true;
                    startCounters();
                }
            });
        }, { threshold: 0.3 });

        observer.observe(aboutSection);
    }

    /* ==========================================
       4. Photography Gallery Category Filter
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Toggle Active Filter Button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === category) {
                    item.style.display = 'block';
                    item.style.animation = 'slideTop 0.5s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    /* ==========================================
       5. Lightbox Modal Interaction
       ========================================== */
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxSvgHolder = document.getElementById('lightbox-svg-holder');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxCat = document.getElementById('lightbox-cat');
    const closeLightbox = document.querySelector('.close-lightbox');
    const viewButtons = document.querySelectorAll('.view-photo-btn');

    viewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const photoCard = btn.closest('.photo-card');
            const svgContent = photoCard.querySelector('.photo-svg').outerHTML;
            const title = btn.getAttribute('data-title');
            const category = btn.getAttribute('data-category');

            lightboxSvgHolder.innerHTML = svgContent;
            lightboxTitle.innerText = title;
            lightboxCat.innerText = category + " Photography";

            lightboxModal.classList.add('active');
        });
    });

    if (closeLightbox) {
        closeLightbox.addEventListener('click', () => {
            lightboxModal.classList.remove('active');
        });
    }

    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.classList.remove('active');
            }
        });
    }

    /* ==========================================
       6. Interactive Contact Form Submission (EmailJS Integration)
       ========================================== */
    const contactForm = document.getElementById('contact-form') || document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Reset previous feedback message state
            if (formFeedback) {
                formFeedback.style.display = 'none';
                formFeedback.className = 'form-feedback';
                formFeedback.innerHTML = '';
            }

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const phoneInput = document.getElementById('phone');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');
            const submitBtn = contactForm.querySelector('.submit-btn');

            const name = nameInput ? nameInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const phone = phoneInput ? phoneInput.value.trim() : '';
            const subject = subjectInput ? subjectInput.value.trim() : '';
            const message = messageInput ? messageInput.value.trim() : '';

            // 1. Validate required fields
            if (!name || !email || !phone || !subject || !message) {
                showFeedback('Please fill in all required fields.', 'error');
                return;
            }

            // 2. Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFeedback('Please enter a valid email address.', 'error');
                return;
            }

            // 3. Validate mobile number
            const phoneRegex = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s./0-9]{6,15}$/;
            if (!phoneRegex.test(phone)) {
                showFeedback('Please enter a valid mobile number.', 'error');
                return;
            }

            // Show loading state on button & disable it
            const originalBtnHTML = submitBtn ? submitBtn.innerHTML : 'Send Message <i class="bx bx-send"></i>';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending... <i class="bx bx-loader-alt bx-spin"></i>';
            }

            try {
                // Send email using EmailJS Browser SDK
                await emailjs.sendForm(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    contactForm,
                    EMAILJS_PUBLIC_KEY
                );

                // On successful submission
                showFeedback("Message sent successfully! I'll get back to you soon.", 'success');
                contactForm.reset();
            } catch (error) {
                // Log error silently for dev diagnosis, display user-friendly error to visitor
                console.error('EmailJS error:', error);
                showFeedback('Something went wrong. Please try again or contact me directly.', 'error');
            } finally {
                // Restore button state
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;
                }
            }
        });
    }

    function showFeedback(msg, type) {
        if (!formFeedback) return;
        const icon = type === 'success' ? 'bx-check-circle' : 'bx-error-circle';
        formFeedback.innerHTML = `<i class='bx ${icon}'></i> ${msg}`;
        formFeedback.className = `form-feedback ${type}`;
        formFeedback.style.display = 'block';
    }

    /* ==========================================
       7. Lightweight Ambient Particle Canvas Effect
       ========================================== */
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        // Particle System
        const numParticles = Math.min(Math.floor(width / 25), 45);
        const particles = [];

        for (let i = 0; i < numParticles; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 2 + 1,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                color: i % 2 === 0 ? 'rgba(14, 239, 255, ' : 'rgba(123, 44, 191, '
            });
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                let p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color + '0.4)';
                ctx.fill();

                // Draw connecting lines between close particles
                for (let j = i + 1; j < particles.length; j++) {
                    let p2 = particles[j];
                    let dx = p.x - p2.x;
                    let dy = p.y - p2.y;
                    let dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(14, 239, 255, ${0.15 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateCanvas);
        }

        animateCanvas();
    }
});
