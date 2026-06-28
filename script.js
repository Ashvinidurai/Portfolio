// ===========================
// SCROLL REVEAL OBSERVER
// ===========================
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate skill bars inside the revealed element
                const skillBars = entry.target.querySelectorAll('.skill-bar-fill');
                skillBars.forEach((bar) => bar.classList.add('animate'));
            }
        });
    },
    {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px',
    }
);

document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
    revealObserver.observe(el);
});

// ===========================
// ACTIVE NAVIGATION HIGHLIGHT
// ===========================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNav() {
    let currentSection = '';

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 200;
        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === '#' + currentSection) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNav);

// Run once on load in case page is already scrolled
highlightNav();

// ===========================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===========================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    });
});

// ===========================
// CONTACT FORM HANDLER
// ===========================
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');
let toastTimeout = null;

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Show toast notification
    toast.classList.add('show');

    // Clear any existing timeout
    if (toastTimeout) {
        clearTimeout(toastTimeout);
    }

    // Hide toast after 3 seconds
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);

    // Reset the form
    this.reset();
});

// ===========================
// NAV HIDE/SHOW ON SCROLL
// ===========================
let lastScrollY = window.scrollY;
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // Hide nav when scrolling down, show when scrolling up
    if (currentScrollY > lastScrollY && currentScrollY > 300) {
        nav.style.transform = 'translateX(-50%) translateY(-120px)';
        nav.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    } else {
        nav.style.transform = 'translateX(-50%) translateY(0)';
        nav.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    }

    lastScrollY = currentScrollY;
});