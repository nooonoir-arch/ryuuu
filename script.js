document.addEventListener("DOMContentLoaded", function() {

    // 1. Inisialisasi AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        once: true,
        offset: 50, // Muncul sedikit lebih cepat
    });

    // 2. Logika untuk Hamburger Menu
    const hamburger = document.querySelector(".hamburger-menu");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-menu a");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active"); 
        navMenu.classList.toggle("active");
    });

    // Menutup menu mobile setelah link diklik
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu.classList.contains("active")) {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            }
        });
    });

    // 3. Logika untuk Tab Kejuruan (Sama seperti V1)
    const tabButtons = document.querySelectorAll(".tab-button");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetTab = button.getAttribute("data-tab");
            const targetContent = document.getElementById(targetTab);

            tabButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            tabContents.forEach(content => content.classList.remove("active"));
            targetContent.classList.add("active");
        });
    });

    // 4. FITUR BARU: Navbar Dinamis (Berubah saat scroll)
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) { // Jika di-scroll lebih dari 50px
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 5. FITUR BARU: Tombol "Back to Top"
    const backToTopBtn = document.getElementById("backToTopBtn");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) { // Muncul setelah 300px
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    });

    // 6. FITUR BARU: Animasi Ketik (Typewriter) di Hero
    const subtitleElement = document.querySelector(".hero-subtitle");
    const phrases = [
        "Unggul dalam Robotika.",
        "Kreatif dalam Desain.",
        "Mapan dalam Bisnis Digital."
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            // Sedang menghapus
            subtitleElement.textContent = currentPhrase.substring(0, charIndex--);
        } else {
            // Sedang mengetik
            subtitleElement.textContent = currentPhrase.substring(0, charIndex++);
        }

        // Tentukan apa selanjutnya
        if (!isDeleting && charIndex === currentPhrase.length) {
            // Selesai ngetik, tunggu -> lalu hapus
            setTimeout(() => isDeleting = true, 2000);
        } else if (isDeleting && charIndex === 0) {
            // Selesai hapus, ganti frase
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }

        // Atur kecepatan
        const typingSpeed = isDeleting ? 50 : 150;
        setTimeout(typeEffect, typingSpeed);
    }

    // Mulai animasi ketik
    typeEffect();

});
