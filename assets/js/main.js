/* 
   Abdul Samad - ERP & Business Solutions Developer Portfolio
   Interactivity & Logic
*/

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initScrollReveal();
    initStatsCounter();
    initProjectFilter();
    initProjectModal();
    initActiveNavLinks();
});

/* ==========================================
   Theme Management (Light / Dark Mode)
   ========================================== */
function initTheme() {
    const themeBtn = document.getElementById('theme-btn');
    if (!themeBtn) return;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        document.body.classList.add('light-theme');
    }

    // Theme toggle handler
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const currentTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
        localStorage.setItem('portfolio-theme', currentTheme);
    });
}

/* ==========================================
   Mobile Navigation Menu
   ========================================== */
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!mobileToggle || !navMenu) return;

    // Toggle menu
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Update menu icon (Hamburger vs Close)
        if (navMenu.classList.contains('active')) {
            mobileToggle.innerHTML = `
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>`;
        } else {
            mobileToggle.innerHTML = `
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
                    <line x1="4" y1="6" x2="20" y2="6"></line>
                    <line x1="4" y1="12" x2="20" y2="12"></line>
                    <line x1="4" y1="18" x2="20" y2="18"></line>
                </svg>`;
        }
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.innerHTML = `
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
                    <line x1="4" y1="6" x2="20" y2="6"></line>
                    <line x1="4" y1="12" x2="20" y2="12"></line>
                    <line x1="4" y1="18" x2="20" y2="18"></line>
                </svg>`;
        });
    });
}

/* ==========================================
   Scroll Reveal Animations
   ========================================== */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(element => {
        revealObserver.observe(element);
    });
}

/* ==========================================
   Statistics Counter Animation
   ========================================== */
function initStatsCounter() {
    const statsSection = document.querySelector('.stats-grid');
    const statNumbers = document.querySelectorAll('.stat-number');

    if (!statsSection || statNumbers.length === 0) return;

    let animated = false;

    const startCounting = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            if (isNaN(target)) return; // Skip non-numeric values (e.g. text stats)
            
            let count = 0;
            const duration = 2000; // 2 seconds
            const stepTime = Math.max(Math.floor(duration / target), 15);
            
            const timer = setInterval(() => {
                count += Math.ceil(target / (duration / stepTime));
                if (count >= target) {
                    stat.textContent = target + (stat.getAttribute('data-suffix') || '');
                    clearInterval(timer);
                } else {
                    stat.textContent = count + (stat.getAttribute('data-suffix') || '');
                }
            }, stepTime);
        });
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                startCounting();
                animated = true;
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    statsObserver.observe(statsSection);
}

/* ==========================================
   Project Filter functionality
   ========================================== */
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length === 0 || projectCards.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'flex';
                    // Trigger reflow for animation
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // match CSS transition time
                }
            });
        });
    });
}

/* ==========================================
   Projects Details Modals
   ========================================== */
const PROJECTS_DATA = {
    'insurance-erp': {
        title: 'Insurance ERP Platform',
        role: 'Software Engineer',
        image: 'assets/images/proj_insurance_erp.png',
        category: 'ERP & Finance',
        overview: 'Developed and enhanced financial ERP modules supporting multiple insurance products, including Life, Motor, and Health insurance operations.',
        contributions: [
            'Automated receivables and payout workflows to replace slow, manual checks.',
            'Incentive and commission calculation system based on custom insurance policy models.',
            'Reconciliation module to verify policy values against financial accounts.',
            'API integrations for processing external policy data and financial payment gateways.',
            'Comprehensive financial reporting dashboards representing business metrics.'
        ],
        impact: 'Reduced manual financial processing by approximately 30% and improved overall operational efficiency.',
        technology: ['PHP (CodeIgniter)', 'JavaScript', 'MySQL', 'PostgreSQL'],
        website: null
    },
    'event-membership': {
        title: 'Event & Membership Management Platform',
        role: 'Software Engineer',
        image: 'assets/images/proj_event_platform.png',
        category: 'Booking & Event',
        overview: 'Developed a robust web application to manage events, memberships, ticket bookings, charity initiatives, and e-commerce operations from a unified admin console.',
        contributions: [
            'Interactive event booking and seating reservation systems.',
            'Membership registration, pricing tiers, and automated renewals.',
            'QR code generator and scanner API for swift attendee event entry check-ins.',
            'Invoice generation system to produce professional receipts and bills instantly.',
            'Access control system specifying roles for administrators, event organizers, and members.'
        ],
        impact: 'Improved event operations, eliminated paper ticketing, and simplified attendee check-ins.',
        technology: ['PHP (CodeIgniter 4)', 'JavaScript', 'MySQL'],
        website: null
    },
    'easyinsure': {
        title: 'Insurance Quote Management System (EasyInsure)',
        role: 'Software Engineer',
        image: 'assets/images/proj_easyinsure.png',
        category: 'ERP & Finance',
        overview: 'Built a policy order entry system that automates premium calculations, coverage tracking, customer management, and financial operations.',
        contributions: [
            'Policy order management to track policies from creation to expiration.',
            'Customer details tracking database with transaction histories.',
            'Premium calculation engine that calculates premiums instantly based on age, coverage, and policy rules.',
            'Agent commission calculations to pay external brokers automatically.',
            'Receivables and payables tracking modules representing active balances.',
            'Rich business reports displaying performance charts.'
        ],
        impact: 'Automated order entries, accelerated premium math, and streamlined broker commission reports.',
        technology: ['PHP (CodeIgniter)', 'JavaScript', 'MySQL'],
        website: 'https://easyinsureindia.in'
    },
    'travelasure': {
        title: 'Travel Management Platform (Travelasure)',
        role: 'Software Engineer',
        image: 'assets/images/proj_travelasure.png',
        category: 'Booking & Event',
        overview: 'Developed a travel operations platform for managing customer entries, travel bookings, and operational workflows.',
        contributions: [
            'Customer management console tracking leads and booking profiles.',
            'Travel records tracking including flights, hotel vouchers, and transport details.',
            'Booking management workflows that update agent tasks sequentially.',
            'Interactive reports and analytics dashboards visualizing monthly sales volume.'
        ],
        impact: 'Streamlined travel bookings, eliminated physical document dependency, and digitized record lookups.',
        technology: ['PHP (CodeIgniter)', 'JavaScript', 'MySQL'],
        website: 'https://travelasure.trizoninfotech.com'
    },
    'great-toddlers': {
        title: 'Great Toddlers Website',
        role: 'Software Engineer & Designer',
        image: 'assets/images/proj_great_toddlers.png',
        category: 'Websites',
        overview: 'Designed and developed a responsive, beautiful daycare and daycare preschool website focused on improving online presence and parent engagement.',
        contributions: [
            'Stunning responsive design compatible with all devices (phones, tablets, desktops).',
            'Business branding integration (custom styling, typography, color harmony).',
            'Lead generation forms that capture parent inquiries for school tours.',
            'Informational content management facilitating simple text updates.'
        ],
        impact: 'Improved daycare online presence, heightened inquiries count, and eased parent-teacher communication portals.',
        technology: ['HTML5', 'CSS3', 'JavaScript', 'jQuery'],
        website: 'https://greattoddlers.com'
    }
};

function initProjectModal() {
    const modalOverlay = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body-content');
    const actionBtns = document.querySelectorAll('.project-action-btn');

    if (!modalOverlay || !closeBtn || !modalBody || actionBtns.length === 0) return;

    const openModal = (projectId) => {
        const data = PROJECTS_DATA[projectId];
        if (!data) return;

        // Construct HTML content
        let techBadges = data.technology.map(tech => `<span class="project-tech-tag">${tech}</span>`).join('');
        let contributionItems = data.contributions.map(item => `<li>${item}</li>`).join('');
        
        let websiteBtn = '';
        if (data.website) {
            websiteBtn = `
                <a href="${data.website}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    <span>Visit Live Website</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>`;
        }

        modalBody.innerHTML = `
            <div class="modal-img-container">
                <img src="${data.image}" alt="${data.title}">
            </div>
            <div class="modal-body">
                <div class="modal-header-info">
                    <span class="modal-tag">${data.category}</span>
                    <h3 class="modal-title">${data.title}</h3>
                    <span class="modal-role-badge">Role: ${data.role}</span>
                </div>
                
                <div>
                    <h4 class="modal-section-title">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                        Project Overview
                    </h4>
                    <p class="modal-desc-text">${data.overview}</p>
                </div>
                
                <div>
                    <h4 class="modal-section-title">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
                        Key Contributions
                    </h4>
                    <ul class="modal-bullet-list">${contributionItems}</ul>
                </div>
                
                <div>
                    <h4 class="modal-section-title">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                        Business Impact
                    </h4>
                    <div class="modal-impact-box">
                        <svg class="modal-impact-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                        <p class="modal-impact-text"><strong>Value Delivered:</strong> ${data.impact}</p>
                    </div>
                </div>

                <div>
                    <h4 class="modal-section-title">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
                        Technologies Used
                    </h4>
                    <div class="project-tech-list" style="margin-top: 10px;">
                        ${techBadges}
                    </div>
                </div>

                ${websiteBtn ? `<div class="modal-footer">${websiteBtn}</div>` : ''}
            </div>
        `;

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop page scrolling
    };

    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Resume scrolling
        // Clear body content after transition
        setTimeout(() => {
            modalBody.innerHTML = '';
        }, 300);
    };

    // Click to open
    actionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            openModal(id);
        });
    });

    // Close listeners
    closeBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // ESC key closes modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
}



/* ==========================================
   Navbar Links Active Class Sync on Scroll
   ========================================== */
function initActiveNavLinks() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Buffer to activate slightly early
            if (pageYOffset >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}
