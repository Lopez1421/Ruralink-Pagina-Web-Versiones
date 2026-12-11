(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navLinks");

    if (menuToggle && navMenu) {
        const closeMenu = () => {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");
        };

        menuToggle.addEventListener("click", () => {
            const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
            navMenu.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
        });

        navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeMenu();
        });
        document.addEventListener("click", (event) => {
            if (!event.target.closest(".navbar")) closeMenu();
        });
        window.addEventListener("resize", () => {
            if (window.innerWidth > 900) closeMenu();
        });
    }

    function animateCounter(item) {
        const counter = item.querySelector("[data-counter]");
        if (!counter || reduceMotion) return;

        const target = Number(counter.dataset.counter);
        const suffix = counter.dataset.counterSuffix || "";
        const duration = 1900;
        const formatter = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
        let startTime;

        counter.textContent = `0${suffix}`;

        function tick(timestamp) {
            if (startTime === undefined) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * easedProgress);
            counter.textContent = `${formatter.format(current)}${suffix}`;

            if (progress < 1) {
                window.requestAnimationFrame(tick);
            } else {
                counter.textContent = `${formatter.format(target)}${suffix}`;
            }
        }

        window.requestAnimationFrame(tick);
    }

    function animateCountersOnce(container) {
        if (!container || container.dataset.countersStarted === "true") return;
        container.dataset.countersStarted = "true";
        container.querySelectorAll(".stat-item").forEach(animateCounter);
    }

    const targets = document.querySelectorAll([
        ".hero-content",
        ".about-hero-copy",
        ".about-hero-image",
        ".about-section-heading",
        ".about-story-image",
        ".about-story-copy",
        ".about-purpose-card",
        ".about-team-copy",
        ".about-team-image",
        ".coverage-heading",
        ".legal-hero",
        ".normativity-hero",
        ".authority-hero",
        ".plans-hero-content",
        ".billing-hero-inner",
        ".stat-item",
        ".municipalities",
        ".municipality",
        ".services-heading",
        ".tv-eyebrow",
        ".channels-hero-content",
        ".channel-category",
        ".tv-showcase h2",
        ".tv-intro",
        ".tv-highlight",
        ".service-card",
        ".plan-card",
        ".plans-heading",
        ".plans-filters",
        ".plans-note",
        ".contact-heading",
        ".contact-card",
        ".speedtest-image-card",
        ".speedtest-content",
        ".legal-card",
        ".normativity-intro",
        ".normativity-card",
        ".matrix-card",
        ".supplementary-documents",
        ".authority-panel",
        ".indicators-intro",
        ".indicator-year",
        ".indicator-card",
        ".billing-date-card",
        ".online-payment-card",
        ".cash-payment-card",
        ".municipality-card"
    ].join(","));

    if (!targets.length) return;

    const revealImmediately = reduceMotion
        || !("IntersectionObserver" in window);

    targets.forEach((element) => element.classList.add("scroll-reveal"));

    if (revealImmediately) {
        targets.forEach((element) => element.classList.add("is-visible"));
        if (!reduceMotion) animateCountersOnce(document.querySelector(".stats-container"));
        return;
    }

    function reveal(element) {
        const siblings = Array.from(element.parentElement.children)
            .filter((child) => child.classList.contains("scroll-reveal"));
        const delay = Math.min(Math.max(siblings.indexOf(element), 0) % 5 * 45, 180);
        element.style.setProperty("--reveal-delay", `${delay}ms`);
        element.classList.add("is-visible");
        if (element.matches(".stat-item")) {
            animateCountersOnce(element.closest(".stats-container"));
        }
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            reveal(entry.target);
            currentObserver.unobserve(entry.target);
        });
    }, { threshold: 0, rootMargin: "0px" });

    targets.forEach((element) => {
        const bounds = element.getBoundingClientRect();
        const visibleOnLoad = bounds.top < window.innerHeight && bounds.bottom > 0;
        if (visibleOnLoad) reveal(element);
        else observer.observe(element);
    });
})();
