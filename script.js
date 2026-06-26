// ==================== Language Management ====================
class LanguageManager {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'zh-TW';
        this.translations = {
            'zh-TW': {
                'home': '首頁',
                'about': '關於我',
                'Interests': '興趣',
                'works': '作品集',
                'contact': '聯絡我',
                'Hi, I\'m': '你好，我是',
                'Chen Siyu': '陳思語',
                'Dental Medicine Student | Healthcare Innovator | Passionate Learner': '牙醫系學生 | 醫療創新者 | 熱情學習者',
                'Dedicated to excellence in dentistry with a commitment to patient care and continuous learning in oral healthcare.': '致力於卓越牙醫實踐，以患者護理和口腔醫學持續進步為承諾',
                'Scroll to explore': '向下滾動探索',
                'About Me': '關於我',
                'My Journey': '我的旅程',
                'I\'m a first-year dental medicine student at Taipei Medical University, passionate about delivering excellent patient care and advancing oral healthcare. With strong foundational knowledge in biomedical sciences and a commitment to continuous learning, I aspire to become a dedicated healthcare professional who makes a positive difference in people\'s lives.': '我是台北醫學大學牙醫學系大一新生，致力於提供優秀的患者護理，推進口腔醫學發展。擁有堅實的生物醫學科學基礎知識，並承諾持續學習，渴望成為一位能為患者健康帶來正面改變的專業醫療人員。',
                'Skills': '技能',
                '前端開發': '前端開發',
                '後端開發': '後端開發',
                'UI/UX Design': 'UI/UX設計',
                'UI/UX設計': 'UI/UX設計',
                '項目管理': '項目管理',
                'Experience': '工作經歷',
                'Senior Full-Stack Developer': '資深全端開發者',
                'At Tech Innovations Corp': '科技創新公司',
                'Leading development of enterprise-scale web applications, mentoring junior developers, and architecting scalable solutions.': '領導企業級網頁應用開發，指導初級開發者，設計可擴展的解決方案。',
                'Full-Stack Developer': '全端開發者',
                'At Digital Solutions Ltd': '數位解決方案公司',
                'Developed 15+ web projects, improved performance by 40%, managed cross-functional teams.': '開發15個以上的網頁項目，性能提升40%，管理跨職能團隊。',
                'Junior Developer': '初級開發者',
                'At Web Design Studio': '網頁設計工作室',
                'Learned full-stack development, built responsive websites, collaborated with designers.': '學習全端開發，建立響應式網站，與設計師合作。',
                'Featured Works': '精選作品',
                'Interests & Hobbies': '興趣與愛好',
                'Technoblade Fan': 'Technoblade 粉絲',
                'Admire the legendary skills and strategic gameplay of Technoblade in Minecraft. Inspired by his dedication and passion for the game.': '欣賞 Technoblade 在 Minecraft 中的傳奇技術和戰略遊戲風格。受到他對遊戲的執著和熱情啟發。',
                'Gaming & Entertainment': '遊戲與娛樂',
                'Passionate about video games and content creators. Enjoy watching gameplay streams and gaming tournaments for both entertainment and learning strategies.': '熱愛電子遊戲和內容創作者。喜歡觀看遊戲直播和電競賽事，既為了娛樂也為了學習策略。',
                'Online Communities': '線上社群',
                'Active in gaming and fan communities. Enjoy connecting with like-minded people who share passion for gaming and content creators.': '活躍於遊戲和粉絲社群。喜歡與志同道合的人交流，分享對遊戲和內容創作者的熱情。',
                'Web': '網頁',
                'App': '應用',
                'Design': '設計',
                'E-Commerce Platform': '電商平台',
                'Modern online store with real-time inventory management': '現代化線上購物平台，支持實時庫存管理',
                'View Project': '查看項目',
                'Task Management App': '任務管理應用',
                'Collaborative app for teams to organize and track projects': '協作式應用，幫助團隊組織和追蹤項目',
                'Brand Identity Design': '品牌識別設計',
                'Complete brand design system for startup company': '創業公司的完整品牌設計系統',
                'Analytics Dashboard': '分析儀表板',
                'Real-time data visualization and reporting platform': '實時數據可視化和報告平台',
                'Social Network': '社交網絡',
                'Community platform connecting creators and audiences': '連接創作者和觀眾的社區平台',
                'Mobile App Design': '行動應用設計',
                'Fitness tracking app with interactive UI components': '具有互動式UI組件的健身追蹤應用',
                'Get In Touch': '聯絡我',
                'Let\'s work together': '讓我們一起創造',
                'Have a project in mind? Let\'s collaborate and create something amazing together.': '有項目想法嗎？讓我們一起合作創造令人驚艷的作品。',
                'Email': '電郵',
                'Phone': '電話',
                'Location': '位置',
                'Taiwan, Asia': '台灣',
                'Follow Me': '關注我',
                'GitHub': 'GitHub',
                'LinkedIn': 'LinkedIn',
                'Twitter': 'Twitter',
                'Instagram': 'Instagram',
                'Name': '姓名',
                'Your name': '你的姓名',
                'Your email': '你的電郵',
                'Subject': '主題',
                'Project subject': '項目主題',
                'Message': '訊息',
                'Tell me about your project...': '請告訴我你的項目...',
                'Send Message': '發送訊息',
                '© 2024 Chen Siyu. All rights reserved.': '© 2024 陳思語。版權所有。',
                'Designed & Developed with passion': '用熱情設計與開發',
                'Code': '代碼',
                'Design': '設計',
                'Innovation': '創新',
            },
            'en': {
                'home': 'Home',
                'about': 'About',
                'Interests': 'Interests',
                'works': 'Works',
                'contact': 'Contact',
                'Hi, I\'m': 'Hi, I\'m',
                'Chen Siyu': 'Chen Siyu',
                'Full-Stack Developer | Design Enthusiast | Creative Problem Solver': 'Full-Stack Developer | Design Enthusiast | Creative Problem Solver',
                'Crafting beautiful, functional digital experiences with passion for clean code and thoughtful design.': 'Crafting beautiful, functional digital experiences with passion for clean code and thoughtful design.',
                'Scroll to explore': 'Scroll to explore',
                'About Me': 'About Me',
                'My Story': 'My Story',
                'I\'m a passionate developer with 5+ years of experience in building web applications. Started my journey at age 12 by tinkering with HTML, and haven\'t stopped since. I love transforming complex problems into elegant solutions.': 'I\'m a passionate developer with 5+ years of experience in building web applications. Started my journey at age 12 by tinkering with HTML, and haven\'t stopped since. I love transforming complex problems into elegant solutions.',
                'Skills': 'Skills',
                '前端開發': 'Frontend Development',
                '後端開發': 'Backend Development',
                'UI/UX Design': 'UI/UX Design',
                'UI/UX設計': 'UI/UX Design',
                '項目管理': 'Project Management',
                'Experience': 'Experience',
                'Senior Full-Stack Developer': 'Senior Full-Stack Developer',
                'At Tech Innovations Corp': 'At Tech Innovations Corp',
                'Leading development of enterprise-scale web applications, mentoring junior developers, and architecting scalable solutions.': 'Leading development of enterprise-scale web applications, mentoring junior developers, and architecting scalable solutions.',
                'Full-Stack Developer': 'Full-Stack Developer',
                'At Digital Solutions Ltd': 'At Digital Solutions Ltd',
                'Developed 15+ web projects, improved performance by 40%, managed cross-functional teams.': 'Developed 15+ web projects, improved performance by 40%, managed cross-functional teams.',
                'Junior Developer': 'Junior Developer',
                'At Web Design Studio': 'At Web Design Studio',
                'Learned full-stack development, built responsive websites, collaborated with designers.': 'Learned full-stack development, built responsive websites, collaborated with designers.',
                'Featured Works': 'Featured Works',
                'Interests & Hobbies': 'Interests & Hobbies',
                'Technoblade Fan': 'Technoblade Fan',
                'Admire the legendary skills and strategic gameplay of Technoblade in Minecraft. Inspired by his dedication and passion for the game.': 'Admire the legendary skills and strategic gameplay of Technoblade in Minecraft. Inspired by his dedication and passion for the game.',
                'Gaming & Entertainment': 'Gaming & Entertainment',
                'Passionate about video games and content creators. Enjoy watching gameplay streams and gaming tournaments for both entertainment and learning strategies.': 'Passionate about video games and content creators. Enjoy watching gameplay streams and gaming tournaments for both entertainment and learning strategies.',
                'Online Communities': 'Online Communities',
                'Active in gaming and fan communities. Enjoy connecting with like-minded people who share passion for gaming and content creators.': 'Active in gaming and fan communities. Enjoy connecting with like-minded people who share passion for gaming and content creators.',
                'Web': 'Web',
                'App': 'App',
                'Design': 'Design',
                'E-Commerce Platform': 'E-Commerce Platform',
                'Modern online store with real-time inventory management': 'Modern online store with real-time inventory management',
                'View Project': 'View Project',
                'Task Management App': 'Task Management App',
                'Collaborative app for teams to organize and track projects': 'Collaborative app for teams to organize and track projects',
                'Brand Identity Design': 'Brand Identity Design',
                'Complete brand design system for startup company': 'Complete brand design system for startup company',
                'Analytics Dashboard': 'Analytics Dashboard',
                'Real-time data visualization and reporting platform': 'Real-time data visualization and reporting platform',
                'Social Network': 'Social Network',
                'Community platform connecting creators and audiences': 'Community platform connecting creators and audiences',
                'Mobile App Design': 'Mobile App Design',
                'Fitness tracking app with interactive UI components': 'Fitness tracking app with interactive UI components',
                'Get In Touch': 'Get In Touch',
                'Let\'s work together': 'Let\'s work together',
                'Have a project in mind? Let\'s collaborate and create something amazing together.': 'Have a project in mind? Let\'s collaborate and create something amazing together.',
                'Email': 'Email',
                'Phone': 'Phone',
                'Location': 'Location',
                'Taiwan, Asia': 'Taiwan, Asia',
                'Follow Me': 'Follow Me',
                'GitHub': 'GitHub',
                'LinkedIn': 'LinkedIn',
                'Twitter': 'Twitter',
                'Instagram': 'Instagram',
                'Name': 'Name',
                'Your name': 'Your name',
                'Your email': 'Your email',
                'Subject': 'Subject',
                'Project subject': 'Project subject',
                'Message': 'Message',
                'Tell me about your project...': 'Tell me about your project...',
                'Send Message': 'Send Message',
                '© 2024 Chen Siyu. All rights reserved.': '© 2024 Chen Siyu. All rights reserved.',
                'Designed & Developed with passion': 'Designed & Developed with passion',
                'Code': 'Code',
                'Design': 'Design',
                'Innovation': 'Innovation',
            }
        };
        this.init();
    }

    init() {
        this.setLanguage(this.currentLang);
    }

    setLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('language', lang);
        this.updateContent();
        document.documentElement.lang = lang;
    }

    updateContent() {
        const elements = document.querySelectorAll('[data-en]');
        elements.forEach(el => {
            const key = el.getAttribute('data-en');
            if (this.translations[this.currentLang][key]) {
                el.textContent = this.translations[this.currentLang][key];
            }
        });

        // Update form placeholders
        const inputs = document.querySelectorAll('input[data-en-placeholder], textarea[data-en-placeholder]');
        inputs.forEach(input => {
            const key = input.getAttribute('data-en-placeholder');
            if (this.translations[this.currentLang][key]) {
                input.placeholder = this.translations[this.currentLang][key];
            }
        });
    }

    toggle() {
        this.setLanguage(this.currentLang === 'zh-TW' ? 'en' : 'zh-TW');
    }

    get isEnglish() {
        return this.currentLang === 'en';
    }
}

// ==================== Theme Manager ====================
class ThemeManager {
    constructor() {
        this.isDarkMode = localStorage.getItem('theme') === 'dark';
        this.init();
    }

    init() {
        if (this.isDarkMode) {
            document.body.classList.add('dark-mode');
        }
    }

    toggle() {
        this.isDarkMode = !this.isDarkMode;
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
        this.animateToggle();
    }

    animateToggle() {
        const toggle = document.getElementById('themeToggle');
        if (toggle) {
            gsap.to(toggle, {
                rotation: 360,
                duration: 0.6,
                ease: 'back.out'
            });
        }
    }
}

// ==================== Navigation Manager ====================
class NavigationManager {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('section');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.updateActiveLink());
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });
    }

    handleNavClick(e) {
        e.preventDefault();
        const link = e.currentTarget;
        const sectionId = link.getAttribute('data-section');
        const section = document.getElementById(sectionId);
        if (section) {
            const navHeight = 64;
            const targetPosition = section.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    updateActiveLink() {
        let current = '';
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    }
}

// ==================== Works Filter Manager ====================
class WorksFilterManager {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.workCards = document.querySelectorAll('.work-card');
        this.init();
    }

    init() {
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilter(e));
        });
    }

    handleFilter(e) {
        const filter = e.target.getAttribute('data-filter');
        
        // Update active button
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        // Filter cards with animation
        this.workCards.forEach((card, index) => {
            const category = card.getAttribute('data-category');
            const shouldShow = filter === 'all' || category === filter;

            if (shouldShow) {
                gsap.to(card, {
                    opacity: 1,
                    y: 0,
                    duration: 0.4,
                    delay: index * 0.05,
                    pointerEvents: 'auto'
                });
            } else {
                gsap.to(card, {
                    opacity: 0,
                    y: 20,
                    duration: 0.4,
                    delay: index * 0.05,
                    pointerEvents: 'none'
                });
            }
        });
    }
}

// ==================== Animation Manager ====================
class AnimationManager {
    constructor() {
        this.initScrollAnimations();
        this.initHoverAnimations();
        this.initParallax();
    }

    initScrollAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        // Animate timeline items
        gsap.utils.toArray('.timeline-item').forEach((item, i) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                x: -50,
                duration: 0.6,
                delay: i * 0.1
            });
        });

        // Animate skill items
        gsap.utils.toArray('.skill-item').forEach((item, i) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 30,
                duration: 0.6,
                delay: i * 0.1
            });
        });

        // Animate contact items
        gsap.utils.toArray('.contact-item').forEach((item, i) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                x: -50,
                duration: 0.6,
                delay: i * 0.1
            });
        });

        // Animate section titles
        gsap.utils.toArray('.section-title').forEach(title => {
            gsap.from(title, {
                scrollTrigger: {
                    trigger: title,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 50,
                duration: 0.8
            });
        });
    }

    initHoverAnimations() {
        const workCards = document.querySelectorAll('.work-card');
        workCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                gsap.to(this, {
                    y: -8,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
            card.addEventListener('mouseleave', function() {
                gsap.to(this, {
                    y: 0,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
        });

        // Social links hover
        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                gsap.to(this, {
                    y: -2,
                    duration: 0.2,
                    ease: 'power2.out'
                });
            });
            link.addEventListener('mouseleave', function() {
                gsap.to(this, {
                    y: 0,
                    duration: 0.2,
                    ease: 'power2.out'
                });
            });
        });
    }

    initParallax() {
        const heroImage = document.querySelector('.hero-image');
        if (heroImage) {
            gsap.to(heroImage, {
                y: () => window.innerHeight * 0.3,
                scrollTrigger: {
                    trigger: '.hero',
                    start: 'top center',
                    end: 'bottom center',
                    scrub: 1,
                    onUpdate: (self) => {
                        gsap.to(heroImage, {
                            y: self.getVelocity() * 0.1,
                            duration: 0.5,
                            overwrite: 'auto'
                        });
                    }
                }
            });
        }
    }
}

// ==================== Form Manager ====================
class FormManager {
    constructor() {
        this.form = document.querySelector('.contact-form');
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);

        // Validation
        if (!data.name || !data.email || !data.subject || !data.message) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            this.showNotification('Please enter a valid email', 'error');
            return;
        }

        // Animate submission
        const button = this.form.querySelector('.btn-submit');
        gsap.to(button, {
            opacity: 0.6,
            duration: 0.3,
            onComplete: () => {
                setTimeout(() => {
                    this.showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
                    this.form.reset();
                    gsap.to(button, { opacity: 1, duration: 0.3 });
                }, 500);
            }
        });
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 16px 24px;
            background-color: ${type === 'success' ? '#34c759' : '#ff3b30'};
            color: white;
            border-radius: 8px;
            font-weight: 500;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 9999;
        `;

        document.body.appendChild(notification);

        gsap.fromTo(notification, 
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.3 }
        );

        setTimeout(() => {
            gsap.to(notification, {
                opacity: 0,
                y: -20,
                duration: 0.3,
                onComplete: () => notification.remove()
            });
        }, 3000);
    }
}

// ==================== Initialize App ====================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize managers
    const languageManager = new LanguageManager();
    const themeManager = new ThemeManager();
    const navigationManager = new NavigationManager();
    const worksFilterManager = new WorksFilterManager();
    const animationManager = new AnimationManager();
    const formManager = new FormManager();

    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => themeManager.toggle());
    }

    // Language toggle
    const languageToggle = document.getElementById('languageToggle');
    if (languageToggle) {
        const updateLanguageButton = () => {
            languageToggle.textContent = languageManager.isEnglish ? '中文' : 'EN';
        };
        
        updateLanguageButton();
        
        languageToggle.addEventListener('click', () => {
            languageManager.toggle();
            updateLanguageButton();
            animateToggle(languageToggle);
        });
    }

    // Entrance animations
    gsap.timeline()
        .from('.logo', { opacity: 0, y: -20, duration: 0.6 }, 0)
        .from('.nav-links', { opacity: 0, y: -20, duration: 0.6 }, 0)
        .from('.nav-controls', { opacity: 0, y: -20, duration: 0.6 }, 0)
        .from('.hero-title', { opacity: 0, y: 30, duration: 0.8 }, 0.1)
        .from('.hero-name', { opacity: 0, y: 30, duration: 0.8 }, 0.2)
        .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.8 }, 0.3)
        .from('.hero-description', { opacity: 0, y: 30, duration: 0.8 }, 0.4)
        .from('.avatar', { opacity: 0, scale: 0.8, duration: 0.8 }, 0.3)
        .from('.card-float', { opacity: 0, scale: 0.5, duration: 0.6 }, 0.5);

    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.filter-btn, .btn-submit, .social-link');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            gsap.to(ripple, {
                scale: 4,
                opacity: 0,
                duration: 0.6,
                ease: 'power2.out',
                onComplete: () => ripple.remove()
            });
        });
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.startsWith('#')) {
                const targetId = href.substring(1);
                const target = document.getElementById(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add scroll spy for active navigation
    window.addEventListener('scroll', () => {
        navigationManager.updateActiveLink();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Alt + L for language toggle
        if (e.altKey && e.key === 'l') {
            e.preventDefault();
            languageManager.toggle();
        }
        // Alt + T for theme toggle
        if (e.altKey && e.key === 't') {
            e.preventDefault();
            themeManager.toggle();
        }
    });

    // Performance optimization
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // Clear redundant animations
        }, 200);
    });

    console.log('✨ Portfolio loaded successfully!');
    console.log('💡 Tips: Press Alt+L to toggle language, Alt+T to toggle theme');
});

// ==================== Utility Functions ====================
function animateToggle(element) {
    gsap.to(element, {
        rotation: 360,
        duration: 0.6,
        ease: 'back.out'
    });
}

// Lazy loading images
const observerOptions = {
    threshold: 0.1,
    rootMargin: '50px'
};

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        }
    });
}, observerOptions);

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// Prevent layout shift with skeleton screens
const cards = document.querySelectorAll('.work-card, .skill-item, .timeline-item');
cards.forEach(card => {
    card.style.minHeight = '100px';
});

// Add touch support for mobile
document.addEventListener('touchstart', () => {}, { passive: true });
document.addEventListener('touchend', () => {}, { passive: true });
