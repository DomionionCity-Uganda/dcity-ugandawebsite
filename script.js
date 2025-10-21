// Mobile navigation and dropdown toggles
(function() {
    const menuToggleBtn = document.querySelector('.menu-toggle-btn');
    const mobileMenu = document.querySelector('.nav-menu-mobile');
    
    if (menuToggleBtn && mobileMenu) {
        menuToggleBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            const icon = menuToggleBtn.querySelector('i');
            
            if (mobileMenu.classList.contains('open')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
    }

    // Enable tap-to-open dropdowns on mobile
    const dropdowns = document.querySelectorAll('.nav-menu-mobile .dropdown > .nav-link');
    dropdowns.forEach(link => {
        link.addEventListener('click', (e) => {
            const parent = link.parentElement;
            if (window.innerWidth <= 800) {
                e.preventDefault();
                parent.classList.toggle('open');
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (menuToggleBtn && mobileMenu && !menuToggleBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
            mobileMenu.classList.remove('open');
            const icon = menuToggleBtn.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-bars';
            }
        }
    });
})();


// Giving: copy-to-clipboard and feedback
(function() {
    function copyText(text, el) {
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            if (el) {
                el.classList.add('copied');
                const original = el.textContent;
                el.dataset.originalText = original;
                el.textContent = 'Copied!';
                setTimeout(() => {
                    el.textContent = original;
                    el.classList.remove('copied');
                }, 1500);
            }
        }).catch(() => {
            // Fallback for older browsers
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (e) {}
            document.body.removeChild(ta);
        });
    }

    document.addEventListener('click', (e) => {
        const chip = e.target.closest('.copy-chip');
        if (chip) {
            copyText(chip.getAttribute('data-copy'), chip);
            return;
        }
        if (e.target.matches('button[data-copy]')) {
            copyText(e.target.getAttribute('data-copy'), e.target);
        }
    });
})();


