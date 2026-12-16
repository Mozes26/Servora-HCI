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

    function closeMobileMenu(returnFocus) {
        if (mobileMenuBtn && mobileNavDrawer) {
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileMenuBtn.setAttribute('aria-label', 'Open navigation menu');
            mobileNavDrawer.classList.add('hidden');
            if (iconHamburger) iconHamburger.classList.remove('hidden');
            if (iconClose) iconClose.classList.add('hidden');
            if (returnFocus) mobileMenuBtn.focus();
        }
    }

    if (mobileMenuBtn && mobileNavDrawer) {
        mobileMenuBtn.addEventListener('click', function () {
            const isOpen = !mobileNavDrawer.classList.contains('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
            mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
            mobileNavDrawer.classList.toggle('hidden', isOpen);
            if (iconHamburger) iconHamburger.classList.toggle('hidden', !isOpen);
            if (iconClose) iconClose.classList.toggle('hidden', isOpen);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !mobileNavDrawer.classList.contains('hidden')) {
                closeMobileMenu(true);
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth >= 768) {
                closeMobileMenu();
            }
        });
    }

    if (siteHeader) {
        siteHeader.classList.toggle('is-scrolled', window.scrollY > 8);
    }

    let scrollTicking = false;

    window.addEventListener('scroll', function () {
        if (!scrollTicking) {
            window.requestAnimationFrame(function () {
                if (siteHeader) {
                    siteHeader.classList.toggle('is-scrolled', window.scrollY > 8);
                }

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
        document.title = projectTitles[pageKey] || 'Projects | Servora Technologies';

        if (pushHistory && window.location.hash !== '#' + pageKey) {
            history.pushState({ page: pageKey }, '', '#' + pageKey);
        }

        const heading = targetView.querySelector('h1');
        if (heading) {
            heading.setAttribute('tabindex', '-1');
            heading.focus({ preventScroll: true });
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

    const memberProfiles = {
        brian: {
            name: 'Brian Mwangi',
            role: 'Lead HCI Researcher',
            image: 'brian-mwangi.jpeg',
            summary: 'Leads the human-computer interaction research focus: understanding user needs and using research and evaluation to inform design decisions.',
            focus: ['Human-computer interaction research', 'User needs and task analysis', 'Usability evaluation']
        },
        victor: {
            name: 'Victor Bundi',
            role: 'Systems & Technology Architect',
            image: 'image2.jpeg',
            summary: "Focuses on the systems and technology architecture that supports Servora's digital services and their implementation.",
            focus: ['Systems architecture', 'Technology planning', 'Digital service foundations']
        },
        moses: {
            name: 'Moses Nyamanyi',
            role: 'Information & Interaction Architect',
            image: 'image3.jpeg',
            summary: 'Shapes how information is organized and how people move through interactions, helping make digital services easier to understand and use.',
            focus: ['Information architecture', 'Interaction design', 'Clear task flows']
        },
        winnie: {
            name: 'Winnie Maina',
            role: 'Usability Analyst & Ethics Lead',
            image: 'image4.jpeg',
            summary: 'Focuses on evaluating usability and bringing ethical considerations into the design of digital experiences.',
            focus: ['Usability analysis', 'Ethical design considerations', 'User-centred evaluation']
        }
    };

    const memberProfile = document.getElementById('member-profile');
    if (memberProfile) {
        const memberId = new URLSearchParams(window.location.search).get('member');
        const member = Object.prototype.hasOwnProperty.call(memberProfiles, memberId)
            ? memberProfiles[memberId]
            : null;

        if (member) {
            const profile = document.createElement('article');
            profile.className = 'glass-card rounded-2xl p-6 sm:p-10';

            const imageFrame = document.createElement('div');
            imageFrame.className = 'team-avatar-frame w-36 h-36 sm:w-44 sm:h-44 mx-auto mb-6';
            const image = document.createElement('img');
            image.src = member.image;
            image.alt = member.name;
            image.className = 'w-full h-full object-cover object-center';
            imageFrame.appendChild(image);

            const name = document.createElement('h1');
            name.id = 'team-profile-heading';
            name.className = 'text-3xl sm:text-4xl font-extrabold text-white text-center';
            name.textContent = member.name;

            const role = document.createElement('p');
            role.className = 'team-member-role w-fit mx-auto mt-4 px-4 py-2 rounded-full text-sm font-medium text-center';
            role.textContent = member.role;

            const summaryHeading = document.createElement('h2');
            summaryHeading.className = 'text-xl font-bold text-white mt-9 mb-3';
            summaryHeading.textContent = 'Role overview';

            const summary = document.createElement('p');
            summary.className = 'text-slateText leading-relaxed';
            summary.textContent = member.summary;

            const focusHeading = document.createElement('h2');
            focusHeading.className = 'text-xl font-bold text-white mt-8 mb-3';
            focusHeading.textContent = 'Role focus';

            const focusList = document.createElement('ul');
            focusList.className = 'grid gap-3 sm:grid-cols-2 text-slateText';
            member.focus.forEach(function (item) {
                const listItem = document.createElement('li');
                listItem.className = 'glass-card rounded-xl p-4';
                listItem.textContent = item;
                focusList.appendChild(listItem);
            });

            profile.append(imageFrame, name, role, summaryHeading, summary, focusHeading, focusList);
            memberProfile.replaceChildren(profile);
            document.title = member.name + ' | Team | Servora Technologies';
        } else {
            const message = document.createElement('div');
            message.className = 'glass-card rounded-2xl p-8 text-center';

            const heading = document.createElement('h1');
            heading.id = 'team-profile-heading';
            heading.className = 'text-2xl font-bold text-white mb-3';
            heading.textContent = 'Team member not found';

            const description = document.createElement('p');
            description.className = 'text-slateText mb-6';
            description.textContent = 'Choose a profile from the team page to see their role details.';

            const teamLink = document.createElement('a');
            teamLink.href = 'team.html';
            teamLink.className = 'btn-electric-pill px-6 py-2.5 rounded-full text-sm';
            teamLink.textContent = 'Meet the team';

            message.append(heading, description, teamLink);
            memberProfile.replaceChildren(message);
            document.title = 'Team member not found | Servora Technologies';
        }
    }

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