/* ============================================================
   Rubida Islam Oishe — Portfolio (refined)
   Vanilla JS: scroll-spy nav, hero buttons, dark-mode toggle
   (persisted in localStorage), project filters, image-upload
   previews, mobile menu, contact form via mailto.
   ============================================================ */

(function () {
    'use strict';

    function init() {
    var sections = document.querySelectorAll('.section');
    var navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        var current = '';
        sections.forEach(function (section) {
            var sectionTop = section.getBoundingClientRect().top + window.scrollY - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    /* ---------- Hero buttons ---------- */
    var seeWorkBtn = document.querySelector('.see-work-btn');
    if (seeWorkBtn) {
        seeWorkBtn.addEventListener('click', function () {
            document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
        });
    }

    var scrollDownBtn = document.querySelector('.scroll-down-btn');
    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', function () {
            document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
        });
    }

    /* ---------- Dark-mode toggle (persisted) ---------- */
    var themeToggle = document.getElementById('themeToggle');
    var body = document.body;
    var themeMeta = document.querySelector('meta[name="theme-color"]');

    /* Keep the browser chrome colour in step with the active theme. */
    function syncThemeMeta() {
        if (themeMeta) {
            themeMeta.setAttribute('content', body.classList.contains('dark-mode') ? '#0B1224' : '#F8F7F2');
        }
    }

    if (themeToggle) {
        var icon = themeToggle.querySelector('i');
        /* A ?theme=light / ?theme=dark link overrides the saved theme
           (and saves it, so the next open keeps it). Otherwise use the
           saved theme, defaulting to light. */
        var urlTheme = null;
        try {
            var themeParam = new URLSearchParams(window.location.search).get('theme');
            if (themeParam === 'light' || themeParam === 'dark') { urlTheme = themeParam; }
        } catch (e) { /* ignore */ }
        var currentTheme = urlTheme || localStorage.getItem('theme') || 'light';
        if (urlTheme) { localStorage.setItem('theme', urlTheme); }
        if (currentTheme === 'dark') {
            body.classList.add('dark-mode');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
        syncThemeMeta();

        themeToggle.addEventListener('click', function () {
            function applyTheme() {
                body.classList.toggle('dark-mode');
                syncThemeMeta();

                if (body.classList.contains('dark-mode')) {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                    localStorage.setItem('theme', 'dark');
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                    localStorage.setItem('theme', 'light');
                }
            }

            /* Soft fade: a veil in the new theme's background colour
               fades in over the old theme, the whole design system
               swaps underneath it, then the veil fades out to reveal
               the new theme. Reduced motion users get an instant
               swap instead. Double-clicks mid-fade are ignored. */
            var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (reduceMotion) { applyTheme(); return; }
            if (body.classList.contains('theme-veiling')) { return; }
            var veil = document.querySelector('.theme-veil');
            if (!veil) {
                veil = document.createElement('div');
                veil.className = 'theme-veil';
                veil.setAttribute('aria-hidden', 'true');
                document.body.appendChild(veil);
            }
            var goingDark = !body.classList.contains('dark-mode');
            veil.style.background = goingDark ? '#0B1224' : '#F8F7F2';
            body.classList.add('theme-animating', 'theme-veiling');
            veil.style.opacity = '1';
            window.setTimeout(function () {
                applyTheme();
                veil.style.opacity = '0';
                window.setTimeout(function () {
                    body.classList.remove('theme-veiling', 'theme-animating');
                }, 380);
            }, 320);
        });
    }

    /* ---------- Mobile navigation ---------- */
    var navToggle = document.getElementById('navToggle');
    var navPanel = document.getElementById('navMobilePanel');

    if (navToggle && navPanel) {
        var navToggleIcon = navToggle.querySelector('i');

        navToggle.addEventListener('click', function () {
            var isOpen = navPanel.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
            if (navToggleIcon) {
                navToggleIcon.classList.toggle('fa-bars', !isOpen);
                navToggleIcon.classList.toggle('fa-xmark', isOpen);
            }
        });

        // Close the panel when a link inside it is tapped
        navPanel.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navPanel.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.setAttribute('aria-label', 'Open menu');
                if (navToggleIcon) {
                    navToggleIcon.classList.add('fa-bars');
                    navToggleIcon.classList.remove('fa-xmark');
                }
            });
        });

        // Close on Escape
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && navPanel.classList.contains('open')) {
                navPanel.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.focus();
            }
        });
    }

    /* ---------- Project filters (cards may belong to several categories) ---------- */
    var filterBtns = document.querySelectorAll('.filter-btn');
    var projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');

            var filter = btn.getAttribute('data-filter');

            projectCards.forEach(function (card) {
                var categories = (card.getAttribute('data-category') || '').split(/\s+/);
                var show = filter === 'all' || categories.indexOf(filter) !== -1;
                if (show) {
                    card.style.display = '';
                    setTimeout(function () { card.style.opacity = '1'; }, 10);
                } else {
                    card.style.opacity = '0';
                    setTimeout(function () { card.style.display = 'none'; }, 300);
                }
            });
        });
    });

    /* ---------- Image-upload previews ---------- */
    function bindImagePreview(inputId, imgId) {
        var input = document.getElementById(inputId);
        var img = document.getElementById(imgId);
        if (!input || !img) { return; }
        input.addEventListener('change', function (e) {
            var file = e.target.files[0];
            if (file) {
                var reader = new FileReader();
                reader.onload = function (event) {
                    img.src = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    bindImagePreview('aboutImageUpload', 'aboutImage');

    var projectUploads = document.querySelectorAll('.project-upload');
    projectUploads.forEach(function (upload) {
        upload.addEventListener('change', function (e) {
            var file = e.target.files[0];
            if (file) {
                var reader = new FileReader();
                reader.onload = function (event) {
                    var img = upload.closest('.project-image').querySelector('.project-img');
                    if (img) { img.src = event.target.result; }
                };
                reader.readAsDataURL(file);
            }
        });
    });

    var writingUploads = document.querySelectorAll('.writing-upload');
    writingUploads.forEach(function (upload) {
        upload.addEventListener('change', function (e) {
            var file = e.target.files[0];
            if (file) {
                var reader = new FileReader();
                reader.onload = function (event) {
                    var img = upload.closest('.writing-image').querySelector('.writing-img');
                    if (img) { img.src = event.target.result; }
                };
                reader.readAsDataURL(file);
            }
        });
    });

    /* ---------- Poem modal: click a poem card to read the full poem ---------- */
    var poemModal = document.getElementById('poemModal');
    if (poemModal) {
        var poemModalTitle = document.getElementById('poemModalTitle');
        var poemModalDate = document.getElementById('poemModalDate');
        var poemModalText = document.getElementById('poemModalText');
        var poemModalLink = document.getElementById('poemModalLink');
        var lastFocused = null;

        function openPoemModal(card) {
            var title = card.querySelector('.writing-title');
            var date = card.querySelector('.writing-date');
            var text = card.querySelector('.poem-text');
            var link = card.querySelector('.poem-foot .writing-link') || card.querySelector('.writing-link');
            if (title) { poemModalTitle.textContent = title.textContent; }
            if (date) { poemModalDate.textContent = date.textContent; }
            if (text) { poemModalText.innerHTML = text.innerHTML; }
            if (link && poemModalLink) { poemModalLink.href = link.href; }
            lastFocused = document.activeElement;
            poemModal.classList.add('open');
            poemModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            var closeBtn = poemModal.querySelector('.poem-modal-close');
            if (closeBtn) { closeBtn.focus(); }
        }

        function closePoemModal() {
            poemModal.classList.remove('open');
            poemModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (lastFocused && lastFocused.focus) { lastFocused.focus(); }
        }

        document.querySelectorAll('.poem-card').forEach(function (card) {
            card.addEventListener('click', function (e) {
                if (e.target.closest('a')) { return; }
                openPoemModal(card);
            });
            card.addEventListener('keydown', function (e) {
                if ((e.key === 'Enter' || e.key === ' ') && e.target === card) {
                    e.preventDefault();
                    openPoemModal(card);
                }
            });
        });

        poemModal.querySelectorAll('[data-poem-close]').forEach(function (el) {
            el.addEventListener('click', closePoemModal);
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && poemModal.classList.contains('open')) {
                closePoemModal();
            }
        });
    }

    /* ---------- Contact form: open the visitor's mail client ---------- */
    var contactForm = document.getElementById('contactForm');
    var formNote = document.getElementById('formNote');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = document.getElementById('name').value.trim();
            var email = document.getElementById('email').value.trim();
            var message = document.getElementById('message').value.trim();

            var subject = encodeURIComponent('Portfolio enquiry from ' + name);
            var mailBody = encodeURIComponent(
                'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
            );

            window.location.href =
                'mailto:rubidaoishe@gmail.com?subject=' + subject + '&body=' + mailBody;

            if (formNote) {
                formNote.textContent = 'Opening your email app…';
                formNote.classList.add('success');
            }
        });
    }
    }

    /* Run once the DOM exists, wherever the script tag sits. */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
