function initMobileNavigation() {
    const nav = document.querySelector(".navbar");
    const toggle = nav?.querySelector(".menu-toggle");
    const links = nav?.querySelector(".nav-links");

    if (!toggle || !links) return;

    const mobile = window.matchMedia("(max-width: 768px)");
    const pageContent = document.querySelectorAll(".skip-link, main, .footer");
    const navControls = [...nav.querySelectorAll("a[href], button")];
    let open = false;

    function setOpen(nextOpen, restoreFocus = false) {
        open = nextOpen;
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
        document.documentElement.classList.toggle("nav-open", open);

        for (const element of pageContent) {
            element.inert = open;
        }

        if (restoreFocus) toggle.focus();
        links.hidden = mobile.matches && !open;
    }

    function syncViewport() {
        const focus = document.activeElement;
        toggle.hidden = !mobile.matches;
        setOpen(false, mobile.matches && links.contains(focus));

        if (!mobile.matches && focus === toggle) {
            const current = links.querySelector('[aria-current="location"]');
            (current ?? links.querySelector("a"))?.focus();
        }
    }

    toggle.addEventListener("click", () => setOpen(!open));

    nav.addEventListener("click", (event) => {
        const link = event.target.closest('a[href^="#"]');

        if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }

        const target = document.getElementById(link.hash.slice(1));
        if (open) setOpen(false, !target);
        target?.focus({ preventScroll: true });
    });

    document.addEventListener("keydown", (event) => {
        if (!open) return;

        if (event.key === "Escape") {
            event.preventDefault();
            setOpen(false, true);
        } else if (event.key === "Tab") {
            const first = navControls[0];
            const last = navControls[navControls.length - 1];
            const from = event.shiftKey ? first : last;
            const to = event.shiftKey ? last : first;

            if (document.activeElement === from) {
                event.preventDefault();
                to.focus();
            }
        }
    });

    document.addEventListener("click", (event) => {
        if (open && !nav.contains(event.target)) setOpen(false, true);
    });

    mobile.addEventListener("change", syncViewport);
    syncViewport();
    nav.classList.add("is-enhanced");
}

function initNavigationState() {
    const header = document.querySelector(".header");
    const sections = [...document.querySelectorAll("main section[id]")];
    const sectionLinks = new Map(
        [...document.querySelectorAll(".nav-links a")].map((link) => [link.hash.slice(1), link])
    );

    if (!header || sections.length === 0 || sectionLinks.size === 0) return;

    let activeLink;
    let scrolled;
    let scheduled = false;

    function update() {
        scheduled = false;
        const pastTop = window.scrollY > 30;

        if (pastTop !== scrolled) {
            header.classList.toggle("scrolled", pastTop);
            scrolled = pastTop;
        }

        const threshold = header.offsetHeight + Math.min(window.innerHeight * 0.2, 120);
        let currentId = sections[0].id;

        for (const section of sections) {
            if (section.getBoundingClientRect().top > threshold) break;
            currentId = section.id;
        }

        if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
            currentId = sections[sections.length - 1].id;
        }

        const nextLink = sectionLinks.get(currentId);
        if (nextLink === activeLink) return;

        activeLink?.removeAttribute("aria-current");
        nextLink?.setAttribute("aria-current", "location");
        activeLink = nextLink;
    }

    function scheduleUpdate() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(update);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("pageshow", scheduleUpdate);
    document.fonts?.ready.then(scheduleUpdate);
    update();
}

function initScrollReveal() {
    if (typeof IntersectionObserver !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const targets = document.querySelectorAll(
        ".section-heading, .about-content, .skill-card, .project-card, .experience-item, .contact-card"
    );

    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("reveal-enter");
            observer.unobserve(entry.target);
        }
    }, { threshold: 0.12 });

    for (const target of targets) observer.observe(target);
}

function initHeroMotion() {
    const visual = document.querySelector(".hero-visual");
    const toggle = visual?.querySelector(".hero-motion-toggle");
    if (!toggle) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused = false;

    function syncMotion() {
        if (reduced.matches) {
            delete visual.dataset.motion;
        } else {
            visual.dataset.motion = paused ? "paused" : "running";
        }
        toggle.hidden = reduced.matches;
        toggle.textContent = paused ? "Resume motion" : "Pause motion";
    }

    toggle.addEventListener("click", () => {
        paused = !paused;
        syncMotion();
    });
    reduced.addEventListener("change", syncMotion);
    syncMotion();
}

for (const initialize of [initMobileNavigation, initNavigationState, initScrollReveal, initHeroMotion]) {
    try {
        initialize();
    } catch (error) {
        console.error("Portfolio enhancement could not initialize.", error);
    }
}
