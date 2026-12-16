(function () {
    const projectTitles = {
        'projects': 'Projects | Servora Technologies',
        'project-hef': 'HEF Student Portal Redesign | Servora Technologies',
        'hef-problem': 'Problem Domain — HEF Student Portal Redesign | Servora Technologies',
        'hef-alternatives': 'Design Alternatives — HEF Student Portal Redesign | Servora Technologies',
        'hef-slides': 'Presentation Slides — HEF Student Portal Redesign | Servora Technologies',
        'project-real-estate': 'Real Estate Management System | Servora Technologies',
        'project-farm': 'Farm Management Information System | Servora Technologies'
    };

    const siteHeader = document.getElementById('site-header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
    const iconHamburger = document.getElementById('icon-hamburger');
    const iconClose = document.getElementById('icon-close');

    const pptFrame = document.getElementById('ppt-embed-frame');
    const pptFallback = document.getElementById('ppt-local-fallback');
    const pptFullscreenLink = document.getElementById('ppt-fullscreen-link');

    function loadPresentation() {
        if (!pptFrame) return;
        const isPublicHttp = window.location.protocol.startsWith('http') &&
                             !['localhost', '127.0.0.1'].includes(window.location.hostname);

        if (isPublicHttp) {
            const publicPptUrl = new URL('hef-portal.pptx', window.location.href).href;
            if (!pptFrame.src) {
                pptFrame.src = 'https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(publicPptUrl);
            }
            if (pptFullscreenLink) {
                pptFullscreenLink.href = 'https://view.officeapps.live.com/op/view.aspx?src=' + encodeURIComponent(publicPptUrl);
            }
            pptFrame.classList.remove('hidden');
            if (pptFallback) {
                pptFallback.classList.add('hidden');
                pptFallback.classList.remove('flex');
            }
        } else {
            pptFrame.classList.add('hidden');
            if (pptFallback) {
                pptFallback.classList.remove('hidden');
                pptFallback.classList.add('flex');
            }
        }
    }

    function closeMobileMenu() {
        if (mobileMenuBtn && mobileNavDrawer) {
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileNavDrawer.classList.add('hidden');
            if (iconHamburger) iconHamburger.classList.remove('hidden');
            if (iconClose) iconClose.classList.add('hidden');
        }
    }

    if (mobileMenuBtn && mobileNavDrawer) {
        mobileMenuBtn.addEventListener('click', function () {
            const isOpen = !mobileNavDrawer.classList.contains('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
            mobileNavDrawer.classList.toggle('hidden', isOpen);
            if (iconHamburger) iconHamburger.classList.toggle('hidden', !isOpen);
            if (iconClose) iconClose.classList.toggle('hidden', isOpen);
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth >= 768) {
                closeMobileMenu();
            }
        });
    }

    // Smart Header: Hide on scroll down, immediately reveal on scroll up
    let lastScrollY = window.scrollY;
    let scrollTicking = false;

    window.addEventListener('scroll', function () {
        if (!scrollTicking) {
            window.requestAnimationFrame(function () {
                const currentScrollY = window.scrollY;
                const isMobileMenuOpen = mobileNavDrawer && !mobileNavDrawer.classList.contains('hidden');

                if (siteHeader) {
                    if (currentScrollY <= 80 || isMobileMenuOpen) {
                        siteHeader.classList.remove('header-hidden');
                    } else if (currentScrollY > lastScrollY + 6) {
                        siteHeader.classList.add('header-hidden');
                    } else if (currentScrollY < lastScrollY - 4) {
                        siteHeader.classList.remove('header-hidden');
                    }
                }

                lastScrollY = currentScrollY;
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }, { passive: true });

    // Sub-view switching inside projects.html
    function switchProjectSubView(pageKey, options = {}) {
        const { pushHistory = true, instantScroll = false } = options;
        const targetView = document.getElementById('view-' + pageKey);
        if (!targetView) return;

        document.querySelectorAll('.page-view').forEach(view => {
            view.hidden = (view.id !== 'view-' + pageKey);
        });

        if (pageKey === 'hef-slides') {
            loadPresentation();
        }

        closeMobileMenu();
        if (siteHeader) siteHeader.classList.remove('header-hidden');
        document.title = projectTitles[pageKey] || 'Projects | Servora Technologies';

        if (pushHistory && window.location.hash !== '#' + pageKey) {
            history.pushState({ page: pageKey }, '', '#' + pageKey);
        }

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: instantScroll || reduceMotion ? 'auto' : 'smooth' });
    }

    if (document.getElementById('view-projects')) {
        const initialHash = window.location.hash.replace('#', '');
        if (projectTitles[initialHash]) {
            history.replaceState({ page: initialHash }, '', '#' + initialHash);
            switchProjectSubView(initialHash, { pushHistory: false, instantScroll: true });
        } else {
            history.replaceState({ page: 'projects' }, '', '#projects');
        }

        window.addEventListener('popstate', function (event) {
            const targetPage = (event.state && event.state.page) || window.location.hash.replace('#', '') || 'projects';
            if (projectTitles[targetPage]) {
                switchProjectSubView(targetPage, { pushHistory: false, instantScroll: true });
            }
        });
    }

    document.addEventListener('click', function (event) {
        const trigger = event.target.closest('a[data-page]');
        if (trigger) {
            const targetKey = trigger.dataset.page;
            if (document.getElementById('view-' + targetKey)) {
                event.preventDefault();
                switchProjectSubView(targetKey, { pushHistory: true });
                return;
            }
        }

        if (mobileNavDrawer && !mobileNavDrawer.classList.contains('hidden')) {
            if (!event.target.closest('#mobile-nav-drawer') && !event.target.closest('#mobile-menu-btn')) {
                closeMobileMenu();
            }
        }
    });

    // Contact Form Redirect Feedback (after standard POST to form-submition.php)
    const contactStatus = document.getElementById('contact-form-status');
    const contactStatusIconWrap = document.getElementById('contact-status-icon-wrap');
    const contactStatusIcon = document.getElementById('contact-status-icon');
    const contactStatusTitle = document.getElementById('contact-status-title');
    const contactStatusText = document.getElementById('contact-status-text');

    if (contactStatus) {
        const urlParams = new URLSearchParams(window.location.search);
        const redirectStatus = urlParams.get('status');
        const redirectMessage = urlParams.get('message');

        if (redirectStatus && redirectMessage) {
            const isSuccess = redirectStatus === 'success';

            contactStatus.classList.remove(
                'hidden',
                'bg-electric/10',
                'border-electric/35',
                'bg-red-500/10',
                'border-red-400/35'
            );
            contactStatus.classList.add(
                isSuccess ? 'bg-electric/10' : 'bg-red-500/10',
                isSuccess ? 'border-electric/35' : 'border-red-400/35'
            );

            if (contactStatusIconWrap) {
                contactStatusIconWrap.classList.remove('bg-electric/20', 'text-cyan-300', 'bg-red-500/20', 'text-red-300');
                contactStatusIconWrap.classList.add(
                    isSuccess ? 'bg-electric/20' : 'bg-red-500/20',
                    isSuccess ? 'text-cyan-300' : 'text-red-300'
                );
            }

            if (contactStatusIcon) {
                contactStatusIcon.innerHTML = isSuccess
                    ? '<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />'
                    : '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86l-7.5 13A1 1 0 003.66 18h16.68a1 1 0 00.87-1.5l-7.5-13a1 1 0 00-1.72 0z" />';
            }

            if (contactStatusTitle) {
                contactStatusTitle.textContent = isSuccess
                    ? 'Message sent to Servora Technologies'
                    : 'Unable to send message';
            }
            if (contactStatusText) {
                contactStatusText.textContent = redirectMessage;
            }

            history.replaceState(null, '', window.location.pathname + window.location.hash);
        }
    }
})();