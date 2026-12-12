
// ======================================
// AMRUTHA VARSHINI - PORTFOLIO JAVASCRIPT
// ======================================

// 1. Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// 2. Scroll reveal animation

const revealElements = document.querySelectorAll(
    '.section-heading, .about-grid, .skill-card, .project-card, .contact-content'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// 3. Typing animation

const typingText = document.querySelector('.hero h2');

if (typingText) {
    const messages = [
        'Building ideas into meaningful digital experiences.',
        'Learning. Creating. Growing.',
        'Passionate about technology and innovation.'
    ];

    let messageIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentMessage = messages[messageIndex];

        if (!deleting) {
            typingText.textContent =
                currentMessage.substring(0, characterIndex + 1);

            characterIndex++;

            if (characterIndex === currentMessage.length) {
                deleting = true;
                setTimeout(typeEffect, 1500);
                return;
            }
        } else {
            typingText.textContent =
                currentMessage.substring(0, characterIndex - 1);

            characterIndex--;

            if (characterIndex === 0) {
                deleting = false;
                messageIndex = (messageIndex + 1) % messages.length;
            }
        }

        setTimeout(typeEffect, deleting ? 35 : 65);
    }

    typeEffect();
}


// 4. Active navigation highlighting

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.navbar nav a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.remove('active-link');

                if (link.getAttribute('href') ===
                    '#' + entry.target.id) {
                    link.classList.add('active-link');
                }
            });
        }
    });
}, {
    threshold: 0.35
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


// 5. Back to top button visibility

const backTop = document.querySelector('.back-top');

window.addEventListener('scroll', () => {
    if (backTop) {
        backTop.style.opacity = window.scrollY > 300 ? '1' : '0.5';
    }
});


// 6. Project card interaction

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.3s ease';
    });
});


// 7. Welcome message in console

console.log(
    '%c Welcome to Amrutha Varshini Portfolio! ',
    'background: #e8d8ca; color: #765b4d; padding: 10px; font-size: 16px;'
);
