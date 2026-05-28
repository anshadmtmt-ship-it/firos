import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinksContainer = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Mobile menu toggle
  mobileMenuBtn.addEventListener('click', () => {
    navLinksContainer.classList.toggle('show');
  });

  // Navigation clicks (rely on native CSS smooth scroll)
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if(targetId === '#') {
        e.preventDefault();
        return;
      }
      
      // Close mobile menu if open
      navLinksContainer.classList.remove('show');
    });
  });

  // Update active nav link on scroll
  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      // Offset by 250px to trigger the active state just before it hits the navbar
      if (pageYOffset >= (sectionTop - 250)) {
        current = '#' + section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === current) {
        link.classList.add('active');
      }
    });
  });
});
