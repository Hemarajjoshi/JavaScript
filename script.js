// Mobile Navigation Toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Burger Animation
    burger.classList.toggle('toggle');
});

// Close mobile menu when clicking on a link
navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    }
});

// Active Navigation Link Highlight
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navigationLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
        
        if (navigationLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navigationLink.classList.add('active-link');
                navigationLink.style.color = 'var(--primary-color)';
            } else {
                navigationLink.classList.remove('active-link');
                navigationLink.style.color = '';
            }
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// Skill Bar Animation on Scroll
const skillBars = document.querySelectorAll('.skill-progress');
const skillsSection = document.querySelector('.skills');

function animateSkillBars() {
    const sectionTop = skillsSection.offsetTop;
    const sectionHeight = skillsSection.offsetHeight;
    const windowHeight = window.innerHeight;
    
    if (window.scrollY >= sectionTop - windowHeight / 2 && window.scrollY < sectionTop + sectionHeight) {
        skillBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    }
}

window.addEventListener('scroll', animateSkillBars);

// Intersection Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.project-card, .cert-card, .stat-card, .timeline-item, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add fade-in class styles dynamically
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// Contact Form Submission (Demo)
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        
        // Show success message (in real app, you'd send to server)
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// Typing Effect for Hero Section (Optional Enhancement)
const heroTitle = document.querySelector('.hero-text h1');
if (heroTitle) {
    const originalText = heroTitle.innerHTML;
    // You can add typing effect here if desired
}

// Stats Counter Animation
const statCards = document.querySelectorAll('.stat-card h3');
const statsSection = document.querySelector('.about-stats');

function animateStats() {
    const sectionTop = statsSection.offsetTop;
    const windowHeight = window.innerHeight;
    
    if (window.scrollY >= sectionTop - windowHeight / 2) {
        statCards.forEach(stat => {
            const finalValue = stat.innerText;
            const numericValue = parseFloat(finalValue);
            
            if (!isNaN(numericValue)) {
                let currentValue = 0;
                const increment = numericValue / 50;
                const timer = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= numericValue) {
                        stat.innerText = finalValue;
                        clearInterval(timer);
                    } else {
                        if (finalValue.includes('+')) {
                            stat.innerText = Math.floor(currentValue) + '+';
                        } else if (finalValue.includes('.')) {
                            stat.innerText = currentValue.toFixed(1);
                        } else {
                            stat.innerText = Math.floor(currentValue);
                        }
                    }
                }, 30);
            }
        });
    }
}

window.addEventListener('scroll', animateStats);

// Console Message
console.log('%cWelcome to my Portfolio! 🚀', 'font-size: 20px; font-weight: bold; color: #2563eb;');
console.log('%cBuilt with HTML, CSS, and JavaScript', 'font-size: 14px; color: #6b7280;');
