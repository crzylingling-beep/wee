document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.querySelector('header nav');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.setAttribute(
                'aria-expanded', 
                navMenu.classList.contains('active')
            );
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. Menu Category Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuArticles = document.querySelectorAll('#menu article');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterValue = button.getAttribute('data-filter');

            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            menuArticles.forEach(article => {
                const category = article.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    article.style.display = 'block';
                } else {
                    article.style.display = 'none';
                }
            });
        });
    });

    // 3. FAQ Accordion Toggle
    const faqQuestions = document.querySelectorAll('.faq-list dt');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;

            question.classList.toggle('active');
            if (answer && answer.tagName.toLowerCase() === 'dd') {
                answer.classList.toggle('open');
            }
        });
    });

    // 4. Live Operating Hours Indicator
    const statusBadge = document.getElementById('open-status');

    function updateCaféStatus() {
        if (!statusBadge) return;

        const now = new Date();
        const day = now.getDay();
        const currentHour = now.getHours() + (now.getMinutes() / 60);

        let isOpen = false;

        if (day >= 1 && day <= 4) {
            isOpen = currentHour >= 8 && currentHour < 20;
        } else if (day === 5) {
            isOpen = currentHour >= 8 && currentHour < 21;
        } else if (day === 6) {
            isOpen = currentHour >= 9 && currentHour < 21;
        } else if (day === 0) {
            isOpen = currentHour >= 9 && currentHour < 19;
        }

        if (isOpen) {
            statusBadge.textContent = 'Open Now';
            statusBadge.className = 'status-badge open';
        } else {
            statusBadge.textContent = 'Closed Now';
            statusBadge.className = 'status-badge closed';
        }
    }

    updateCaféStatus();

    // 5. Back-to-Top Button
    const backToTopBtn = document.getElementById('back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

});
