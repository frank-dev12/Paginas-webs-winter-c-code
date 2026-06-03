// ====== TEMA OSCURO/CLARO ======
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const body = document.body;

// Función para actualizar la imagen del icono
function updateThemeIcon() {
    const themeIcon = themeToggle.querySelector('.theme-icon');
    if (themeIcon) {
        if (body.classList.contains('dark-mode')) {
            themeIcon.src = 'img/icons/dry-clean.png';
            themeIcon.alt = 'Modo claro';
        } else {
            themeIcon.src = 'img/icons/new-moon.png';
            themeIcon.alt = 'Modo oscuro';
        }
    }
}

// Detectar preferencia guardada o preferencia del sistema
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        body.classList.add('dark-mode');
    } else {
        body.classList.remove('dark-mode');
    }
    
    updateThemeIcon();
}

// Alternar tema
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
        
        updateThemeIcon();
    });
}

// Inicializar tema al cargar
initTheme();

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe pizza cards and contact cards
document.querySelectorAll('.pizza-card, .contacto-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ====== CARRUSEL DE IMÁGENES ======
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
let autoplayTimer;

function showSlide(n) {
    // Remover clase 'fade' y 'active' de todos los slides
    slides.forEach(slide => {
        slide.classList.remove('active', 'fade');
    });
    
    // Remover clase 'active' de todos los dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Asegurar que el índice esté dentro del rango
    if (n >= slides.length) {
        currentSlideIndex = 0;
    }
    if (n < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    // Agregar clases al slide actual
    slides[currentSlideIndex].classList.add('active', 'fade');
    dots[currentSlideIndex].classList.add('active');
}

function changeSlide(n) {
    clearTimeout(autoplayTimer);
    currentSlideIndex += n;
    showSlide(currentSlideIndex);
    autoplay();
}

function currentSlide(n) {
    clearTimeout(autoplayTimer);
    currentSlideIndex = n;
    showSlide(currentSlideIndex);
    autoplay();
}

function nextSlide() {
    currentSlideIndex++;
    showSlide(currentSlideIndex);
}

function autoplay() {
    autoplayTimer = setTimeout(() => {
        nextSlide();
        autoplay();
    }, 5000); // Cambiar slide cada 5 segundos
}

// Inicializar carrusel
if (slides.length > 0) {
    currentSlideIndex = 0;
    showSlide(currentSlideIndex);
    autoplay();
}
