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
    const sections = document.querySelectorAll('.section');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // If the intersecting element is the gallery, handle staggered children
                if (entry.target.id === 'gallery') {
                    const galleryCards = entry.target.querySelectorAll('.gallery__card');
                    galleryCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('visible');
                        }, index * 100); // 100ms delay between each card
                    });
                } else {
                    // Handle all other sections normally
                    entry.target.classList.add('visible');
                }
                // Unobserve the element after it has become visible
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    // Set up initial state for animations
    sections.forEach(el => {
        if (el.id === 'gallery') {
            const galleryCards = el.querySelectorAll('.gallery__card');
            galleryCards.forEach(card => card.classList.add('fade-up'));
        } else {
            el.classList.add('fade-up');
        }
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

    // ======================= Letter Animation for Titles =======================
    const animatedTitles = document.querySelectorAll('.section__title, .hero__title');

    animatedTitles.forEach(title => {
        const text = title.textContent;
        const letters = text.split('');
        
        title.innerHTML = ''; // Clear original text
        
        letters.forEach(letter => {
            const span = document.createElement('span');
            span.textContent = letter;
            span.classList.add('letter');
            // Handle spaces
            if (letter === ' ') {
                span.style.width = '0.5em'; 
            }
            title.appendChild(span);
        });

        // Animate hero title immediately
        if (title.classList.contains('hero__title')) {
            const spans = title.querySelectorAll('.letter');
            spans.forEach((span, index) => {
                setTimeout(() => {
                    span.classList.add('visible');
                }, index * 50); // Faster animation for hero title
            });
        }
    });

    const titleObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const title = entry.target;
                const spans = title.querySelectorAll('.letter');
                
                spans.forEach((span, index) => {
                    setTimeout(() => {
                        span.classList.add('visible');
                    }, index * 80); // Stagger the animation
                });
                
                observer.unobserve(title); // Animate only once
            }
        });
    }, { threshold: 0.5 });

    // Observe all section titles (excluding hero title which animates on load)
    document.querySelectorAll('.section__title').forEach(title => {
        titleObserver.observe(title);
    });

    // ======================= Scroll Progress Bar =======================
    const progressBar = document.querySelector('.scroll-progress-bar');
    
    function updateProgressBar() {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = (window.pageYOffset / totalHeight) * 100;
        progressBar.style.width = scrollProgress + '%';
    }

    window.addEventListener('scroll', updateProgressBar);
});
