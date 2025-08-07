// Initialize AOS (Animate On Scroll) library
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
});

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Utility Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerOffset = 80;
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Personalized Path Modal (placeholder functionality)
function showPersonalizedPath() {
    // This would typically open a modal or redirect to a assessment page
    alert('🚀 Welcome! This feature will help you create a personalized learning path based on your experience and goals. Coming soon!');
}

// Module Functions
function startModule(moduleId) {
    // Placeholder for module starting functionality
    const modules = {
        'digital-transformation': 'Advanced Digital Transformation Module',
        'strategic-leadership': 'Strategic Financial Leadership Module',
        'sustainability-esg': 'Sustainability & ESG Integration Module',
        'financial-literacy': 'Financial Literacy Fundamentals',
        'business-decisions': 'Business Decision Making Module',
        'collaboration': 'Cross-Functional Collaboration Module',
        'strategic-finance': 'Strategic Financial Management',
        'digital-leadership': 'Digital Transformation Leadership',
        'esg-leadership': 'ESG & Sustainable Business',
        'professional-skills': 'Professional Skills Development',
        'digital-skills': 'Digital Skills Bootcamp'
    };
    
    const moduleName = modules[moduleId] || 'Selected Module';
    showNotification(`🎯 Starting: ${moduleName}`, 'success');
    
    // Simulate progress tracking
    updateUserProgress(moduleId);
}

function showPreview(moduleId) {
    // Placeholder for module preview functionality
    alert(`📖 Module Preview: This will show you a detailed overview of the module content, learning objectives, and expected outcomes.`);
}

function takeQuiz(quizId) {
    // Placeholder for quiz functionality
    alert(`📝 Quiz Time! This interactive quiz will test your knowledge and help identify areas for improvement.`);
}

function takeAssessment() {
    // Placeholder for assessment functionality
    alert(`📊 Skills Assessment: This comprehensive assessment will evaluate your current competencies and recommend personalized learning paths.`);
}

// Gamification Functions
function updateUserProgress(moduleId) {
    // Simulate XP gain
    const xpGain = Math.floor(Math.random() * 100) + 50;
    showNotification(`+${xpGain} XP earned! 🌟`, 'success');
    
    // Update progress bars (simulation)
    setTimeout(() => {
        updateProgressBars();
    }, 1000);
}

function updateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const currentProgress = parseInt(bar.style.getPropertyValue('--progress')) || 0;
        const newProgress = Math.min(currentProgress + Math.floor(Math.random() * 5) + 1, 100);
        bar.style.setProperty('--progress', `${newProgress}%`);
    });
}

// Bootcamp and Program Functions
function startBootcamp(bootcampId) {
    const bootcamps = {
        'digital-skills': 'Digital Skills Bootcamp',
        'career-readiness': 'Career Readiness Program'
    };
    
    const bootcampName = bootcamps[bootcampId] || 'Selected Bootcamp';
    showNotification(`🎓 Welcome to: ${bootcampName}!`, 'info');
}

function startProgram(programId) {
    showNotification(`📚 Program enrollment successful! Welcome aboard!`, 'success');
}

function joinStudyGroup(topic) {
    showNotification(`👥 Study group request sent! You'll be matched with peers soon.`, 'info');
}

function findMentor() {
    showNotification(`🎯 Mentor matching in progress... We'll connect you with an industry expert!`, 'info');
}

// Learning Functions
function createLearningPath() {
    alert(`🛤️ Creating your personalized learning path... This will analyze your goals, current skills, and industry trends to create the perfect curriculum for you.`);
}

function browseModules() {
    showNotification(`📚 Module browser opening... Explore 200+ interactive modules!`, 'info');
}

function continueModule() {
    showNotification(`▶️ Resuming your last module... Welcome back!`, 'info');
}

function viewCertifications() {
    alert(`🏆 Certification Center: View available certifications, track your progress, and earn industry-recognized credentials.`);
}

function startCertPath() {
    showNotification(`🎯 Certification path started! Good luck on your journey!`, 'success');
}

// Business Leader Functions
function scheduleConsultation() {
    alert(`📅 Executive Consultation: Schedule a 1-on-1 session with our senior advisors to discuss your strategic finance challenges.`);
}

function viewCaseStudies(topic) {
    const topics = {
        'digital-transformation': 'Digital Transformation Case Studies',
        'esg': 'ESG Implementation Case Studies'
    };
    
    const topicName = topics[topic] || 'Case Studies';
    showNotification(`📋 Loading ${topicName}...`, 'info');
}

function downloadFramework(frameworkId) {
    const frameworks = {
        'esg': 'ESG Implementation Framework'
    };
    
    const frameworkName = frameworks[frameworkId] || 'Framework';
    showNotification(`📥 Downloading ${frameworkName}... Check your downloads!`, 'success');
}

// Simulator Functions
function openSimulator(simulatorType) {
    const simulators = {
        'decision-making': 'Business Decision Making Simulator'
    };
    
    const simulatorName = simulators[simulatorType] || 'Simulator';
    alert(`🎮 ${simulatorName}: Experience real-world scenarios in a risk-free environment. Make decisions and see the outcomes!`);
}

// Workshop Functions
function joinWorkshop(workshopType) {
    const workshops = {
        'cross-functional': 'Cross-Functional Collaboration Workshop'
    };
    
    const workshopName = workshops[workshopType] || 'Workshop';
    showNotification(`🛠️ Registered for ${workshopName}! Check your calendar.`, 'success');
}

function viewSchedule(scheduleType) {
    alert(`📅 Schedule Viewer: See upcoming sessions, deadlines, and live events. Stay on track with your learning goals!`);
}

// AI Waitlist Function
function joinWaitlist() {
    const emailInput = document.querySelector('.email-input');
    const email = emailInput ? emailInput.value : '';
    
    if (email && isValidEmail(email)) {
        showNotification(`🤖 Welcome to the AI revolution! You've been added to our exclusive waitlist.`, 'success');
        if (emailInput) emailInput.value = '';
        
        // Update waitlist counter (simulation)
        const waitlistStats = document.querySelector('.waitlist-stats strong');
        if (waitlistStats) {
            const currentCount = parseInt(waitlistStats.textContent.replace(',', ''));
            waitlistStats.textContent = (currentCount + 1).toLocaleString();
        }
    } else {
        showNotification(`⚠️ Please enter a valid email address.`, 'warning');
    }
}

// Utility Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-weight: 600;
        font-size: 14px;
        max-width: 350px;
        transform: translateX(400px);
        transition: transform 0.3s ease-in-out;
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

function getNotificationColor(type) {
    const colors = {
        'success': 'linear-gradient(135deg, #059669, #10b981)',
        'info': 'linear-gradient(135deg, #2563eb, #3b82f6)',
        'warning': 'linear-gradient(135deg, #ea580c, #f97316)',
        'error': 'linear-gradient(135deg, #dc2626, #ef4444)'
    };
    return colors[type] || colors.info;
}

// Progress Animation on Scroll
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const progress = progressBar.style.getPropertyValue('--progress') || '0%';
                progressBar.style.setProperty('--progress', '0%');
                
                setTimeout(() => {
                    progressBar.style.setProperty('--progress', progress);
                }, 200);
            }
        });
    }, {
        threshold: 0.5
    });
    
    progressBars.forEach(bar => observer.observe(bar));
}

// Counter Animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number, .impact-stat .stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = counter.textContent;
                const isNumeric = /^\d+/.test(target);
                
                if (isNumeric) {
                    const finalNumber = parseInt(target.replace(/[^\d]/g, ''));
                    const duration = 2000;
                    const increment = finalNumber / (duration / 16);
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < finalNumber) {
                            counter.textContent = target.replace(/^\d+/, Math.floor(current).toLocaleString());
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target.replace(/^\d+/, finalNumber.toLocaleString());
                        }
                    };
                    
                    counter.textContent = target.replace(/^\d+/, '0');
                    updateCounter();
                }
                
                observer.unobserve(counter);
            }
        });
    }, {
        threshold: 0.7
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// Competency Wheel Animation
function animateCompetencyWheel() {
    const wheel = document.querySelector('.competency-wheel');
    
    if (wheel) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const items = wheel.querySelectorAll('.competency-item');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = item.style.transform + ' scale(1)';
                        }, index * 100);
                    });
                    observer.unobserve(wheel);
                }
            });
        }, {
            threshold: 0.5
        });
        
        observer.observe(wheel);
    }
}

// Typing Animation for Hero Title
function typewriterEffect() {
    const titleElement = document.querySelector('.hero-title');
    if (!titleElement) return;
    
    const originalText = titleElement.innerHTML;
    const textContent = titleElement.textContent;
    
    titleElement.innerHTML = '';
    titleElement.style.opacity = '1';
    
    let index = 0;
    const speed = 50;
    
    function typeChar() {
        if (index < textContent.length) {
            if (textContent.charAt(index) === 'B' && textContent.substr(index, 6) === 'Beyond') {
                // Add the highlight span for "Beyond Numbers"
                titleElement.innerHTML += '<span class="highlight">Beyond Numbers</span>';
                index += 13; // Skip "Beyond Numbers"
            } else {
                titleElement.textContent += textContent.charAt(index);
                index++;
            }
            setTimeout(typeChar, speed);
        } else {
            // Restore original HTML after typing is complete
            setTimeout(() => {
                titleElement.innerHTML = originalText;
            }, 500);
        }
    }
    
    // Start typing after a delay
    setTimeout(typeChar, 1000);
}

// Card Hover Effects
function initializeCardEffects() {
    const cards = document.querySelectorAll('.content-card, .competency-card, .ai-feature');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Particle Background Effect for Hero Section
function createParticleEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    `;
    
    // Create particles
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            animation: float-particle ${10 + Math.random() * 20}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 10}s;
        `;
        particlesContainer.appendChild(particle);
    }
    
    hero.appendChild(particlesContainer);
    
    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float-particle {
            0% { transform: translateY(100vh) translateX(0); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Initialize all animations and effects
function initializeApp() {
    animateProgressBars();
    animateCounters();
    animateCompetencyWheel();
    initializeCardEffects();
    createParticleEffect();
    
    // Delayed effects
    setTimeout(() => {
        typewriterEffect();
    }, 500);
}

// Search Functionality (placeholder)
function initializeSearch() {
    // This would implement a search feature across all content
    const searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.placeholder = 'Search competencies, modules, content...';
    searchInput.className = 'global-search';
    
    // Add to navigation (placeholder)
    // This would be integrated into the actual navigation
}

// Theme Toggle (placeholder for future dark mode)
function initializeThemeToggle() {
    // Placeholder for dark/light theme toggle
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '🌙';
    themeToggle.className = 'theme-toggle';
    themeToggle.onclick = function() {
        document.body.classList.toggle('dark-theme');
        this.innerHTML = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    };
}

// User Progress Tracking (local storage simulation)
const UserProgress = {
    getProgress: function() {
        return JSON.parse(localStorage.getItem('userProgress') || '{}');
    },
    
    setProgress: function(moduleId, progress) {
        const currentProgress = this.getProgress();
        currentProgress[moduleId] = progress;
        localStorage.setItem('userProgress', JSON.stringify(currentProgress));
    },
    
    getXP: function() {
        return parseInt(localStorage.getItem('userXP') || '0');
    },
    
    addXP: function(amount) {
        const currentXP = this.getXP();
        const newXP = currentXP + amount;
        localStorage.setItem('userXP', newXP.toString());
        return newXP;
    }
};

// Achievement System
const Achievements = {
    achievements: [
        { id: 'first_module', name: 'Getting Started', description: 'Complete your first module', xp: 100 },
        { id: 'week_streak', name: 'Consistent Learner', description: '7-day learning streak', xp: 250 },
        { id: 'digital_master', name: 'Digital Transformation Master', description: 'Complete digital transformation track', xp: 500 },
        { id: 'esg_champion', name: 'ESG Champion', description: 'Complete sustainability modules', xp: 400 },
        { id: 'mentor_connect', name: 'Mentorship Connection', description: 'Connect with a mentor', xp: 150 }
    ],
    
    checkAchievement: function(achievementId) {
        const unlockedAchievements = JSON.parse(localStorage.getItem('achievements') || '[]');
        if (!unlockedAchievements.includes(achievementId)) {
            unlockedAchievements.push(achievementId);
            localStorage.setItem('achievements', JSON.stringify(unlockedAchievements));
            
            const achievement = this.achievements.find(a => a.id === achievementId);
            if (achievement) {
                showNotification(`🏆 Achievement Unlocked: ${achievement.name}!`, 'success');
                UserProgress.addXP(achievement.xp);
            }
        }
    }
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    
    // Add some initial achievements check
    setTimeout(() => {
        // Simulate some achievements for demo
        if (Math.random() > 0.7) {
            Achievements.checkAchievement('first_module');
        }
    }, 3000);
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K for search (placeholder)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        showNotification('🔍 Global search coming soon!', 'info');
    }
    
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Error handling for failed API calls (placeholder)
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
    // In a real application, this would log to an error tracking service
});

// Service Worker registration (placeholder for PWA functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showNotification,
        UserProgress,
        Achievements,
        isValidEmail
    };
}