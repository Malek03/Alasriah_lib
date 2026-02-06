// Theme Toggle Logic

document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.createElement('div');
    themeBtn.className = 'theme-toggle';
    themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
    
    // Insert after the mobile menu button or nav-brand
    const navContent = document.querySelector('.nav-content');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    
    // Insert before nav-links for better positioning on mobile
    const navLinks = document.querySelector('.nav-links');
    if (navContent && navLinks) {
        navContent.insertBefore(themeBtn, navLinks);
    }

    // Check saved preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
        document.body.classList.add('light-mode');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        const isLight = document.body.classList.contains('light-mode');
        
        if (isLight) {
            themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'light');
        } else {
            themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'dark');
        }
    });
});
