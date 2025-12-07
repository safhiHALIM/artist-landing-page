/*
    README: Webflow Compatibility

    This JavaScript file handles interactions that would be recreated in Webflow's Interaction panel.
    - Mobile Navigation: The hamburger menu toggle is a classic "Click" interaction in Webflow. You would set it to affect the nav menu's visibility and apply a transform to slide it in and out.
    - Testimonial Slider: This can be built using Webflow's native Slider component. The logic here is for a custom slider.
    - Fade-up on Scroll: This effect is achieved using an Intersection Observer. In Webflow, this is a "Scroll into View" interaction, where an element's opacity and transform are animated when it enters the viewport.
*/

document.addEventListener('DOMContentLoaded', () => {

    // ======================= Mobile Navigation =======================
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // ======================= Testimonial Slider =======================
    const slides = document.querySelectorAll('.testimonial__slide');
    const dotsContainer = document.querySelector('.testimonial__dots');
    let currentSlide = 0;

    if (slides.length > 0) {
        // Create dots
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('testimonial__dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.testimonial__dot');

        function goToSlide(slideIndex) {
            slides.forEach(slide => slide.classList.remove('active'));
            slides[slideIndex].classList.add('active');
            
            dots.forEach(dot => dot.classList.remove('active'));
            dots[slideIndex].classList.add('active');
            
            currentSlide = slideIndex;
        }

        // Auto-play
        setInterval(() => {
            let nextSlide = (currentSlide + 1) % slides.length;
            goToSlide(nextSlide);
        }, 5000); // Change slide every 5 seconds
    }


    // ======================= Fade-up on Scroll =======================
    const fadeUpElements = document.querySelectorAll('.section'); // You can make this more granular

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });
    
    fadeUpElements.forEach(el => {
        el.classList.add('fade-up');
        observer.observe(el);
    });
    
    // ======================= Mini Gallery Horizontal Scroll =======================
    const gallery = document.querySelector('.mini-gallery__wrapper');
    if (gallery) {
        let isDown = false;
        let startX;
        let scrollLeft;

        gallery.addEventListener('mousedown', (e) => {
            isDown = true;
            gallery.classList.add('active');
            startX = e.pageX - gallery.offsetLeft;
            scrollLeft = gallery.scrollLeft;
        });

        gallery.addEventListener('mouseleave', () => {
            isDown = false;
            gallery.classList.remove('active');
        });

        gallery.addEventListener('mouseup', () => {
            isDown = false;
            gallery.classList.remove('active');
        });

        gallery.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - gallery.offsetLeft;
            const walk = (x - startX) * 2; //scroll-fast
            gallery.scrollLeft = scrollLeft - walk;
        });
    }


});
