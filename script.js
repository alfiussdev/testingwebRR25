// ================================
// FAQ Accordion
// ================================

document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const icon = question.querySelector('.faq-icon');

            // Close all other FAQs
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.querySelector('.faq-answer').classList.remove('active');
                    item.querySelector('.faq-icon').textContent = '+';
                }
            });

            // Toggle current FAQ
            answer.classList.toggle('active');
            icon.textContent = answer.classList.contains('active') ? '−' : '+';
        });
    });

    // ================================
    // Testimonials Carousel
    // ================================

    const track = document.querySelector('.testimonials-track');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const testimonialCards = document.querySelectorAll('.testimonial-card');

    if (track && prevBtn && nextBtn && testimonialCards.length > 0) {
        let currentIndex = 0;
        const cardWidth = testimonialCards[0].offsetWidth + 32; // card width + gap
        const maxIndex = testimonialCards.length - 2; // Show 2 cards at a time

        function updateCarousel() {
            const offset = -currentIndex * cardWidth;
            track.style.transform = `translateX(${offset}px)`;
        }

        prevBtn.addEventListener('click', () => {
            currentIndex = Math.max(0, currentIndex - 1);
            updateCarousel();
        });

        nextBtn.addEventListener('click', () => {
            currentIndex = Math.min(maxIndex, currentIndex + 1);
            updateCarousel();
        });

        // Auto-play carousel
        let autoPlayInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % (testimonialCards.length - 1);
            updateCarousel();
        }, 5000);

        // Pause auto-play on hover
        track.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });

        track.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % (testimonialCards.length - 1);
                updateCarousel();
            }, 5000);
        });

        // Handle responsive carousel
        window.addEventListener('resize', () => {
            updateCarousel();
        });
    }

    // ================================
    // Pricing Toggle
    // ================================

    const toggleLabels = document.querySelectorAll('.toggle-label');

    toggleLabels.forEach(label => {
        label.addEventListener('click', () => {
            // Remove active class from all labels
            toggleLabels.forEach(l => l.classList.remove('active'));

            // Add active class to clicked label
            label.classList.add('active');

            // Get the selected period
            const period = label.dataset.period;

            // Update pricing (you can add logic here to change prices)
            if (period === 'annually') {
                // Calculate annual price (20% discount)
                // This is a placeholder - you can implement actual price changes
                console.log('Switched to annual pricing');
            } else {
                console.log('Switched to monthly pricing');
            }
        });
    });

    // ================================
    // Mobile Menu
    // ================================

    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }

    // ================================
    // Smooth Scroll for Anchor Links
    // ================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ================================
    // Scroll Animations
    // ================================

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Animate feature cards
    document.querySelectorAll('.feature-card, .step-card, .why-card, .pricing-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // ================================
    // Video Placeholder Click
    // ================================

    const videoPlaceholder = document.querySelector('.video-placeholder');
    const playButton = document.querySelector('.play-button');

    if (videoPlaceholder && playButton) {
        playButton.addEventListener('click', () => {
            // You can add video modal or embed YouTube/Vimeo video here
            alert('Video would play here. Replace this with your video implementation.');
        });
    }

    // ================================
    // Header Scroll Effect
    // ================================

    let lastScroll = 0;
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

    // ================================
    // Form Validation (if needed)
    // ================================

    const ctaButtons = document.querySelectorAll('.btn-primary');

    ctaButtons.forEach(button => {
        if (button.textContent.includes('Get Started') || button.textContent.includes('Start')) {
            button.addEventListener('click', (e) => {
                // Add your form/signup logic here
                console.log('CTA clicked:', button.textContent);
                // Example: open modal, redirect to signup page, etc.
            });
        }
    });

    // ================================
    // Integrations Diagram Lines
    // ================================

    const integrationCenter = document.querySelector('.integration-center');
    const integrationItems = document.querySelectorAll('.integration-item');

    if (integrationCenter && integrationItems.length > 0) {
        // Create SVG lines connecting integrations to center
        const diagramContainer = document.querySelector('.integrations-diagram');

        if (diagramContainer) {
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.style.position = 'absolute';
            svg.style.top = '0';
            svg.style.left = '0';
            svg.style.width = '100%';
            svg.style.height = '100%';
            svg.style.pointerEvents = 'none';
            svg.style.zIndex = '1';

            const centerRect = integrationCenter.getBoundingClientRect();
            const containerRect = diagramContainer.getBoundingClientRect();

            const centerX = centerRect.left + centerRect.width / 2 - containerRect.left;
            const centerY = centerRect.top + centerRect.height / 2 - containerRect.top;

            integrationItems.forEach(item => {
                const itemRect = item.getBoundingClientRect();
                const itemX = itemRect.left + itemRect.width / 2 - containerRect.left;
                const itemY = itemRect.top + itemRect.height / 2 - containerRect.top;

                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', centerX);
                line.setAttribute('y1', centerY);
                line.setAttribute('x2', itemX);
                line.setAttribute('y2', itemY);
                line.setAttribute('stroke', '#FFB8D9');
                line.setAttribute('stroke-width', '2');
                line.setAttribute('opacity', '0.5');

                svg.appendChild(line);
            });

            diagramContainer.insertBefore(svg, diagramContainer.firstChild);

            // Redraw lines on window resize
            window.addEventListener('resize', () => {
                svg.remove();
                // Recreate SVG with new positions
                // (You can refactor this into a function)
            });
        }
    }

    // ================================
    // Add loading animation
    // ================================

    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
});

// ================================
// Utility Functions
// ================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
