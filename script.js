
        // ===== NAVBAR SCROLL =====
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // ===== MOBILE MENU =====
        function toggleMenu() {
            const navLinks = document.getElementById('navLinks');
            const hamburger = document.getElementById('hamburger');
            navLinks.classList.toggle('open');
            hamburger.classList.toggle('active');
        }

        // Close mobile menu on link click
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                document.getElementById('navLinks').classList.remove('open');
                document.getElementById('hamburger').classList.remove('active');
            });
        });

        // ===== SCROLL TO RESERVATION =====
        function scrollToReservation() {
            document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' });
            document.getElementById('navLinks').classList.remove('open');
            document.getElementById('hamburger').classList.remove('active');
        }

        // ===== MENU FILTER =====
        function filterMenu(category) {
            const items = document.querySelectorAll('.menu-item');
            const buttons = document.querySelectorAll('.menu-cat-btn');

            buttons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');

            items.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                    item.style.display = 'flex';
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                        item.style.transition = 'all 0.5s ease';
                    }, 50);
                } else {
                    item.style.display = 'none';
                }
            });
        }

        // ===== TESTIMONIALS SLIDER =====
        let currentTestimonial = 0;
        const totalTestimonials = 3;

        function moveTestimonial(direction) {
            currentTestimonial += direction;
            if (currentTestimonial < 0) currentTestimonial = totalTestimonials - 1;
            if (currentTestimonial >= totalTestimonials) currentTestimonial = 0;
            updateTestimonial();
        }

        function goToTestimonial(index) {
            currentTestimonial = index;
            updateTestimonial();
        }

        function updateTestimonial() {
            const track = document.getElementById('testimonialTrack');
            track.style.transform = `translateX(-${currentTestimonial * 100}%)`;

            const dots = document.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentTestimonial);
            });
        }

        // Auto-advance testimonials
        setInterval(() => {
            moveTestimonial(1);
        }, 6000);

        // ===== SCROLL ANIMATIONS =====
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => {
            observer.observe(el);
        });

        // ===== COUNTER ANIMATION =====
        function animateCounters() {
            const counters = document.querySelectorAll('[data-count]');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000;
                const start = 0;
                const startTime = performance.now();

                function update(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(eased * target);

                    if (target >= 1000) {
                        counter.textContent = current.toLocaleString() + '+';
                    } else {
                        counter.textContent = current + '+';
                    }

                    if (progress < 1) {
                        requestAnimationFrame(update);
                    }
                }

                requestAnimationFrame(update);
            });
        }

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        const statsSection = document.querySelector('.stats');
        if (statsSection) statsObserver.observe(statsSection);

        // ===== RESERVATION FORM =====
        function handleReservation(e) {
            e.preventDefault();
            showModal('🎉', 'Reservation Confirmed!', 'Thank you for your reservation. We\'ll send a confirmation to your email shortly. We look forward to hosting you!');
            e.target.reset();
        }

        // ===== NEWSLETTER =====
        function handleNewsletter() {
            const input = document.querySelector('.newsletter-form input');
            if (input.value && input.value.includes('@')) {
                showModal('✉️', 'Subscribed!', 'You\'ve been added to our newsletter. Stay tuned for exclusive updates and special offers!');
                input.value = '';
            }
        }

        // ===== MODAL =====
        function showModal(icon, title, text) {
            document.getElementById('modalIcon').textContent = icon;
            document.getElementById('modalTitle').textContent = title;
            document.getElementById('modalText').textContent = text;
            document.getElementById('modal').classList.add('active');
        }

        function closeModal() {
            document.getElementById('modal').classList.remove('active');
        }

        document.getElementById('modal').addEventListener('click', function(e) {
            if (e.target === this) closeModal();
        });

        // ===== SET MIN DATE =====
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }
