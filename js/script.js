// Fade-in
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.2
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("show");
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(el => {
  appearOnScroll.observe(el);
});

// Center section when selescting which section to go to in navbar
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');

        // Only apply to anchor links (#section)
        if (targetId.startsWith('#')) {
            e.preventDefault();

            const section = document.querySelector(targetId);

            if (section) {
                // Section position relative to the page
                const sectionTop = section.getBoundingClientRect().top + window.scrollY;

                // Centering offset: center of screen - half of section height
                const offset = Math.max(0, (window.innerHeight / 2) - (section.offsetHeight / 2));

                // Final scroll position
                const finalPosition = sectionTop - offset;

                window.scrollTo({
                    top: finalPosition,
                    behavior: 'smooth'
                });
            }

            // Also close navbar if open on mobile view
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                new bootstrap.Collapse(navbarCollapse, { toggle: true });
            }
        }
    });
});
