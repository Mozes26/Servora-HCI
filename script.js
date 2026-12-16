(function () {
    const projectTitles = {
        'projects': 'Projects | Servora Technologies',
        'project-elimupay': 'ElimuPay Student Funding Platform | Servora Technologies',
        'elimupay-problem': 'Problem Domain — ElimuPay Student Funding Platform | Servora Technologies',
        'elimupay-alternatives': 'Design Alternatives — ElimuPay Student Funding Platform | Servora Technologies',
        'elimupay-slides': 'Slides & Deliverables — ElimuPay Student Funding Platform | Servora Technologies',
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

    function loadPresentation() {
        if (!pptFrame) return;
        const isPublicHttp = window.location.protocol.startsWith('http') &&
                             !['localhost', '127.0.0.1'].includes(window.location.hostname);

        if (isPublicHttp) {
            const publicPptUrl = new URL('elimupay-presentation.pptx', window.location.href).href;
            if (!pptFrame.src) {
                pptFrame.src = 'https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(publicPptUrl);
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

        const projectSectionNav = document.getElementById('project-section-nav');
        if (projectSectionNav) {
            const isElimuPayView = pageKey === 'project-elimupay' || pageKey.indexOf('elimupay-') === 0;
            projectSectionNav.hidden = !isElimuPayView;
            projectSectionNav.querySelectorAll('a[data-page]').forEach(function (link) {
                if (link.dataset.page === pageKey) {
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        }

        document.querySelectorAll('.page-view').forEach(view => {
            view.hidden = (view.id !== 'view-' + pageKey);
        });

        if (pageKey === 'elimupay-slides') {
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
            role: 'Chief Executive Officer',
            image: 'brian-mwangi.jpeg',
            summary: 'Leads Servora’s company direction and strategic priorities, championing human-centred research and digital services that respond to real user needs.',
            focus: ['Company strategy and leadership', 'Human-centred research', 'Digital service direction'],
            github: 'https://github.com/brian-code-lab',
            linkedin: 'https://www.linkedin.com/in/brian-6139a6363/'
        },
        victor: {
            name: 'Victor Bundi',
            role: 'Chief Technology Officer',
            image: 'image2.jpeg',
            summary: 'Leads technology strategy and systems architecture, guiding the technical foundations behind Servora’s digital products and services.',
            focus: ['Technology strategy', 'Systems architecture', 'Technical delivery'],
            github: 'https://github.com/victorbundik',
            linkedin: 'https://www.linkedin.com/in/victor-bundi-119542349/'
        },
        moses: {
            name: 'Moses Nyamanyi',
            role: 'Chief Product & Experience Officer',
            image: 'image3.jpeg',
            summary: 'Leads product direction and experience design, connecting user needs with clear information architecture and intuitive interactions.',
            focus: ['Product strategy', 'Information architecture', 'User experience design'],
            github: 'https://github.com/mozes26',
            linkedin: 'https://www.linkedin.com/in/moses-nyamanyi-328694264/'
        },
        winnie: {
            name: 'Winnie Maina',
            role: 'Director of Usability & Responsible Design',
            image: 'image4.jpeg',
            summary: 'Directs usability evaluation and responsible design practices, helping ensure Servora’s digital experiences are useful, inclusive, and thoughtfully designed.',
            focus: ['Usability and quality evaluation', 'Responsible design', 'Inclusive user experiences'],
            github: 'https://github.com/winny-ossy',
            linkedin: 'https://www.linkedin.com/in/winnie-maina-2a5a9426b/'
        }
    };

    const memberProfile = document.getElementById('member-profile');
    if (memberProfile) {
        const memberId = new URLSearchParams(window.location.search).get('member');
        const member = Object.prototype.hasOwnProperty.call(memberProfiles, memberId)
            ? memberProfiles[memberId]
            : null;
        const memberIds = Object.keys(memberProfiles);
        const memberNavigationLinks = document.getElementById('member-navigation-links');

        if (memberNavigationLinks) {
            memberIds.forEach(function (id) {
                const profile = memberProfiles[id];
                const link = document.createElement('a');
                link.href = 'team-member.html?member=' + encodeURIComponent(id);
                link.className = 'team-profile-nav-link';
                link.textContent = profile.name;
                if (id === memberId) {
                    link.setAttribute('aria-current', 'page');
                }
                memberNavigationLinks.appendChild(link);
            });
        }

        if (member) {
            const currentIndex = memberIds.indexOf(memberId);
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

            const socialLinks = document.createElement('nav');
            socialLinks.className = 'flex flex-wrap justify-center gap-3 mt-8';
            socialLinks.setAttribute('aria-label', member.name + ' social profiles');

            [
                { label: 'GitHub', url: member.github },
                { label: 'LinkedIn', url: member.linkedin }
            ].forEach(function (social) {
                const link = document.createElement('a');
                link.href = social.url;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.className = 'btn-outline-pill px-5 py-2.5 rounded-full text-sm font-semibold';
                link.setAttribute('aria-label', member.name + ' on ' + social.label + ' (opens in a new tab)');
                link.textContent = social.label + ' ↗';
                socialLinks.appendChild(link);
            });

            const profilePager = document.createElement('nav');
            profilePager.className = 'team-profile-pager mt-10 pt-6 border-t border-white/[0.08]';
            profilePager.setAttribute('aria-label', 'Previous and next team profiles');

            const previousId = memberIds[(currentIndex - 1 + memberIds.length) % memberIds.length];
            const nextId = memberIds[(currentIndex + 1) % memberIds.length];

            [
                { id: previousId, label: 'Previous profile', direction: '←' },
                { id: nextId, label: 'Next profile', direction: '→' }
            ].forEach(function (item) {
                const link = document.createElement('a');
                link.href = 'team-member.html?member=' + encodeURIComponent(item.id);
                link.className = 'team-profile-pager-link glass-card glass-card-interactive rounded-xl p-4';

                const direction = document.createElement('span');
                direction.className = 'block text-xs text-slateText mb-1';
                direction.textContent = item.direction + ' ' + item.label;

                const targetName = document.createElement('span');
                targetName.className = 'block font-semibold text-white';
                targetName.textContent = memberProfiles[item.id].name;

                link.append(direction, targetName);
                profilePager.appendChild(link);
            });

            profile.append(imageFrame, name, role, summaryHeading, summary, focusHeading, focusList, socialLinks, profilePager);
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