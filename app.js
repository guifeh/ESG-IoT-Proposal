let currentSlide = 0;
const totalSlides = 7;

document.addEventListener('DOMContentLoaded', function() {
    initializePresentation();
    updateUI();
});

function initializePresentation() {
    const navDots = document.getElementById('navDots');
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'nav-dot';
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('data-slide', i);
        dot.addEventListener('click', () => goToSlide(i));
        navDots.appendChild(dot);
    }
}

function goToSlide(slideNumber) {
    if (slideNumber < 0 || slideNumber >= totalSlides) return;
    const slides = document.querySelectorAll('.slide');
    slides[currentSlide].classList.remove('active');
    currentSlide = slideNumber;
    slides[currentSlide].classList.add('active');
    updateUI();
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        goToSlide(currentSlide + 1);
    }
}

function previousSlide() {
    if (currentSlide > 0) {
        goToSlide(currentSlide - 1);
    }
}

function updateUI() {
    const progressFill = document.getElementById('progressFill');
    const progress = (currentSlide / (totalSlides - 1)) * 100;
    progressFill.style.width = progress + '%';
    const dots = document.querySelectorAll('.nav-dot');
    dots.forEach((dot, index) => {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;
    if (currentSlide === totalSlides - 1) {
        nextBtn.textContent = 'End';
    } else {
        nextBtn.textContent = 'Next →';
    }
    const slideNumber = document.getElementById('slideNumber');
    slideNumber.textContent = `Slide ${currentSlide} of ${totalSlides - 1}`;
}

function toggleExpand(element) {
    element.classList.toggle('expanded');
}

function toggleSubsection(subsectionId) {
    const subsection = document.getElementById(subsectionId);
    const toggle = subsection.previousElementSibling;
    if (subsection.classList.contains('open')) {
        subsection.classList.remove('open');
        toggle.classList.remove('active');
    } else {
        subsection.classList.add('open');
        toggle.classList.add('active');
    }
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        previousSlide();
    } else if (e.key === 'Home') {
        goToSlide(0);
    } else if (e.key === 'End') {
        goToSlide(totalSlides - 1);
    }
});

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            previousSlide();
        }
    }
}