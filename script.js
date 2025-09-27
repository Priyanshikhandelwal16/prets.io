// ======= Mobile Menu Functionality =======
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const menuClose = document.getElementById('menuClose');
const menuLinks = document.querySelectorAll('.mobile-menu a');
const bars = document.querySelectorAll('.bar'); // for hamburger X animation

function toggleMenu() {
    mobileMenu.classList.toggle('active');
    document.body.classList.toggle('menu-open');

    // Animate hamburger to X
    bars.forEach((bar, index) => {
        if (mobileMenu.classList.contains('active')) {
            if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
            else if (index === 1) bar.style.opacity = '0';
            else if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        }
    });
}

hamburger.addEventListener('click', toggleMenu);
if (menuClose) menuClose.addEventListener('click', toggleMenu);
menuLinks.forEach(link => link.addEventListener('click', toggleMenu));

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ======= Partners Carousel Functionality (fixed) =======
const partnersTrack = document.getElementById('partnersTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (partnersTrack && prevBtn && nextBtn) {
    let currentPosition = 0;
    let cardWidth = 220;
    let maxScroll = 0;

    function recalcCarousel() {
        const cards = Array.from(partnersTrack.children);
        if (!cards.length) return;

        const style = getComputedStyle(partnersTrack);
        const gap = parseFloat(style.gap || 20);

        // ✅ Exact card width + gap
        cardWidth = cards[0].offsetWidth + gap;

        // ✅ Visible width of container
        const containerWidth = partnersTrack.parentElement.offsetWidth;

        // ✅ Total track width
        const totalWidth = cards.length * cardWidth - gap; // last gap hataya

        // ✅ Max scroll = total track width - container width
        maxScroll = Math.max(0, Math.ceil((totalWidth - containerWidth) / cardWidth));

        // ✅ Prevent overflow
        currentPosition = Math.min(currentPosition, maxScroll);

        partnersTrack.style.transform = `translateX(-${currentPosition * cardWidth}px)`;

        prevBtn.classList.toggle('active', currentPosition > 0);
        nextBtn.classList.toggle('active', currentPosition < maxScroll);
    }

    recalcCarousel();
    window.addEventListener('resize', () => {
        clearTimeout(window._partnersResize);
        window._partnersResize = setTimeout(recalcCarousel, 120);
    });

    nextBtn.addEventListener('click', () => {
        if (currentPosition < maxScroll) {
            currentPosition++;
            partnersTrack.style.transform = `translateX(-${currentPosition * cardWidth}px)`;
            prevBtn.classList.add('active');
            if (currentPosition === maxScroll) nextBtn.classList.remove('active');
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentPosition > 0) {
            currentPosition--;
            partnersTrack.style.transform = `translateX(-${currentPosition * cardWidth}px)`;
            nextBtn.classList.add('active');
            if (currentPosition === 0) prevBtn.classList.remove('active');
        }
    });

    // Initial button states
    prevBtn.classList.toggle('active', currentPosition > 0);
    nextBtn.classList.toggle('active', currentPosition < maxScroll);
}


// Header scroll effect
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Add this JavaScript for scroll-triggered animations
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll, .animate-fade-left, .animate-fade-right');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  animatedElements.forEach(el => {
    observer.observe(el);
  });
}

// Smooth scroll
function initSmoothScroll() {
  document.documentElement.style.scrollBehavior = 'smooth';
}

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', function() {
  initScrollAnimations();
  initSmoothScroll();
});

// Loading screen animation (faster version)
document.addEventListener('DOMContentLoaded', function() {
  const loadingScreen = document.getElementById('loadingScreen');
  const heroSection = document.getElementById('hero');
  const body = document.body;
  
  // Add loading class to body
  body.classList.add('loading');
  
  // After 0.8s, start the exit animation
  setTimeout(() => {
    // Fade out loading screen
    loadingScreen.classList.add('fade-out');
    
    // Show hero section with scaling effect
    setTimeout(() => {
      heroSection.classList.add('show');
      body.classList.remove('loading');
    }, 100); // smaller delay for smooth transition
    
    // Remove loading screen from DOM after animation completes
    setTimeout(() => {
      loadingScreen.remove();
    }, 500);
    
  }, 800); // reduced from 2000ms → 800ms
});

