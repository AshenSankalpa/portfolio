document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       THEME SYSTEM (LIGHT/DARK MODE TOGGLING & STATE RETRIEVAL)
       ========================================================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check localStorage or system settings for theme
    const getStoredTheme = () => {
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme) {
            return storedTheme;
        }
        // Fallback: Default to dark theme as requested by founders
        return 'dark-theme';
    };

    // Apply retrieved theme on initial load
    const initialTheme = getStoredTheme();
    body.className = initialTheme;

    // Toggle button event click
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light-theme');
        } else {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark-theme');
        }
    });

    /* ==========================================================================
       MOBILE NAVIGATION OVERLAY & BURGER ICON SPRING
       ========================================================================== */
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMobileMenu = () => {
        hamburgerMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    const closeMobileMenu = () => {
        hamburgerMenu.classList.remove('active');
        navMenu.classList.remove('active');
    };

    hamburgerMenu.addEventListener('click', toggleMobileMenu);
    
    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close mobile menu if clicked outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !hamburgerMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });

    /* ==========================================================================
       STICKY HEADER & SCROLL PROGRESS DYNAMICS
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');

    const handleScrollDynamics = () => {
        const scrollTop = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Sticking navbar on scroll
        if (scrollTop > 50) {
            navbar.classList.add('sticky-nav');
        } else {
            navbar.classList.remove('sticky-nav');
        }

        // Updating progress scrollbar width
        if (documentHeight > 0) {
            const scrollPercentage = (scrollTop / documentHeight) * 100;
            scrollProgress.style.width = `${scrollPercentage}%`;
        }

        // Show/Hide back-to-top button
        if (scrollTop > 600) {
            backToTop.style.opacity = '1';
            backToTop.style.transform = 'translateY(0)';
            backToTop.style.pointerEvents = 'auto';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.transform = 'translateY(15px)';
            backToTop.style.pointerEvents = 'none';
        }
    };

    window.addEventListener('scroll', handleScrollDynamics);
    handleScrollDynamics(); // Trigger initial execution

    /* ==========================================================================
       DYNAMIC TYPEWRITER STATUS CAROUSEL
       ========================================================================== */
    const typewriterElement = document.getElementById('typewriter');
    const words = [
        "Full Stack Developer",
        "Founder",
        "Software Engineer",
        "Entrepreneur",
        "Problem Solver"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const performTypingLoop = () => {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Quicker delete speed
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        // Word completed
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Hold full word in place
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 400; // Delay before starting next word
        }

        setTimeout(performTypingLoop, typingSpeed);
    };

    if (typewriterElement) {
        performTypingLoop();
    }

    /* ==========================================================================
       FRAMER MOTION STYLE SCROLL REVEAL OBSERVER
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       INTERACTIVE RUNTIME STATS COUNTER ACTION
       ========================================================================== */
    const statCards = document.querySelectorAll('.stat-card');
    let countersInitiated = false;

    const triggerCountUp = () => {
        const statsSection = document.getElementById('statistics');
        if (!statsSection) return;

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !countersInitiated) {
                countersInitiated = true;
                const numbers = document.querySelectorAll('.stat-number');
                
                numbers.forEach(num => {
                    const target = parseInt(num.getAttribute('data-target'), 10);
                    const isPercentage = num.textContent.includes('%') || target === 100;
                    let current = 0;
                    const duration = 2000; // Total 2s count length
                    const increment = target / (duration / 16); // ~60fps step length
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            num.textContent = Math.floor(current) + (isPercentage ? '%' : '+');
                            requestAnimationFrame(updateCounter);
                        } else {
                            num.textContent = target + (isPercentage ? '%' : '+');
                        }
                    };
                    
                    updateCounter();
                });
            }
        }, { threshold: 0.2 });

        observer.observe(statsSection);
    };

    triggerCountUp();

    /* ==========================================================================
       SKILLS PROGRESS BARS FILL REVEALER
       ========================================================================== */
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-inner');
    let skillsAnimated = false;

    const animateSkillBars = () => {
        if (!skillsSection) return;

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !skillsAnimated) {
                skillsAnimated = true;
                skillBars.forEach(bar => {
                    const targetWidth = bar.getAttribute('data-width');
                    bar.style.width = targetWidth;
                });
            }
        }, { threshold: 0.15 });

        observer.observe(skillsSection);
    };

    animateSkillBars();

    // Skills Tab Filtering
    const skillTabBtns = document.querySelectorAll('.skills-tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    skillTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button classes
            skillTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-tab');

            skillCards.forEach(card => {
                const cardCat = card.getAttribute('data-category');
                
                if (category === 'all' || cardCat === category) {
                    card.classList.remove('fade-out');
                    // Reset animation width in case tab transitions re-animate
                    if (skillsAnimated) {
                        const barInner = card.querySelector('.skill-bar-inner');
                        barInner.style.width = barInner.getAttribute('data-width');
                    }
                } else {
                    card.classList.add('fade-out');
                }
            });
        });
    });

    /* ==========================================================================
       ACTIVE LINK HIGHLIGHT SCROLL SPY OBSERVER
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    
    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-10% 0px -40% 0px'
    });

    sections.forEach(section => {
        scrollSpyObserver.observe(section);
    });

    /* ==========================================================================
       INTERACTIVE FILTER PROJECTS ARCHITECTURE
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const projectsGrid = document.getElementById('projects-grid');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state in buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('fade-out');
                    // Set timeout to avoid layout flashes during CSS grid shifts
                    setTimeout(() => {
                        card.style.display = 'flex';
                    }, 50);
                } else {
                    card.classList.add('fade-out');
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // Matches fade-out transition length
                }
            });
        });
    });

    /* ==========================================================================
       INTERACTIVE CLIPBOARD UTILITY FOR DETAILS
       ========================================================================== */
    const copyBtns = document.querySelectorAll('.copy-btn');

    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy');
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                // Success state feedback
                btn.classList.add('copied');
                const origSVG = btn.innerHTML;
                
                // Switch to checked double document icon representation
                btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
                
                setTimeout(() => {
                    btn.classList.remove('copied');
                    btn.innerHTML = origSVG;
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy to clipboard: ', err);
            });
        });
    });

    /* ==========================================================================
       CONTACT FORM VALIDATION & HIGH-FIDELITY INTERACTION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('btn-submit-form');

    // Validation patterns
    const emailRegex = /^[a-zA-Z0-0._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

    // Live validation helpers
    const inputs = contactForm.querySelectorAll('.form-input');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateInput(input);
        });
        
        input.addEventListener('input', () => {
            const group = input.parentElement;
            if (group.classList.contains('invalid')) {
                validateInput(input); // Clear errors in real-time if fixed
            }
        });
    });

    const validateInput = (input) => {
        const val = input.value.trim();
        const id = input.getAttribute('id');
        let isValid = true;

        if (input.hasAttribute('required') && val === '') {
            isValid = false;
        } else if (id === 'form-email' && !emailRegex.test(val)) {
            isValid = false;
        } else if (id === 'form-name' && val.length < 3) {
            isValid = false;
        } else if (id === 'form-subject' && val.length < 4) {
            isValid = false;
        } else if (id === 'form-message' && val.length < 10) {
            isValid = false;
        }

        const group = input.parentElement;
        if (!isValid) {
            group.classList.add('invalid');
        } else {
            group.classList.remove('invalid');
        }

        return isValid;
    };

    // Handle Form Submit
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;
        inputs.forEach(input => {
            const isValid = validateInput(input);
            if (!isValid) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            formFeedback.className = 'form-feedback error';
            formFeedback.textContent = 'Please correct the highlighted errors before submitting.';
            return;
        }

        // Mock Submission visual states
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        formFeedback.style.display = 'none';

        // Simulate network API submission request
        setTimeout(() => {
            // Success response
            submitBtn.classList.remove('loading');
            submitBtn.classList.add('success');
            
            formFeedback.className = 'form-feedback success';
            formFeedback.textContent = `Thank you, ${document.getElementById('form-name').value.split(' ')[0]}! Your message has been sent successfully. I will get back to you shortly.`;
            
            // Reset Form fields
            contactForm.reset();
            
            // Restore button visual state after 4 seconds
            setTimeout(() => {
                submitBtn.classList.remove('success');
                submitBtn.disabled = false;
            }, 4000);

        }, 1800); // 1.8 seconds processing visual latency
    });

    /* Set current calendar year dynamically in footer */
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
