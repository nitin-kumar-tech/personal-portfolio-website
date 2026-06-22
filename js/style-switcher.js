'use strict';

/* Style Switcher Panel Open/Close */
const styleSwitcher = document.querySelector('.style-switcher');
const switcherToggler = document.querySelector('.style-switcher-toggler');
const dayNightToggler = document.querySelector('.day-night');

switcherToggler.addEventListener('click', () => {
    styleSwitcher.classList.toggle('open');
});

// Close the panel automatically if the user clicks elsewhere on the page
document.addEventListener('click', (e) => {
    if (
        styleSwitcher.classList.contains('open') &&
        !styleSwitcher.contains(e.target)
    ) {
        styleSwitcher.classList.remove('open');
    }
});

/* Color Skin Switcher */
function setActiveStyle(color) {
    document.querySelectorAll('.alternate-style').forEach(style => {
        style.disabled = style.getAttribute('title') !== color;
    });
    localStorage.setItem('skin-color', color);
}

(function loadSavedColor() {
    const savedColor = localStorage.getItem('skin-color');
    if (savedColor) {
        setActiveStyle(savedColor);
    }
})();

/* Dark / Light Mode Toggle */
function setDayNightIcon() {
    const icon = dayNightToggler.querySelector('i');
    if (document.body.classList.contains('dark')) {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

dayNightToggler.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    setDayNightIcon();
});

(function loadSavedTheme() {
    const savedTheme = localStorage.getItem('theme');

    // Fall back to the user's OS preference if nothing has been saved yet
    const prefersDark = window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark');
    }
    setDayNightIcon();
})();
