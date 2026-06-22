'use strict';

/* Mobile Nav Toggler */
const aside = document.querySelector('.aside');
const navToggler = document.querySelector('.nav-toggler');
const navLinks = document.querySelectorAll('.nav li a');

navToggler.addEventListener('click', () => {
    aside.classList.toggle('open');
    navToggler.classList.toggle('open');
    document.body.classList.toggle('nav-open');
});

// Close mobile nav whenever a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        aside.classList.remove('open');
        navToggler.classList.remove('open');
        document.body.classList.remove('nav-open');
    });
});

/* 2. Active Nav Link On Scroll + Smooth Scroll */
const sections = document.querySelectorAll('.section[id], section[id]');

function setActiveLink() {
    let scrollPos = window.scrollY || document.documentElement.scrollTop;
    scrollPos += window.innerHeight / 3; // offset so link activates a bit early

    let currentId = sections[0] ? sections[0].id : '';

    sections.forEach(sec => {
        if (scrollPos >= sec.offsetTop) {
            currentId = sec.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);

/* 3. Typed.js - Rotating Profession Text */
if (document.querySelector('.typing')) {
    /* eslint-disable no-undef */
    new Typed('.typing', {
        strings: ["Backend Developer", "Python Developer", "Java Developer", "Spring Boot Developer"],
        typeSpeed: 80,
        backSpeed: 40,
        backDelay: 1500,
        loop: true
    });
}

/* 4. Animate Skill Progress Bars When Visible */
const skillItems = document.querySelectorAll('.skill-item .progress-in');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const targetWidth = bar.style.width;
            bar.style.width = '0%';
            // force reflow then animate to the target width
            requestAnimationFrame(() => {
                bar.style.transition = 'width 1.2s ease-in-out';
                bar.style.width = targetWidth;
            });
            skillObserver.unobserve(bar);
        }
    });
}, { threshold: 0.4 });

skillItems.forEach(bar => skillObserver.observe(bar));

/* 5. Scroll-reveal For Section Items */
const revealTargets = document.querySelectorAll(
    '.service-item, .portfolio-item, .timeline-item, .home-info, .home-img'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealTargets.forEach(el => {
    el.classList.add('reveal-hidden');
    revealObserver.observe(el);
});

/* 6. Contact Form Validation (Front-end Only) */
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    const formButton = contactForm.querySelector('button[type="submit"]');

    formButton.addEventListener('click', (e) => {
        e.preventDefault();

        const nameInput = contactForm.querySelector('input[placeholder="Name"]');
        const emailInput = contactForm.querySelector('input[placeholder="Email"]');
        const subjectInput = contactForm.querySelector('input[placeholder="Subject"]');
        const messageInput = contactForm.querySelector('textarea');

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let isValid = true;
        let firstInvalid = null;

        [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
            input.style.boxShadow = '';
        });

        if (!nameInput.value.trim()) {
            isValid = false;
            firstInvalid = firstInvalid || nameInput;
            nameInput.style.boxShadow = '0 0 0 2px #e74c3c';
        }
        if (!emailInput.value.trim() || !emailPattern.test(emailInput.value.trim())) {
            isValid = false;
            firstInvalid = firstInvalid || emailInput;
            emailInput.style.boxShadow = '0 0 0 2px #e74c3c';
        }
        if (!subjectInput.value.trim()) {
            isValid = false;
            firstInvalid = firstInvalid || subjectInput;
            subjectInput.style.boxShadow = '0 0 0 2px #e74c3c';
        }
        if (!messageInput.value.trim()) {
            isValid = false;
            firstInvalid = firstInvalid || messageInput;
            messageInput.style.boxShadow = '0 0 0 2px #e74c3c';
        }

        if (!isValid) {
            if (firstInvalid) firstInvalid.focus();
            showFormMessage('Please fill out all fields with a valid email.', false);
            return;
        }

        // No backend is connected yet, so we open the user's email client
        // with the message pre-filled. Replace this with a real fetch()
        // call to your backend/API once you have one set up.
        const mailto = `mailto:Nitinsangwan090@gmail.com?subject=${encodeURIComponent(subjectInput.value)}&body=${encodeURIComponent(
            `Name: ${nameInput.value}\nEmail: ${emailInput.value}\n\n${messageInput.value}`
        )}`;
        window.location.href = mailto;

        showFormMessage('Thanks! Your email app should now open with your message ready to send.', true);
        contactForm.querySelectorAll('.form-control').forEach(el => (el.value = ''));
    });
}

function showFormMessage(text, success) {
    let msgBox = document.querySelector('.form-message');
    if (!msgBox) {
        msgBox = document.createElement('div');
        msgBox.className = 'form-message';
        contactForm.appendChild(msgBox);
    }
    msgBox.textContent = text;
    msgBox.style.color = success ? '#2ecc71' : '#e74c3c';
    msgBox.style.marginTop = '15px';
    msgBox.style.fontSize = '14px';
}

/* 7. Back To Top Button */
const backToTop = document.createElement('div');
backToTop.className = 'back-to-top';
backToTop.innerHTML = '<i class="fa fa-arrow-up"></i>';
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* 8. Footer Year (If A #year Element Exists) */
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
