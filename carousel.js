// Variables globales del carrusel
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;
let autoSlideInterval;

// Función para cambiar diapositiva
function changeSlide(n) {
    showSlide(currentSlideIndex += n);
    resetAutoSlide();
}

// Función para mostrar una diapositiva específica
function currentSlide(n) {
    showSlide(currentSlideIndex = n);
    resetAutoSlide();
}

// Función para mostrar la diapositiva actual
function showSlide(n) {
    if (n >= totalSlides) {
        currentSlideIndex = 0;
    }
    if (n < 0) {
        currentSlideIndex = totalSlides - 1;
    }

    // Remover clase active de todas las diapositivas y puntos
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Agregar clase active a la diapositiva y punto actual
    if (slides[currentSlideIndex]) {
        slides[currentSlideIndex].classList.add('active');
    }
    if (dots[currentSlideIndex]) {
        dots[currentSlideIndex].classList.add('active');
    }
}

// Función para reiniciar el temporizador de cambio automático
function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// Función para iniciar el cambio automático de diapositivas
function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000); // Cambiar cada 5 segundos
}

// Inicializar el carrusel cuando la página carga
document.addEventListener('DOMContentLoaded', () => {
    showSlide(currentSlideIndex);
    startAutoSlide();
});

// Pausar el carrusel cuando el mouse está sobre él
const carouselContainer = document.querySelector('.carousel-container');
if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
    });

    carouselContainer.addEventListener('mouseleave', () => {
        startAutoSlide();
    });
}
