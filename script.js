(() => {
    const supportedMunicipalities = new Set([
        "Marinilla",
        "El Santuario",
        "El Carmen",
        "Cocorná"
    ]);

    const prices = {
        urbanInternet: [
            [500, 39400], [550, 50500], [600, 61700], [650, 79800], [700, 101200]
        ],
        ruralInternet: [
            [500, 65100], [550, 79800], [600, 93900], [650, 111300], [700, 122800]
        ],
        internetTv: [
            [500, 81400], [550, 92500], [600, 103700], [650, 121800]
        ],
        radio: [
            [8, 62700], [9, 76700], [11, 90800], [13, 107100]
        ]
    };

    const monthlyPlans = (entries, name, detail, technology) => entries.map(([speed, price]) => ({
        name,
        speed,
        price,
        detail,
        technology
    }));

    const servicesByZone = {
        urbana: [
            {
                key: "internet",
                name: "Solo internet",
                description: "Fibra óptica para tu hogar.",
                icon: "⌁",
                plans: monthlyPlans(prices.urbanInternet, "Internet por fibra óptica", "Internet ilimitado", "Fibra óptica")
            },
            {
                key: "internet-tv",
                name: "Internet + TV",
                description: "Conexión y 107 canales HD.",
                icon: "▣",
                plans: monthlyPlans(prices.internetTv, "Internet + TV por fibra óptica", "Incluye 107 canales HD", "Fibra óptica")
            },
            {
                key: "tv",
                name: "Solo televisión",
                description: "Televisión para tu hogar.",
                icon: "▣",
                plans: [{ name: "Solo televisión", price: 40000, detail: "Servicio de televisión", technology: "Televisión" }]
            }
        ],
        rural: [
            {
                key: "internet",
                name: "Solo internet",
                description: "Fibra óptica, sujeta a cobertura.",
                icon: "⌁",
                plans: monthlyPlans(prices.ruralInternet, "Internet por fibra óptica", "Internet ilimitado · sujeto a cobertura", "Fibra óptica")
            },
            {
                key: "internet-tv",
                name: "Internet + TV",
                description: "Fibra óptica y 107 canales HD.",
                icon: "▣",
                plans: monthlyPlans(prices.internetTv, "Internet + TV por fibra óptica", "Incluye 107 canales HD", "Fibra óptica")
            },
            {
                key: "radio",
                name: "Radioenlace",
                description: "Conectividad para sectores rurales.",
                icon: "◉",
                plans: monthlyPlans(prices.radio, "Internet por radioenlace", "Internet ilimitado", "Radioenlace")
            },
            {
                key: "tv",
                name: "Solo televisión",
                description: "Televisión para tu hogar.",
                icon: "▣",
                plans: [{ name: "Solo televisión", price: 40000, detail: "Servicio de televisión", technology: "Televisión" }]
            }
        ]
    };

    const municipalitySelect = document.getElementById("municipalitySelect");
    const zoneStep = document.getElementById("zoneStep");
    const serviceStep = document.getElementById("serviceStep");
    const serviceChoices = document.getElementById("serviceChoices");
    const resultsStep = document.getElementById("resultsStep");
    const plansContainer = document.getElementById("plansContainer");
    const selectedCoverage = document.getElementById("selectedCoverage");
    const coveragePending = document.getElementById("coveragePending");
    const coveragePendingTitle = document.getElementById("coveragePendingTitle");
    const coverageContact = document.getElementById("coverageContact");
    const zoneButtons = document.querySelectorAll("[data-zone]");
    const municipalityPicker = document.getElementById("municipalityPicker");
    const municipalityTrigger = document.getElementById("municipalityTrigger");
    const municipalityMenu = document.getElementById("municipalityMenu");
    const municipalitySelectedLabel = document.getElementById("municipalitySelectedLabel");
    const municipalityOptions = document.getElementById("municipalityOptions");

    const formatCurrency = (amount) => amount.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });

    const getRequestedService = () => {
        const requestedType = new URLSearchParams(window.location.search).get("tipo");
        return ({ internet: "internet", tv: "internet-tv", radioenlace: "radio" })[requestedType] || "";
    };

    let selectedMunicipality = "";
    let selectedZone = "";

    function closeMunicipalityMenu(returnFocus = false) {
        if (!municipalityMenu || !municipalityTrigger) return;
        municipalityMenu.hidden = true;
        municipalityTrigger.setAttribute("aria-expanded", "false");
        if (returnFocus) municipalityTrigger.focus();
    }

    function updateMunicipalitySelection() {
        if (!municipalitySelect || !municipalitySelectedLabel) return;
        selectedMunicipality = municipalitySelect.value;
        municipalitySelectedLabel.textContent = selectedMunicipality || "Selecciona tu municipio";
        municipalityOptions?.querySelectorAll("[data-municipality]").forEach((option) => {
            const isSelected = option.dataset.municipality === selectedMunicipality;
            option.classList.toggle("selected", isSelected);
            option.setAttribute("aria-pressed", String(isSelected));
        });
    }

    function buildMunicipalityOptions() {
        if (!municipalitySelect || !municipalityOptions) return;
        const options = Array.from(municipalitySelect.options)
            .filter((option) => option.value)
            .sort((first, second) => first.textContent.localeCompare(second.textContent, "es"));

        options.forEach((option) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "municipality-option";
            button.dataset.municipality = option.value;
            button.setAttribute("aria-pressed", "false");
            button.innerHTML = `<span class="municipality-option-pin" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span><span>${option.textContent}</span><span class="municipality-option-check" aria-hidden="true">✓</span>`;
            button.addEventListener("click", () => {
                municipalitySelect.value = option.value;
                updateMunicipalitySelection();
                closeMunicipalityMenu();
                municipalitySelect.dispatchEvent(new Event("change", { bubbles: true }));
            });
            municipalityOptions.append(button);
        });
    }

    function resetResults() {
        resultsStep.hidden = true;
        plansContainer.innerHTML = "";
        selectedCoverage.textContent = "";
        zoneButtons.forEach((button) => {
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        });
        serviceStep.hidden = true;
        serviceChoices.innerHTML = "";
        selectedZone = "";
    }

    function handleMunicipalityChange() {
        selectedMunicipality = municipalitySelect.value;
        updateMunicipalitySelection();
        resetResults();
        coveragePending.hidden = true;

        if (!selectedMunicipality) {
            zoneStep.hidden = true;
            return;
        }

        if (!supportedMunicipalities.has(selectedMunicipality)) {
            zoneStep.hidden = true;
            coveragePendingTitle.textContent = `Estamos preparando los planes para ${selectedMunicipality}`;
            const message = `Hola Ruralink, quiero consultar la cobertura y los planes disponibles en ${selectedMunicipality}.`;
            coverageContact.href = `https://wa.me/573117747126?text=${encodeURIComponent(message)}`;
            coveragePending.hidden = false;
            return;
        }

        zoneStep.hidden = false;
    }

    function showServiceChoices(zone) {
        selectedZone = zone;
        serviceStep.hidden = false;
        resultsStep.hidden = true;
        serviceChoices.innerHTML = "";

        zoneButtons.forEach((button) => {
            const active = button.dataset.zone === zone;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        servicesByZone[zone].forEach((service) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "plan-choice service-choice";
            button.dataset.service = service.key;
            button.setAttribute("aria-pressed", "false");
            button.innerHTML = `
                <span class="plan-choice-icon" aria-hidden="true">${service.icon}</span>
                <strong>${service.name}</strong>
                <small>${service.description}</small>
            `;
            button.addEventListener("click", () => showPlans(service));
            serviceChoices.append(button);
        });

        const requestedService = getRequestedService();
        const matchingService = servicesByZone[zone].find((service) => service.key === requestedService);
        if (matchingService) showPlans(matchingService);
    }

    function showPlans(service) {
        resultsStep.hidden = false;
        plansContainer.innerHTML = "";
        serviceChoices.querySelectorAll(".service-choice").forEach((button) => {
            const active = button.dataset.service === service.key;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        const zoneLabel = selectedZone === "urbana" ? "Zona urbana" : "Zona rural";
        selectedCoverage.textContent = `${selectedMunicipality} · ${zoneLabel} · ${service.name}`;

        service.plans.forEach((plan) => {
            const card = document.createElement("article");
            const serviceClass = service.key === "radio" ? "plan-radio" : service.key.includes("tv") ? "plan-tv" : "plan-fiber";
            card.className = `plan-card ${serviceClass} ${selectedZone === "rural" ? "zone-rural" : "zone-urban"}`;

            const message = `Hola Ruralink, quiero consultar disponibilidad del plan ${plan.name}${plan.speed ? ` de ${plan.speed} Mbps` : ""} en ${selectedMunicipality}, ${zoneLabel}. Valor publicado: ${formatCurrency(plan.price)} al mes.`;
            const whatsappUrl = `https://wa.me/573117747126?text=${encodeURIComponent(message)}`;
            const speedMarkup = plan.speed
                ? `<p class="plan-speed">${plan.speed} Mbps</p><p>Velocidad del plan</p>`
                : `<p class="plan-service-label">${plan.technology}</p><p>Servicio disponible en esta zona</p>`;

            card.innerHTML = `
                <div class="plan-labels">
                    <span class="plan-category">${plan.technology}</span>
                    <span class="plan-zone ${selectedZone === "rural" ? "rural" : "urban"}">${zoneLabel}</span>
                </div>
                <h3>${plan.name}</h3>
                ${speedMarkup}
                <p class="plan-price">${formatCurrency(plan.price)} <small>/ mes</small></p>
                <p class="plan-detail">${plan.detail}</p>
                <a class="btn btn-primary" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">Consultar disponibilidad ↗</a>
            `;
            plansContainer.append(card);
        });
    }

    if (municipalitySelect) {
        buildMunicipalityOptions();
        municipalitySelect.addEventListener("change", handleMunicipalityChange);
        zoneButtons.forEach((button) => button.addEventListener("click", () => showServiceChoices(button.dataset.zone)));

        municipalityTrigger?.addEventListener("click", () => {
            const shouldOpen = municipalityMenu.hidden;
            municipalityMenu.hidden = !shouldOpen;
            municipalityTrigger.setAttribute("aria-expanded", String(shouldOpen));
            if (shouldOpen) municipalityOptions.querySelector("[data-municipality]")?.focus();
        });
        municipalityMenu?.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeMunicipalityMenu(true);
        });
        document.addEventListener("click", (event) => {
            if (municipalityPicker && !municipalityPicker.contains(event.target)) closeMunicipalityMenu();
        });

        const requestedMunicipality = new URLSearchParams(window.location.search).get("municipio");
        if (requestedMunicipality && Array.from(municipalitySelect.options).some((option) => option.value === requestedMunicipality)) {
            municipalitySelect.value = requestedMunicipality;
            handleMunicipalityChange();
        }
    }

    const currentYear = document.getElementById("currentYear");
    if (currentYear) currentYear.textContent = new Date().getFullYear();
})();
