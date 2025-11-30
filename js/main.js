            document.addEventListener('DOMContentLoaded', () => {
            const items = document.querySelectorAll('.carousel-item');
            const dots = document.querySelectorAll('.indicator-dot');
            let currentSlide = 0;
            const totalSlides = items.length; 

            function updateCarousel() {
                items.forEach(item => item.classList.remove('active'));
                dots.forEach(dot => dot.classList.remove('active'));

                items[currentSlide].classList.add('active');
                dots[currentSlide].classList.add('active');
            }
            function nextSlide() { 
                currentSlide = (currentSlide + 1) % totalSlides;
                updateCarousel();
            }
            setInterval(nextSlide, 5000); 
            dots.forEach(dot => {
                dot.addEventListener('click', (e) => {
                    const slideIndex = parseInt(e.target.getAttribute('data-slide-to'), 10);
                    if (!isNaN(slideIndex)) {
                        currentSlide = slideIndex;
                        updateCarousel();
                    }
                });
            });
        });
        
            // Burger menu
        // const burgerBtn = document.querySelector('.burger-btn');
        // const sidebar = document.querySelector('.sidebar-menu');

        // burgerBtn.addEventListener('click', () => {
        // sidebar.classList.toggle('active');
        // });

        // Submenu toggle (mobil)
        // document.querySelectorAll('.has-submenu > a').forEach(link => {
        // link.addEventListener('click', (e) => {
        // if (window.innerWidth <= 768) {
        //     e.preventDefault();
        //     link.parentElement.classList.toggle('open');
        //     }
        //   });
        // });
