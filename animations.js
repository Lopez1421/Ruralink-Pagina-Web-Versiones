(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
        "main > section",
        ".hero-content",
        ".legal-hero",
        ".normativity-hero",
        ".authority-hero",
        ".plans-hero-content",
        ".billing-hero-inner",
        ".stat-item",
        ".tv-highlight",
        ".service-card",
        ".plan-card",
        ".contact-heading",
        ".contact-card",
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
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const siblings = Array.from(entry.target.parentElement.children)
                .filter((child) => child.classList.contains("scroll-reveal"));
            const delay = Math.min(Math.max(siblings.indexOf(entry.target), 0) % 5 * 65, 260);
            entry.target.style.setProperty("--reveal-delay", `${delay}ms`);
            entry.target.classList.add("is-visible");
            if (entry.target.matches(".stat-item")) {
                animateCountersOnce(entry.target.closest(".stats-container"));
            }
            currentObserver.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    targets.forEach((element) => observer.observe(element));
})();
