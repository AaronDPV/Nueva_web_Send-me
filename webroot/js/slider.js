let slideIndex = 0;
let slideInterval;

function initSlider() {
    const slides = document.querySelectorAll('#heroSlider .slide');
    
    if (slides.length > 0) {
        slides.forEach((slide, index) => {
            if (slide.classList.contains('active')) {
                slideIndex = index;
            }
        });

        startAutoSlide();
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        
        if (prevBtn) prevBtn.onclick = () => moveSlide(-1);
        if (nextBtn) nextBtn.onclick = () => moveSlide(1);
    }
}

function moveSlide(n) {
    const slides = document.querySelectorAll('#heroSlider .slide');
    if (slides.length === 0) return;

    slides[slideIndex].classList.remove('active');

    slideIndex += n;

    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }
    if (slideIndex < 0) {
        slideIndex = slides.length - 1;
    }

    slides[slideIndex].classList.add('active');

    resetAutoSlide();
}

function startAutoSlide() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        moveSlide(1);
    }, 4000);
}

function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

document.addEventListener('DOMContentLoaded', initSlider);