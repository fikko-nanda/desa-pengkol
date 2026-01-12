// Animations for Desa Pengkol Website

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animations
    initScrollAnimations();
    initCounterAnimations();
    initFormAnimations();
    initParallaxEffect();
    
    // Add loading animation for images
    initImageLoading();
    
    // Initialize intersection observer for lazy loading
    initLazyLoading();
});

// Counter Animation for Statistics
function initCounterAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateAllCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.getElementById('profil');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// Animate all counters
function animateAllCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
        const suffix = counter.textContent.replace(/[0-9]/g, '');
        
        animateCounter(counter, target, suffix);
    });
}

// Animate single counter
function animateCounter(element, target, suffix = '') {
    let start = 0;
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString() + suffix;
            clearInterval(timer);
            
            // Add animation complete class
            element.classList.add('counter-complete');
        } else {
            element.textContent = Math.floor(start).toLocaleString() + suffix;
        }
    }, 16);
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Add delay based on element type
                if (entry.target.classList.contains('dukuh-card')) {
                    const index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observe all animatable elements
    document.querySelectorAll('.section, .stat-card, .dukuh-card, .umkm-card, .agenda-item, .wisata-card').forEach(el => {
        observer.observe(el);
    });
}

// Parallax Effect for Hero Section
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        hero.style.backgroundPosition = `center ${rate}px`;
    });
}

// Form Animations
function initFormAnimations() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    // Add input focus animations
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show loading animation
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Create success message
            const successMsg = document.createElement('div');
            successMsg.className = 'form-message success';
            successMsg.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <div>
                    <h4>Pesan Terkirim!</h4>
                    <p>Terima kasih atas pesan Anda. Tim kami akan menghubungi Anda dalam 1x24 jam.</p>
                </div>
            `;
            
            // Insert before form
            form.parentNode.insertBefore(successMsg, form);
            
            // Reset form
            form.reset();
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Scroll to success message
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Remove success message after 10 seconds
            setTimeout(() => {
                successMsg.style.opacity = '0';
                successMsg.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    successMsg.remove();
                }, 300);
            }, 10000);
        }, 2000);
    });
}

// Image Loading Animation
function initImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading class
        img.classList.add('loading');
        
        // Remove loading class when image is loaded
        if (img.complete) {
            img.classList.remove('loading');
        } else {
            img.addEventListener('load', function() {
                this.classList.remove('loading');
                this.classList.add('loaded');
            });
            
            img.addEventListener('error', function() {
                this.classList.remove('loading');
                this.classList.add('error');
                this.alt = 'Gagal memuat gambar';
            });
        }
    });
}

// Lazy Loading for Images
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Add CSS for animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    /* Counter Animation */
    .counter-complete {
        color: var(--accent-color) !important;
        text-shadow: 0 0 10px rgba(212, 175, 55, 0.3);
    }
    
    /* Scroll Animations */
    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
        opacity: 0;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    /* Loading Animation for Images */
    img.loading {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading 1.5s infinite;
    }
    
    @keyframes loading {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
    }
    
    img.loaded {
        animation: fadeIn 0.5s ease-out;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    /* Form Animations */
    .form-group {
        position: relative;
        transition: var(--transition);
    }
    
    .form-group.focused {
        transform: translateY(-2px);
    }
    
    .form-group.focused input,
    .form-group.focused textarea,
    .form-group.focused select {
        border-color: var(--accent-color) !important;
        box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
    }
    
    .form-message {
        padding: 20px;
        border-radius: var(--border-radius);
        margin-bottom: 30px;
        display: flex;
        align-items: flex-start;
        gap: 15px;
        animation: slideDown 0.5s ease-out;
        transition: all 0.3s;
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .form-message.success {
        background: #d4edda;
        border: 1px solid #c3e6cb;
        color: #155724;
    }
    
    .form-message.success i {
        color: #28a745;
        font-size: 1.5rem;
    }
    
    .form-message h4 {
        margin: 0 0 5px 0;
        font-size: 1.1rem;
    }
    
    .form-message p {
        margin: 0;
        font-size: 0.9rem;
        opacity: 0.9;
    }
    
    /* Spinner Animation */
    .fa-spin {
        animation: fa-spin 1s infinite linear;
    }
    
    @keyframes fa-spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    /* Pulse Animation for Important Elements */
    .pulse {
        animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    /* Shake Animation for Errors */
    .shake {
        animation: shake 0.5s;
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(animationStyles);

// Add pulse animation to important elements
document.addEventListener('DOMContentLoaded', function() {
    // Add pulse to hero button after 3 seconds
    setTimeout(() => {
        const heroBtn = document.querySelector('.hero-btn');
        if (heroBtn) {
            heroBtn.classList.add('pulse');
            
            // Stop pulse on hover
            heroBtn.addEventListener('mouseenter', function() {
                this.classList.remove('pulse');
            });
        }
    }, 3000);
    
    // Add pulse to important announcements
    const importantElements = document.querySelectorAll('.section-title, .dukuh-number');
    importantElements.forEach(el => {
        el.classList.add('pulse');
        
        // Stop pulse on interaction
        el.addEventListener('click', function() {
            this.classList.remove('pulse');
        });
    });
});