document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // Very basic toggle - for a real production app we'd use a more robust mobile nav
            const isMenuOpen = navLinksContainer.style.display === 'flex';
            
            navLinksContainer.style.display = isMenuOpen ? 'none' : 'flex';
            navLinksContainer.style.flexDirection = 'column';
            navLinksContainer.style.position = 'absolute';
            navLinksContainer.style.top = '80px';
            navLinksContainer.style.left = '0';
            navLinksContainer.style.width = '100%';
            navLinksContainer.style.background = '#fff';
            navLinksContainer.style.padding = '20px';
            navLinksContainer.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        });
    }

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (window.innerWidth <= 768) {
                    navLinksContainer.style.display = 'none';
                }
            }
        });
    });

    // Counter Animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target.toLocaleString() + '+';
                }
            };
            updateCount();
        });
    };

    // Intersection Observer for Skills/Counters
    const observerOptions = {
        threshold: 0.5
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.id === 'skills') {
                    startCounters();
                }
                entry.target.classList.add('reveal');
            }
        });
    }, observerOptions);

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        sectionObserver.observe(skillsSection);
    }

    // Load Dynamic News from LocalStorage
    const newsContainer = document.getElementById('news-container');
    if (newsContainer) {
        const storedNews = JSON.parse(localStorage.getItem('rescue_news') || '[]');
        if (storedNews.length > 0) {
            // Keep the static news as fallback or secondary, or clear and show only new
            // For now, let's prepend the dynamic ones
            storedNews.forEach(item => {
                const article = document.createElement('article');
                article.className = 'news-card';
                article.innerHTML = `
                    <img src="${item.image}" alt="News">
                    <div class="news-content">
                        <span>${item.date || 'Today'} / Operations</span>
                        <h3>${item.title}</h3>
                        <p>${item.desc.substring(0, 120)}...</p>
                        <a href="#" class="read-more">Read More <i data-lucide="arrow-right"></i></a>
                    </div>
                `;
                newsContainer.prepend(article);
            });
            // Re-run lucide icons for dynamic items
            if (window.lucide) window.lucide.createIcons();
        }
    }

    // Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;

            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            btn.innerText = 'Sending...';
            btn.disabled = true;

            // Simplified live feedback
            // In a static site, we notify user. To actually SEND email, we use mailto or a service.
            // We simulate the API call here.
            setTimeout(() => {
                const mailBody = `Name: ${name}%0D%0AEmail: ${email}%0D%0AMessage: ${message}`;
                const mailtoLink = `mailto:shahzad.cri@gmail.com?subject=New Contact from Rescue Khanewal&body=${mailBody}`;
                
                // Open user's email client
                window.location.href = mailtoLink;

                alert('Thank you, ' + name + '! Your response is being sent to shahzad.cri@gmail.com via your email client.');
                contactForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 1000);
        });
    }
});
