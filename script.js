// ===== Portfolio JavaScript =====
// This script handles: dark mode, mobile menu, active nav, scroll animations, 
// skill progress bars, and typing effect

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // 1. DARK MODE TOGGLE
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme');
    
    // Apply saved theme on page load
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️ Light';
    }
    
    // Toggle theme when button is clicked
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeToggle.textContent = '☀️ Light';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.textContent = '🌙 Dark';
            localStorage.setItem('theme', 'light');
        }
    });
    
    
    // ==========================================
    // 2. MOBILE MENU TOGGLE
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });
    
    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(function(link) {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            menuToggle.textContent = '☰';
        });
    });
    
    
    // ==========================================
    // 3. ACTIVE NAVIGATION HIGHLIGHTING
    // ==========================================
    // This highlights the current section in the navbar while scrolling
    
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a[href^="#"]');
    
    function highlightNavOnScroll() {
        const scrollPosition = window.scrollY + 100; // Offset for sticky header
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            // Check if current scroll position is within this section
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove 'active' from all nav links
                navItems.forEach(function(navLink) {
                    navLink.classList.remove('active');
                });
                
                // Add 'active' to the matching nav link
                const activeLink = document.querySelector('.nav-links a[href="#' + sectionId + '"]');
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }
    
    // Run on scroll
    window.addEventListener('scroll', highlightNavOnScroll);
    // Run once on page load
    highlightNavOnScroll();
    
    
    // ==========================================
    // 4. FADE-IN ANIMATION ON SCROLL
    // ==========================================
    // Elements with class 'fade-in' will appear when scrolled into view
    
    const fadeElements = document.querySelectorAll('.fade-in');
    
    function checkFadeIn() {
        const triggerPoint = window.innerHeight * 0.85; // Trigger when 85% visible
        
        fadeElements.forEach(function(element) {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < triggerPoint) {
                element.classList.add('visible');
            }
        });
    }
    
    // Run on scroll
    window.addEventListener('scroll', checkFadeIn);
    // Run once on page load
    checkFadeIn();
    
    
    // ==========================================
    // 5. SKILL PROGRESS BARS ANIMATION
    // ==========================================
    // Progress bars animate when the skills section is visible
    
    const progressBars = document.querySelectorAll('.progress-fill');
    let barsAnimated = false; // Only animate once
    
    function animateProgressBars() {
        if (barsAnimated) return; // Don't run again if already animated
        
        const skillsSection = document.getElementById('skills');
        const sectionTop = skillsSection.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight * 0.8;
        
        if (sectionTop < triggerPoint) {
            progressBars.forEach(function(bar) {
                // Get the progress value from data attribute
                const progress = bar.getAttribute('data-progress');
                // Set the width to animate the bar
                bar.style.width = progress + '%';
            });
            barsAnimated = true;
        }
    }
    
    // Run on scroll
    window.addEventListener('scroll', animateProgressBars);
    // Run once on page load
    animateProgressBars();
    
    
    // ==========================================
    // 6. HERO TYPING EFFECT
    // ==========================================
    // Types out the name letter by letter
    
    const typingElement = document.getElementById('typing-name');
    const textToType = 'Sarah Mitchell';
    let charIndex = 0;
    
    function typeText() {
        if (charIndex < textToType.length) {
            // Add one character at a time
            typingElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            // Wait 100ms before typing next character
            setTimeout(typeText, 100);
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeText, 500);
});
