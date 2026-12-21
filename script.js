(() => {
    const supportedMunicipalities = new Set([
        "Marinilla",
        "El Santuario",
        "El Carmen",
        "Cocorná",
        "El Peñol",
        "Guatapé",
        "Granada",
        "San Francisco",
        "San Vicente",
        "Guarne",
        "Rionegro"
    ]);
    const ruralWirelessOnlyMunicipalities = new Set(["El Peñol", "Guatapé"]);
    const ruralZoneOnlyMunicipalities = new Set(["El Peñol", "Guatapé"]);
    const urbanAndRuralRadioMunicipalities = new Set(["Granada", "San Francisco"]);

    const prices = {
        urbanInternet: [
            [500, 41400], [550, 53000], [600, 64800], [650, 83800], [700, 106200],
            [750, 117900], [800, 141100], [850, 176400], [900, 283800]
        ],
        ruralInternet: [
            [500, 68300], [550, 83800], [600, 98600], [650, 116900], [700, 128900],
            [750, 143300], [850, 176400], [900, 283800]
        ],
        urbanInternetTv: [
            [500, 85400], [550, 97100], [600, 108900], [650, 127900], [700, 148200],
            [750, 160000], [800, 174200], [850, 198500], [900, 275600]
        ],
        ruralInternetTv: [
            [500, 85400], [550, 97100], [600, 108900], [650, 127900]
        ],
        radio: [
            [8, 65800], [9, 80500], [11, 95300], [13, 112500]
        ],
        urbanRadio: [
            [8, 39700], [9, 51000], [11, 62400]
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
                icon: "wifi",
                plans: monthlyPlans(prices.urbanInternet, "Internet por fibra óptica", "Internet ilimitado", "Fibra óptica"),
                morePlans: true
            },
            {
                key: "internet-tv",
                name: "Internet + TV",
                description: "Internet y más de 100 canales HD y SD, sin repeticiones.",
                icon: "tv",
                plans: monthlyPlans(prices.urbanInternetTv, "Internet + TV por fibra óptica", "Incluye más de 100 canales HD y SD, sin repeticiones", "Fibra óptica")
            },
            {
                key: "tv",
                name: "Solo televisión",
                description: "Televisión para tu hogar.",
                icon: "tv",
                plans: [{ name: "Solo televisión", price: 42000, detail: "Servicio de televisión", technology: "Televisión" }]
            }
        ],
        rural: [
            {
                key: "internet",
                name: "Solo internet",
                description: "Fibra óptica, sujeta a cobertura.",
                icon: "wifi",
                plans: monthlyPlans(prices.ruralInternet, "Internet por fibra óptica", "Internet ilimitado · sujeto a cobertura", "Fibra óptica"),
                morePlans: true
            },
            {
                key: "internet-tv",
                name: "Internet + TV",
                description: "Fibra óptica y más de 100 canales HD y SD, sin repeticiones.",
                icon: "tv",
                plans: monthlyPlans(prices.ruralInternetTv, "Internet + TV por fibra óptica", "Incluye más de 100 canales HD y SD, sin repeticiones", "Fibra óptica")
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
                icon: "tv",
                plans: [{ name: "Solo televisión", price: 42000, detail: "Servicio de televisión", technology: "Televisión" }]
            }
        ]
    };

    const municipalitySelect = document.getElementById("municipalitySelect");
    const zoneStep = document.getElementById("zoneStep");
    const serviceStep = document.getElementById("serviceStep");
    const serviceChoices = document.getElementById("serviceChoices");
    const resultsStep = document.getElementById("resultsStep");
    const plansContainer = document.getElementById("plansContainer");
    const planConditions = document.getElementById("planConditions");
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
    const stratumSelect = document.getElementById("stratumSelect");
    const comparatorLocation = document.getElementById("comparatorLocation");
    const comparatorEmpty = document.getElementById("comparatorEmpty");
    const comparatorTableWrap = document.getElementById("comparatorTableWrap");
    const comparatorRows = document.getElementById("comparatorRows");
    const stratumPriceHeading = document.getElementById("stratumPriceHeading");

    const formatCurrency = (amount) => amount.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });

    const serviceIcons = {
        wifi: '<svg viewBox="0 0 24 24" fill="none"><path d="M2.5 8.8a15.7 15.7 0 0 1 19 0M5.7 12.2a10.4 10.4 0 0 1 12.6 0M8.9 15.6a5.2 5.2 0 0 1 6.2 0"/><circle cx="12" cy="19" r="1"/></svg>',
        tv: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="7" width="17" height="12" rx="2"/><path d="m8 3 4 4 4-4M9 22h6m-3-3v3"/></svg>'
    };

    const getRequestedService = () => {
        const requestedType = new URLSearchParams(window.location.search).get("tipo");
        return ({ internet: "internet", tv: "internet-tv", radioenlace: "radio" })[requestedType] || "";
    };

    let selectedMunicipality = "";
    let selectedZone = "";
    let activeServices = [];
    let selectedService = null;

    function getZoneLabel() {
        if (selectedZone === "urbana") return urbanAndRuralRadioMunicipalities.has(selectedMunicipality) ? "Zona urbana radio" : "Zona urbana";
        if (selectedZone === "rural-radio") return "Zona rural radio";
        if (selectedZone === "rural-fiber") return "Zona rural fibra";
        return urbanAndRuralRadioMunicipalities.has(selectedMunicipality) ? "Zona rural radio" : "Zona rural";
    }

    function getInstallationBasePrice(service) {
        const ruralSelection = selectedZone.startsWith("rural");
        const isRadio = service.plans.some((plan) => plan.technology === "Radioenlace");
        const isFiber = service.plans.some((plan) => plan.technology === "Fibra óptica");
        if (isRadio) return ruralSelection ? 100000 : 50000;
        if (isFiber && service.key === "internet") return ruralSelection ? 88000 : 50000;
        if (isFiber && service.key === "internet-tv") return 50000;
        if (service.key === "tv" && !ruralSelection) return 50000;
        return null;
    }

    function getInstallationPriceLabel(service) {
        const basePrice = getInstallationBasePrice(service);
        if (basePrice === null) return "Consulta el costo de instalación con Ruralink.";
        const includesVat = Number(stratumSelect?.value || 1) >= 4;
        const amount = includesVat ? Math.round(basePrice * 1.19) : basePrice;
        return `${formatCurrency(amount)} · pago único${includesVat ? " · incluye IVA 19%" : ""}`;
    }

    function getEstimatedStratumPrice(service, plan, stratum) {
        const price = Number(plan.price);
        if (stratum <= 3) return { price, note: "Tarifa mensual publicada." };
        return {
            price: Math.round(price * 1.19),
            note: "Incluye IVA del 19% según las condiciones publicadas."
        };
    }

    function renderPlanConditions(service) {
        if (!planConditions) return;
        const installation = getInstallationPriceLabel(service);

        const serviceDetails = service.key === "internet-tv"
            ? `<article><h4>Televisión incluida</h4><p>Internet fijo ilimitado y más de 100 canales HD y SD, sin repeticiones. La programación puede variar según cobertura. La instalación estándar da hasta 2 conexiones; una adicional cuesta $10.000 durante la instalación (máximo 3 puntos). Se instalan hasta 2 decodificadores; los adicionales los compra el usuario.</p></article>`
            : service.key === "tv"
                ? `<article><h4>Servicio de televisión</h4><p>La tarifa mensual publicada es $42.000. Consulta con Ruralink la parrilla vigente y la instalación para televisión sola.</p></article>`
                : `<article><h4>Tu conexión</h4><p>Internet fijo ilimitado, sin cláusula de permanencia y sujeto a cobertura. La velocidad corresponde al plan que elijas.</p></article>`;

        planConditions.innerHTML = `
            <details class="plan-conditions-details" open>
                <summary>Instalación y condiciones de ${service.name.toLowerCase()}</summary>
                <div class="plan-conditions-grid">
                    <article>
                        <h4>Instalación</h4>
                        <p class="plan-installation-price">${installation}</p>
                        <p>Servicio sujeto a cobertura y sin cláusula de permanencia. La instalación se paga al técnico después de confirmar cobertura y completar el trabajo. Si la visita determina que no hay cobertura, no tiene costo.</p>
                    </article>
                    ${serviceDetails}
                    <article>
                        <h4>Requisitos y facturación</h4>
                        <p>El titular debe presentar cédula o RUT, una factura de servicio público donde aparezca el estrato, correo activo y una toma doble. El contrato lo firma el titular durante la visita.</p>
                        <p>La factura es electrónica. El pago se realiza del 1 al 16 de cada mes, para el mes en curso o vencido.</p>
                    </article>
                    <article>
                        <h4>Equipos y reconexión</h4>
                        <p>Los equipos se entregan en comodato y deben devolverse en buen estado al terminar el servicio. El pago tardío genera un cargo de reconexión de $1.466.</p>
                    </article>
                </div>
            </details>
        `;
        planConditions.hidden = false;
    }

    function renderPlanComparator() {
        if (!stratumSelect || !comparatorRows || !comparatorTableWrap || !comparatorEmpty) return;
        const stratum = Number(stratumSelect.value || 1);
        stratumPriceHeading.textContent = `Precio según estrato ${stratum} / mes`;
        comparatorRows.innerHTML = "";

        if (!selectedMunicipality || !selectedZone || !activeServices.length) {
            comparatorLocation.textContent = "Selecciona tu municipio y zona para ver los planes configurados.";
            comparatorTableWrap.hidden = true;
            comparatorEmpty.hidden = false;
            return;
        }

        comparatorLocation.textContent = `${selectedMunicipality} · ${getZoneLabel()} · ${activeServices.reduce((count, service) => count + service.plans.length, 0)} opciones disponibles`;
        activeServices.forEach((service) => {
            service.plans.forEach((plan) => {
                const estimate = getEstimatedStratumPrice(service, plan, stratum);
                const row = document.createElement("tr");
                const speed = plan.speed ? `${plan.speed} Mbps` : "Solo televisión";
                const benefits = plan.speed
                    ? service.key === "internet-tv"
                        ? "Internet ilimitado · más de 100 canales HD y SD, sin repeticiones"
                        : plan.detail
                    : "Servicio de televisión para el hogar";
                const estimateMarkup = estimate.price === null
                    ? `<strong>Consultar</strong><small>${estimate.note}</small>`
                    : `<strong>${formatCurrency(estimate.price)}</strong><small>${estimate.note}</small>`;

                row.innerHTML = `
                    <th scope="row"><strong>${service.name}</strong><small>${plan.name}</small></th>
                    <td>${speed}</td>
                    <td>${plan.technology}</td>
                    <td>${benefits}</td>
                    <td><strong>${formatCurrency(plan.price)}</strong><small>Tarifa mensual publicada</small></td>
                    <td>${estimateMarkup}</td>
                `;
                comparatorRows.append(row);
            });
        });

        comparatorEmpty.hidden = true;
        comparatorTableWrap.hidden = false;
    }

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
        activeServices = [];
        selectedService = null;
        if (planConditions) planConditions.hidden = true;
        renderPlanComparator();
    }

    function configureZoneChoices(mode = "standard") {
        const choices = Array.from(zoneButtons);
        const labels = mode === "rionegro"
            ? [
                ["rural-radio", "Zona rural radio", "Internet por radioenlace"],
                ["rural-fiber", "Zona rural fibra", "Fibra óptica y servicios disponibles"]
            ]
            : mode === "radio"
                ? [
                    ["urbana", "Zona urbana radio", "Radioenlace en la cabecera municipal"],
                    ["rural", "Zona rural radio", "Radioenlace en veredas y sectores rurales"]
                ]
            : [
                ["urbana", "Zona urbana", "Cabecera municipal"],
                ["rural", "Zona rural", "Veredas y sectores rurales"]
            ];

        choices.forEach((button, index) => {
            const [zone, title, detail] = labels[index];
            button.dataset.zone = zone;
            button.querySelector("strong").textContent = title;
            button.querySelector("small").textContent = detail;
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        });
    }

    function handleMunicipalityChange() {
        selectedMunicipality = municipalitySelect.value;
        updateMunicipalitySelection();
        resetResults();
        coveragePending.hidden = true;

        if (!selectedMunicipality) {
            zoneStep.hidden = true;
            configureZoneChoices();
            return;
        }

        if (!supportedMunicipalities.has(selectedMunicipality)) {
            zoneStep.hidden = true;
            configureZoneChoices();
            coveragePendingTitle.textContent = `Estamos preparando los planes para ${selectedMunicipality}`;
            const message = `Hola Ruralink, quiero consultar la cobertura y los planes disponibles en ${selectedMunicipality}.`;
            coverageContact.href = `https://wa.me/573117747126?text=${encodeURIComponent(message)}`;
            coveragePending.hidden = false;
            return;
        }

        if (ruralZoneOnlyMunicipalities.has(selectedMunicipality)) {
            configureZoneChoices();
            zoneStep.hidden = true;
            showServiceChoices("rural");
            return;
        }

        const zoneMode = selectedMunicipality === "Rionegro"
            ? "rionegro"
            : urbanAndRuralRadioMunicipalities.has(selectedMunicipality) ? "radio" : "standard";
        configureZoneChoices(zoneMode);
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

        let availableServices;
        if (ruralWirelessOnlyMunicipalities.has(selectedMunicipality)
            || (selectedMunicipality === "Rionegro" && zone === "rural-radio")) {
            availableServices = [{
                key: "radio",
                name: "Solo internet",
                description: "Conexión rural por radioenlace.",
                icon: "wifi",
                plans: monthlyPlans(prices.radio, "Solo internet por radioenlace", "Internet ilimitado", "Radioenlace")
            }];
        } else if (urbanAndRuralRadioMunicipalities.has(selectedMunicipality)) {
            const isUrban = zone === "urbana";
            const radioPlans = isUrban ? prices.urbanRadio : prices.radio;
            availableServices = [{
                key: "radio",
                name: isUrban ? "Radioenlace" : "Solo internet",
                description: isUrban
                    ? "Internet por radioenlace en zona urbana."
                    : "Internet por radioenlace en zona rural.",
                icon: "wifi",
                plans: monthlyPlans(
                    radioPlans,
                    isUrban ? "Internet por radioenlace" : "Solo internet por radioenlace",
                    "Internet ilimitado",
                    "Radioenlace"
                )
            }];
        } else {
            availableServices = servicesByZone[zone.startsWith("rural") ? "rural" : "urbana"];
        }
        activeServices = availableServices;
        renderPlanComparator();

        availableServices.forEach((service) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "plan-choice service-choice";
            button.dataset.service = service.key;
            button.setAttribute("aria-pressed", "false");
            const iconMarkup = serviceIcons[service.icon] || `<span aria-hidden="true">${service.icon}</span>`;
            button.innerHTML = `
                <span class="plan-choice-icon" aria-hidden="true">${iconMarkup}</span>
                <strong>${service.name}</strong>
                <small>${service.description}</small>
            `;
            button.addEventListener("click", () => showPlans(service));
            serviceChoices.append(button);
        });

        const requestedService = getRequestedService();
        const matchingService = availableServices.find((service) => service.key === requestedService);
        if (matchingService) showPlans(matchingService);
    }

    function showPlans(service) {
        selectedService = service;
        resultsStep.hidden = false;
        plansContainer.innerHTML = "";
        serviceChoices.querySelectorAll(".service-choice").forEach((button) => {
            const active = button.dataset.service === service.key;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        let zoneLabel = selectedZone === "urbana" ? "Zona urbana" : "Zona rural";
        if (selectedZone === "rural-radio") zoneLabel = "Zona rural radio";
        if (selectedZone === "rural-fiber") zoneLabel = "Zona rural fibra";
        if (urbanAndRuralRadioMunicipalities.has(selectedMunicipality)) {
            zoneLabel = selectedZone === "urbana" ? "Zona urbana radio" : "Zona rural radio";
        }
        const ruralSelection = selectedZone.startsWith("rural");
        selectedCoverage.textContent = `${selectedMunicipality} · ${zoneLabel} · ${service.name}`;

        service.plans.forEach((plan) => {
            const card = document.createElement("article");
            const serviceClass = service.key === "radio" ? "plan-radio" : service.key.includes("tv") ? "plan-tv" : "plan-fiber";
            card.className = `plan-card ${serviceClass} ${ruralSelection ? "zone-rural" : "zone-urban"}`;

            const message = `Hola Ruralink, quiero consultar disponibilidad del plan ${plan.name}${plan.speed ? ` de ${plan.speed} Mbps` : ""} en ${selectedMunicipality}, ${zoneLabel}. Valor publicado: ${formatCurrency(plan.price)} al mes.`;
            const whatsappUrl = `https://wa.me/573117747126?text=${encodeURIComponent(message)}`;
            const speedMarkup = plan.speed
                ? `<p class="plan-speed">${plan.speed} Mbps</p><p>Velocidad del plan</p>`
                : `<p class="plan-service-label">${plan.technology}</p><p>Servicio disponible en esta zona</p>`;

            card.innerHTML = `
                <div class="plan-labels">
                    <span class="plan-category">${plan.technology}</span>
                    <span class="plan-zone ${ruralSelection ? "rural" : "urban"}">${zoneLabel}</span>
                </div>
                <h3>${plan.name}</h3>
                ${speedMarkup}
                <p class="plan-price">${formatCurrency(plan.price)} <small>/ mes</small></p>
                <p class="plan-installation-line"><span>Instalación</span><strong>${getInstallationPriceLabel(service)}</strong></p>
                <p class="plan-detail">${plan.detail}</p>
                <a class="btn btn-primary" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">Consultar disponibilidad ↗</a>
            `;
            plansContainer.append(card);
        });

        if (service.morePlans) {
            const contactCard = document.createElement("article");
            contactCard.className = "plan-card plan-contact-card";
            const morePlansMessage = `Hola Ruralink, quiero consultar más opciones de velocidad para ${service.name} en ${selectedMunicipality}, ${zoneLabel}.`;
            const morePlansWhatsappUrl = `https://wa.me/573117747126?text=${encodeURIComponent(morePlansMessage)}`;
            contactCard.innerHTML = `
                <span class="plan-contact-icon" aria-hidden="true">＋</span>
                <p class="plan-contact-eyebrow">MÁS OPCIONES</p>
                <h3>¿Necesitas más megas?</h3>
                <p class="plan-contact-description">Pregunta por más planes disponibles para ${selectedMunicipality}.</p>
                <a class="btn btn-primary" href="${morePlansWhatsappUrl}" target="_blank" rel="noopener noreferrer">Preguntar por WhatsApp ↗</a>
            `;
            plansContainer.append(contactCard);
        }

        renderPlanConditions(service);
    }

    if (municipalitySelect) {
        buildMunicipalityOptions();
        municipalitySelect.addEventListener("change", handleMunicipalityChange);
        stratumSelect?.addEventListener("change", () => {
            renderPlanComparator();
            if (selectedService) showPlans(selectedService);
        });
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
