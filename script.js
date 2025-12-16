document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio Site Loaded');

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Modal Elements
    const modal = document.getElementById("about-modal");
    const closeBtn = document.querySelector(".close-btn");
    const aboutLink = document.querySelector('a[href="#about"]'); // Assuming the link is href="#about"

    // Open Modal Function
    function openAboutModal(e) {
        if (e) e.preventDefault();
        modal.style.display = "flex";
        setTimeout(() => {
            modal.classList.add("show");
        }, 10);
    }

    // Event Listeners
    aboutLink.addEventListener('click', openAboutModal);

    // Close Modal
    function closeModal() {
        modal.classList.remove("show");
        setTimeout(() => {
            modal.style.display = "none";
        }, 300);
    }

    closeBtn.addEventListener('click', closeModal);

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            closeModal();
        }
    });

    // Start Button -> Open About Modal
    const startBtn = document.querySelector('.start-btn');
    startBtn.addEventListener('click', openAboutModal);

    /* --- Works Modal Logic --- */
    const worksModal = document.getElementById("works-modal");
    const worksLink = document.querySelector('a[href="#works"]');
    const worksCloseBtn = document.querySelector(".works-close");
    const nextBtn = document.querySelector(".next-btn");

    // Function to open Works Modal
    function openWorksModal(e) {
        if (e) e.preventDefault();

        // If About modal is open, close it first
        if (modal.classList.contains('show')) {
            closeModal(); // Close About Modal
            // Wait for close animation
            setTimeout(() => {
                showWorks();
            }, 300);
        } else {
            showWorks();
        }
    }

    function showWorks() {
        worksModal.style.display = "flex";
        setTimeout(() => {
            worksModal.classList.add("show");
        }, 10);
    }

    function closeWorksModal() {
        worksModal.classList.remove("show");
        setTimeout(() => {
            worksModal.style.display = "none";
        }, 300);
    }

    // Event Listeners
    worksLink.addEventListener('click', openWorksModal);
    nextBtn.addEventListener('click', openWorksModal);
    worksCloseBtn.addEventListener('click', closeWorksModal);

    // Close Works on outside click
    worksModal.addEventListener('click', (e) => {
        if (e.target == worksModal) {
            closeWorksModal();
        }
    });

    /* --- Social Modal Logic --- */
    const socialModal = document.getElementById("social-modal");
    const socialLink = document.querySelector('a[href="#social"]'); // Assuming nav link
    const socialCloseBtn = document.querySelector(".social-close");
    const nextBtnWorks = document.querySelector(".next-btn-works");

    function openSocialModal(e) {
        if (e) e.preventDefault();

        // If Works modal is open, close it first
        if (worksModal.classList.contains('show')) {
            closeWorksModal();
            setTimeout(() => {
                showSocial();
            }, 300);
        } else {
            showSocial();
        }
    }

    function showSocial() {
        socialModal.style.display = "flex";
        setTimeout(() => {
            socialModal.classList.add("show");
        }, 10);
    }

    function closeSocialModal() {
        socialModal.classList.remove("show");
        setTimeout(() => {
            socialModal.style.display = "none";
        }, 300);
    }

    // Event Listeners
    socialLink.addEventListener('click', openSocialModal);
    nextBtnWorks.addEventListener('click', openSocialModal);
    socialCloseBtn.addEventListener('click', closeSocialModal);

    socialModal.addEventListener('click', (e) => {
        if (e.target == socialModal) {
            closeSocialModal();
        }
    });
});
