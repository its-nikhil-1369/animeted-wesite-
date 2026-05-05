```javascript
// ==================== NATIVE SMOOTH SCROLL ENABLED IN CSS ====================
// Inertia scrolling has been removed as requested.


// ==================== CUSTOM CURSOR ====================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;

    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';

    requestAnimationFrame(animateFollower);
}

animateFollower();

// Cursor hover effects
const interactiveElements = document.querySelectorAll('a, button, .nav-link');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });

    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// ==================== PARALLAX EFFECT ====================
const floatingElements = document.querySelectorAll('.floating-element');
const mainProduct = document.getElementById('mainProduct');

document.addEventListener('mousemove', (e) => {
    const mouseXPercent = (e.clientX / window.innerWidth) - 0.5;
    const mouseYPercent = (e.clientY / window.innerHeight) - 0.5;

    // Move floating elements
    floatingElements.forEach(element => {
        const speed = parseFloat(element.dataset.speed) || 0.5;
        const x = mouseXPercent * 50 * speed;
        const y = mouseYPercent * 50 * speed;

        element.style.transform = `translate(${ x }px, ${ y }px)`;
    });

    // Move main product slightly
    if (mainProduct) {
        const x = mouseXPercent * 20;
        const y = mouseYPercent * 20;
        mainProduct.style.transform = `translate(calc(-50 % + ${ x }px), calc(-50 % + ${ y }px))`;
    }
});

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
const animatedElements = document.querySelectorAll(
    '.quote-container, .section-title, .section-subtitle, .product-detail, .callout, .premium-content, .contact-content'
);

animatedElements.forEach(el => observer.observe(el));

// ==================== SCROLL-TRIGGERED ZOOM ====================
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollPercent = scrollTop / (document.body.scrollHeight - window.innerHeight);

    // Zoom effect on main product
    if (mainProduct) {
        const scale = 1 + (scrollPercent * 0.2);
        mainProduct.style.transform = `translate(-50 %, -50 %) scale(${ Math.min(scale, 1.3) })`;
    }

    // Zoom effect on detail image
    const detailImage = document.getElementById('detailImage');
    if (detailImage) {
        const detailSection = detailImage.closest('.ingredients-section');
        const rect = detailSection.getBoundingClientRect();

        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const sectionScrollPercent = 1 - (rect.top / window.innerHeight);
            const scale = 1 + (sectionScrollPercent * 0.15);
            detailImage.style.transform = `scale(${ Math.min(scale, 1.2) })`;
        }
    }

    lastScrollTop = scrollTop;
});

// ==================== NAVIGATION ACTIVE STATE ====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${ current } `) {
            link.classList.add('active');
        }
    });
});

// ==================== SMOOTH SCROLL TO ANCHOR ====================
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

// ==================== FLOATING ANIMATION ENHANCEMENT ====================
floatingElements.forEach((element, index) => {
    const randomDelay = Math.random() * 2;
    const randomDuration = 4 + Math.random() * 4;

    element.style.animationDelay = `${ randomDelay } s`;
    element.style.animationDuration = `${ randomDuration } s`;
});

// ==================== PRODUCT ROTATION ON SCROLL ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    floatingElements.forEach((element, index) => {
        const speed = parseFloat(element.dataset.speed) || 0.5;
        const rotation = scrolled * speed * 0.05;
        const currentTransform = element.style.transform || '';

        // Preserve existing transforms and add rotation
        if (currentTransform.includes('translate')) {
            element.style.transform = currentTransform + ` rotate(${ rotation }deg)`;
        } else {
            element.style.transform = `rotate(${ rotation }deg)`;
        }
    });
});

// ==================== PAGE LOAD ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== PERFORMANCE OPTIMIZATION ====================
let ticking = false;

function requestTick(callback) {
    if (!ticking) {
        requestAnimationFrame(callback);
        ticking = true;
    }
}

// Throttle scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }

    scrollTimeout = requestAnimationFrame(() => {
        ticking = false;
    });
});

// ==================== CALLOUT LINE ANIMATION ====================
const callouts = document.querySelectorAll('.callout');

const calloutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, 300);
        }
    });
}, { threshold: 0.5 });

callouts.forEach(callout => calloutObserver.observe(callout));

// ==================== RESPONSIVE TOUCH SUPPORT ====================
if ('ontouchstart' in window) {
    document.body.style.cursor = 'auto';
    cursor.style.display = 'none';
    cursorFollower.style.display = 'none';
}

console.log('🍫 Chocolate Bliss - Premium Animated Website Loaded Successfully!');

// ==================== TEXT REVEAL ANIMATION ====================
function splitText() {
    const titles = document.querySelectorAll('.hero-title .title-line, .quote-text, .section-title, .premium-title');
    
    titles.forEach(title => {
        // Remove existing animation classes to prevent conflict
        title.style.opacity = '1';
        title.style.transform = 'none';
        title.style.animation = 'none';
        
        const text = title.textContent.trim();
        if(!text) return;
        
        title.innerHTML = '';
        
        // Split text into Span elements
        [...text].forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.className = 'char-reveal';
            span.style.animationDelay = \\s\;
            title.appendChild(span);
        });
    });
}
// Run split text on load
window.addEventListener('load', splitText);

// ==================== 3D TILT EFFECT ====================
const productContainer = document.querySelector('.product-container');
const productMain = document.querySelector('.product-main');

if (productContainer && productMain) {
    productContainer.addEventListener('mousemove', (e) => {
        const rect = productContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Calculate percentages
        const xPct = x / rect.width - 0.5;
        const yPct = y / rect.height - 0.5;
        
        // Tilt - max 25 degrees
        const rotateX = yPct * -25;
        const rotateY = xPct * 25;
        
        productMain.style.transform = \	ranslate(-50%, -50%) rotateX(\deg) rotateY(\deg)\;
    });
    
    productContainer.addEventListener('mouseleave', () => {
        productMain.style.transform = 'translate(-50%, -50%) rotateX(0deg) rotateY(0deg)';
    });
}

// ==================== PARTICLE SYSTEM ====================
function createParticles() {
    const container = document.createElement('div');
    container.className = 'particles-container';
    document.body.appendChild(container);
    
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Randomize size, position, duration
        const size = Math.random() * 5 + 2;
        particle.style.width = \\px\;
        particle.style.height = \\px\;
        
        particle.style.left = \\%\;
        particle.style.animationDuration = \\s\;
        particle.style.animationDelay = \\s\;
        
        container.appendChild(particle);
    }
}
createParticles();

// ==================== MAGNETIC BUTTON ====================
const magneticBtns = document.querySelectorAll('.cta-button');

magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const deltaX = (x - centerX) * 0.3; // Magnet strength
        const deltaY = (y - centerY) * 0.3;
        
        btn.style.transform = \	ranslate(\px, \px)\;
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
    });
});

