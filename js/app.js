document.addEventListener("DOMContentLoaded", () => {

    /* =================================
       Elements
    ================================= */

    const header = document.querySelector(".header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("main section[id]");


    /* =================================
       Mobile Navigation
    ================================= */

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

        document.body.style.overflow =
            isOpen ? "hidden" : "";

    });


    navItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            document.body.style.overflow = "";

        });

    });


    /* =================================
       Header on Scroll
    ================================= */

    const updateHeader = () => {

        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    };


    /* =================================
       Active Navigation Link
    ================================= */

    const updateActiveLink = () => {

        let currentSection = "home";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 200;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });


        navItems.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                `#${currentSection}`
            ) {
                link.classList.add("active");
            }

        });

    };


    /* =================================
       Scroll Reveal
    ================================= */

    const revealElements = document.querySelectorAll(
        `
        .section-heading,
        .skills-intro,
        .about-content,
        .about-card,
        .skill-card,
        .projects-intro,
        .project-card,
        .experience-intro,
        .experience-item,
        .contact-content,
        .contact-card
        `
    );


    revealElements.forEach(element => {
        element.classList.add("reveal");
    });


    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =================================
       Scroll Events
    ================================= */

    window.addEventListener("scroll", () => {
        updateHeader();
        updateActiveLink();
    });


    updateHeader();
    updateActiveLink();

});