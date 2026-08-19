/* ==========================================================================
   DYNAMIC 3D PORTFOLIO INTERACTIONS
   Project: 3D Portfolio - Sakthi Sanjai R M
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. DYNAMIC PARTICLE MATRIX CANVAS BACKGROUND --- */
    const canvas = document.getElementById('bgParticles');
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const particleCount = 65; 

    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4; 
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }

        draw() {
            const themeColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#6c5ce7';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = themeColor;
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    let mouse = { x: null, y: null, radius: 140 };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    const animateParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const themeColorRGB = getComputedStyle(document.body).getPropertyValue('--primary-rgb').trim() || '108, 92, 231';
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 100) {
                    const alpha = (1 - dist / 100) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(${themeColorRGB}, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }

            if (mouse.x !== null) {
                const dx = particles[i].x - mouse.x;
                const dy = particles[i].y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < mouse.radius) {
                    const alpha = (1 - dist / mouse.radius) * 0.25;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(${themeColorRGB}, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animateParticles);
    };
    animateParticles();


    /* --- 2. THEME MANAGER --- */
    const themeBtn = document.getElementById('themeBtn');
    const themeMenu = document.getElementById('themeMenu');
    const themeOptions = document.querySelectorAll('.theme-option');
    const body = document.body;

    themeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        themeMenu.classList.toggle('show');
    });

    document.addEventListener('click', () => {
        themeMenu.classList.remove('show');
    });

    const switchTheme = (themeName) => {
        const themeClasses = ['theme-midnight', 'theme-emerald', 'theme-nebula', 'theme-cyber', 'theme-light'];
        body.classList.remove(...themeClasses);
        body.classList.add(`theme-${themeName}`);
        localStorage.setItem('portfolio-theme', themeName);
        
        themeOptions.forEach(opt => {
            if (opt.getAttribute('data-theme') === themeName) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
        });
    };

    themeOptions.forEach(option => {
        option.addEventListener('click', () => {
            const theme = option.getAttribute('data-theme');
            switchTheme(theme);
        });
    });

    const cachedTheme = localStorage.getItem('portfolio-theme') || 'midnight';
    switchTheme(cachedTheme);


    /* --- 3. HEADER SCROLL EFFECT & ACTIVE STATE --- */
    const header = document.querySelector('.main-header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        let currentSectionId = '';
        sections.forEach(sec => {
            const sectionTop = sec.offsetTop - 150;
            const sectionHeight = sec.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSectionId)) {
                link.classList.add('active');
            }
        });
    });


    /* --- 4. MOBILE MENU TOGGLE --- */
    const navToggle = document.getElementById('navToggle');
    const navbar = document.getElementById('navbar');

    navToggle.addEventListener('click', () => {
        navbar.classList.toggle('show');
        const icon = navToggle.querySelector('i');
        if (navbar.classList.contains('show')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars-staggered';
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('show');
            navToggle.querySelector('i').className = 'fa-solid fa-bars-staggered';
        });
    });


    /* --- 5. TYPEWRITER ANIMATION (HERO) --- */
    const typewriterElement = document.getElementById('typewriter');
    const words = ["scalable Java backends.", "automated testing grids.", "responsive web interfaces.", "clean software architectures."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const performTypewriter = () => {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500;
        }

        setTimeout(performTypewriter, typingSpeed);
    };

    if (typewriterElement) {
        performTypewriter();
    }


    /* --- 6. INTERSECTION OBSERVER FOR SCROLL REVEALS --- */
    const revealItems = document.querySelectorAll('.animate-on-scroll');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.15,
        rootMargin: '0px'
    });

    revealItems.forEach(item => {
        revealObserver.observe(item);
    });


    /* --- 7. DYNAMIC SKILLS WALL TAB FILTERING --- */
    const skillsGrid = document.getElementById('skillsGrid');
    const skillCards = skillsGrid.querySelectorAll('.skill-card');
    const skillsTabs = document.querySelectorAll('.skills-tab');

    skillsTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            skillsTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('dimmed-skill');
                } else {
                    card.classList.add('dimmed-skill');
                }
            });
        });
    });


    /* --- 8. DYNAMIC PROJECT GRID FILTERING --- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('#projectsGrid .project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const activeFilter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const projectCategory = card.getAttribute('data-category');

                if (activeFilter === 'all' || projectCategory === activeFilter) {
                    card.style.display = 'flex';
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });


    /* --- 9. ACHIEVEMENTS & CERTIFICATIONS CAROUSEL --- */
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const dotsContainer = document.getElementById('carouselDots');
    const carouselItems = document.querySelectorAll('.carousel-item');

    let currentSlideIndex = 0;
    
    const getSlidesCount = () => {
        const isMobile = window.innerWidth <= 900;
        return isMobile ? carouselItems.length : Math.ceil(carouselItems.length / 2);
    };

    const renderCarouselDots = () => {
        dotsContainer.innerHTML = '';
        const slidesCount = getSlidesCount();
        for (let i = 0; i < slidesCount; i++) {
            const dot = document.createElement('div');
            dot.className = `carousel-dot-indicator ${i === currentSlideIndex ? 'active' : ''}`;
            dot.setAttribute('data-index', i);
            dot.addEventListener('click', () => {
                moveToSlide(i);
            });
            dotsContainer.appendChild(dot);
        }
    };

    const moveToSlide = (index) => {
        currentSlideIndex = index;
        const isMobile = window.innerWidth <= 900;
        let translatePercentage = 0;

        if (isMobile) {
            translatePercentage = -index * 103.5;
        } else {
            translatePercentage = -index * 102.2;
        }

        track.style.transform = `translateX(${translatePercentage}%)`;
        
        const dots = dotsContainer.querySelectorAll('.carousel-dot-indicator');
        dots.forEach((dot, idx) => {
            if (idx === currentSlideIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    nextBtn.addEventListener('click', () => {
        const totalSlides = getSlidesCount();
        if (currentSlideIndex < totalSlides - 1) {
            moveToSlide(currentSlideIndex + 1);
        } else {
            moveToSlide(0);
        }
    });

    prevBtn.addEventListener('click', () => {
        const totalSlides = getSlidesCount();
        if (currentSlideIndex > 0) {
            moveToSlide(currentSlideIndex - 1);
        } else {
            moveToSlide(totalSlides - 1);
        }
    });

    renderCarouselDots();

    window.addEventListener('resize', () => {
        renderCarouselDots();
        moveToSlide(Math.min(currentSlideIndex, getSlidesCount() - 1));
    });


    /* --- 10. RETRO INTERACTIVE TERMINAL SIMULATOR --- */
    const terminalBody = document.getElementById('terminalBody');
    const terminalInput = document.getElementById('terminalInput');
    const terminalClearBtn = document.getElementById('terminalClearBtn');

    terminalBody.addEventListener('click', () => {
        terminalInput.focus();
    });

    terminalClearBtn.addEventListener('click', () => {
        clearTerminalHistory();
    });

    const executeTerminalCommand = (rawInput) => {
        const trimmedInput = rawInput.trim();
        if (trimmedInput === '') return;

        writeLineToTerminal(`sakthisanjai@portfolio:~$ ${trimmedInput}`, 'text-system');

        const parts = trimmedInput.split(' ');
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        switch (cmd) {
            case 'help':
                writeLineToTerminal(`
Available Commands:
  [1] about    - Show short resume intro
  [2] skills   - List technologies in the stack
  [3] projects - View details of selected works
  [4] contact  - Retrieve contact credentials
  [5] theme    - Select stylesheet theme. Use theme [midnight|emerald|nebula|cyber|light]
  [6] clear    - Flush terminal history logs
  [7] date     - Show local timestamp
  [8] secret   - Run a developer easter egg
                `, 'text-output');
                break;
            case 'about':
                writeLineToTerminal(`
Name       : Sakthi Sanjai R M
Role       : Software Engineer (Java, QA Automation, React)
Education  : B.E in Computer Science and Engineering (2026, VSB College, CGPA: 7.5)
Summary    : Enthusiastic developer with experience building scripts at Cognizant 
             and Brainery Spot. Eager to solve complex challenges and implement 
             quality-driven applications.
                `, 'text-output');
                break;
            case 'skills':
                writeLineToTerminal(`
Languages       : Java (Advanced), JavaScript (ES6)
Web & UI        : React, HTML5, CSS3, Flexbox/Grid
Backend & SQL   : Spring Framework, MySQL, PL/SQL
QA Automation   : Selenium WebDriver, TestNG, POM Architecture
Tools           : Git, GitHub, Maven, Eclipse, VS Code
                `, 'text-output');
                break;
            case 'projects':
                writeLineToTerminal(`
1. Type-X Speed Game: HTML, CSS, JavaScript typing test tool. Calculates accuracy and WPM dynamically.
2. Automated Testing Suite: Java, Selenium, TestNG framework. Implemented POM for clean page interfaces.
3. Space Mission Learning Portal: Structured logic paths and database mappings to custom learning flows.
4. AI Renewable Energy: Chart.js and React dashboard plotting dynamic solar workloads.
                `, 'text-output');
                break;
            case 'contact':
                writeLineToTerminal(`
Email    : sakthisanjairm@gmail.com
Phone    : +91 9894970433
GitHub   : https://github.com/sakthisanjairm
LinkedIn : https://www.linkedin.com/in/sakthi-sanjai-r-m-7393432a1
Location : Mayiladuthurai, Tamil Nadu, India
                `, 'text-output');
                break;
            case 'clear':
                clearTerminalHistory();
                break;
            case 'date':
                writeLineToTerminal(`Current Time: ${new Date().toString()}`, 'text-output');
                break;
            case 'theme':
                if (args.length === 0) {
                    writeLineToTerminal('Please specify a theme. Usage: theme [midnight|emerald|nebula|cyber|light]', 'text-error');
                } else {
                    const selectedTheme = args[0].toLowerCase();
                    const availableThemes = ['midnight', 'emerald', 'nebula', 'cyber', 'light'];
                    if (availableThemes.includes(selectedTheme)) {
                        switchTheme(selectedTheme);
                        writeLineToTerminal(`Theme switched to [${selectedTheme}] successfully!`, 'text-output');
                    } else {
                        writeLineToTerminal(`Theme [${selectedTheme}] not recognized. Choose from: ${availableThemes.join(', ')}`, 'text-error');
                    }
                }
                break;
            case 'secret':
                writeLineToTerminal(`
Initializing Matrix override...
Searching for the White Rabbit...
System secure. Coffee levels: 100%. Keep coding! 💻☕
                `, 'text-output');
                break;
            case 'sudo':
                writeLineToTerminal('Nice try! You do not have root access in this universe.', 'text-error');
                break;
            default:
                writeLineToTerminal(`Command [${trimmedInput}] not found. Type 'help' to view available entries.`, 'text-error');
                break;
        }

        terminalBody.scrollTop = terminalBody.scrollHeight;
    };

    const writeLineToTerminal = (text, className) => {
        const line = document.createElement('div');
        line.className = `terminal-line ${className}`;
        line.textContent = text;
        terminalBody.appendChild(line);
    };

    const clearTerminalHistory = () => {
        terminalBody.innerHTML = `
            <div class="terminal-line text-system">Welcome to Sakthi Sanjai's Interactive Console [Version 1.0.0]</div>
            <div class="terminal-line text-system">Type <span class="highlight-cmd">help</span> for a list of available commands.</div>
            <div class="terminal-line text-system mb-3">------------------------------------------------------------</div>
        `;
    };

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const inputVal = terminalInput.value;
            executeTerminalCommand(inputVal);
            terminalInput.value = '';
        }
    });


    /* --- 11. DYNAMIC RESUME DOWNLOAD TRIGGER --- */
    const downloadResumeBtn = document.getElementById('downloadResumeBtn');

    if (downloadResumeBtn) {
        downloadResumeBtn.addEventListener('click', () => {
            showToast('Download Started', 'Downloading your professional resume PDF...', 'success');
        });
    }


    /* --- 12. CONTACT FORM VALIDATOR & SUBMISSION TOAST --- */
    const contactForm = document.getElementById('portfolioContactForm');
    const submitBtn = document.getElementById('formSubmitBtn');

    const fields = {
        name: { input: document.getElementById('formName'), error: document.getElementById('nameError') },
        email: { input: document.getElementById('formEmail'), error: document.getElementById('emailError') },
        subject: { input: document.getElementById('formSubject'), error: document.getElementById('subjectError') },
        message: { input: document.getElementById('formMessage'), error: document.getElementById('messageError') }
    };

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    const validateField = (fieldKey) => {
        const field = fields[fieldKey];
        const value = field.input.value.trim();
        const parent = field.input.closest('.form-group');

        let isValid = true;

        if (value === '') {
            isValid = false;
            field.error.textContent = `${fieldKey.charAt(0).toUpperCase() + fieldKey.slice(1)} is required`;
        } else if (fieldKey === 'email' && !validateEmail(value)) {
            isValid = false;
            field.error.textContent = 'Please enter a valid email address';
        }

        if (!isValid) {
            parent.classList.add('invalid');
        } else {
            parent.classList.remove('invalid');
        }

        return isValid;
    };

    Object.keys(fields).forEach(key => {
        fields[key].input.addEventListener('blur', () => {
            validateField(key);
        });
        
        fields[key].input.addEventListener('input', () => {
            const parent = fields[key].input.closest('.form-group');
            parent.classList.remove('invalid');
        });
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;
        
        Object.keys(fields).forEach(key => {
            const isFieldValid = validateField(key);
            if (!isFieldValid) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            submitBtn.disabled = true;
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;

            setTimeout(() => {
                showToast(
                    'Message Received!', 
                    `Thanks, ${fields.name.input.value.trim()}! I've logged your request regarding "${fields.subject.input.value.trim()}" and will get back to you shortly.`, 
                    'success'
                );

                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                
                Object.keys(fields).forEach(key => {
                    fields[key].input.closest('.form-group').classList.remove('invalid');
                });
            }, 1200);
        } else {
            showToast('Form Error', 'Please correct the validation errors in the fields and try again.', 'error');
        }
    });


    /* --- 13. TOAST NOTIFICATION CREATION ENGINE --- */
    const toastContainer = document.getElementById('toastContainer');

    const showToast = (title, text, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const iconClass = type === 'success' ? 'fa-regular fa-circle-check' : 'fa-solid fa-triangle-exclamation';

        toast.innerHTML = `
            <span class="toast-icon"><i class="${iconClass}"></i></span>
            <div class="toast-body">
                <div class="toast-title">${title}</div>
                <div class="toast-text">${text}</div>
            </div>
            <span class="toast-close" aria-label="Close Toast"><i class="fa-solid fa-xmark"></i></span>
            <div class="toast-progress"></div>
        `;

        toastContainer.appendChild(toast);

        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => {
            toast.remove();
        });

        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.3s forwards';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 4000);
    };

    const currentYearEl = document.getElementById('currentYear');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }


    /* --- 14. TRUE 3D CARD TILT ENGINE --- */
    const tiltCards = document.querySelectorAll('.card-3d');

    const handleTilt = (e, card) => {
        // Exclude skills grid cards from mouse tilt to avoid conflicts with 3D isometric transition rotations
        if (card.closest('.skills-isometric-grid')) return;

        const rect = card.getBoundingClientRect();
        
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const cardWidth = rect.width;
        const cardHeight = rect.height;
        
        const centerX = cardWidth / 2;
        const centerY = cardHeight / 2;
        
        const maxTilt = 10; 
        const tiltX = ((centerY - y) / centerY) * maxTilt;
        const tiltY = ((x - centerX) / centerX) * maxTilt;
        
        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        
        const sheen = card.querySelector('.card-sheen');
        if (sheen) {
            sheen.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.12) 0%, transparent 75%)`;
        }
    };

    const resetTilt = (card) => {
        if (card.closest('.skills-isometric-grid')) return;
        
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        const sheen = card.querySelector('.card-sheen');
        if (sheen) {
            sheen.style.background = 'transparent';
        }
    };

    const init3DTilt = () => {
        const isDesktop = window.innerWidth > 900;
        
        tiltCards.forEach(card => {
            card.removeEventListener('mousemove', card._mousemoveHandler);
            card.removeEventListener('mouseleave', card._mouseleaveHandler);

            if (isDesktop) {
                card._mousemoveHandler = (e) => handleTilt(e, card);
                card._mouseleaveHandler = () => resetTilt(card);

                card.addEventListener('mousemove', card._mousemoveHandler);
                card.addEventListener('mouseleave', card._mouseleaveHandler);
            } else {
                card.style.transform = 'none';
            }
        });
    };

    init3DTilt();


    /* --- 15. 3D FLOATING PARALLAX DECORATIVE SHARDS --- */
    const parallaxShards = document.querySelectorAll('.parallax-shard');

    const handleBackgroundParallax = (e) => {
        const isDesktop = window.innerWidth > 900;
        if (!isDesktop) return;

        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        
        parallaxShards.forEach(shard => {
            const depth = parseFloat(shard.getAttribute('data-depth')) || 0.1;
            
            const moveX = ((mouseX - windowWidth / 2) * depth) / 10;
            const moveY = ((mouseY - windowHeight / 2) * depth) / 10;
            
            shard.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    };

    document.addEventListener('mousemove', handleBackgroundParallax);

    window.addEventListener('resize', () => {
        init3DTilt();
    });
});
