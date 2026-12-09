
/* =================================
   CONFIGURACIÓN DE PLANES
================================= */

const planes = [

    // FIBRA ÓPTICA URBANA
    { tipo: "fibra-urbana", nombre: "Fibra óptica urbana", velocidad: 500, precio: 39400 },
    { tipo: "fibra-urbana", nombre: "Fibra óptica urbana", velocidad: 550, precio: 50500 },
    { tipo: "fibra-urbana", nombre: "Fibra óptica urbana", velocidad: 600, precio: 61700 },
    { tipo: "fibra-urbana", nombre: "Fibra óptica urbana", velocidad: 650, precio: 79800 },
    { tipo: "fibra-urbana", nombre: "Fibra óptica urbana", velocidad: 700, precio: 101200 },
    { tipo: "fibra-urbana", nombre: "Fibra óptica urbana", velocidad: 750, precio: 112300 },
    { tipo: "fibra-urbana", nombre: "Fibra óptica urbana", velocidad: 850, precio: 168000 },

    // FIBRA ÓPTICA RURAL
    { tipo: "fibra-rural", nombre: "Fibra óptica rural", velocidad: 500, precio: 65100 },
    { tipo: "fibra-rural", nombre: "Fibra óptica rural", velocidad: 550, precio: 79800 },
    { tipo: "fibra-rural", nombre: "Fibra óptica rural", velocidad: 600, precio: 93900 },
    { tipo: "fibra-rural", nombre: "Fibra óptica rural", velocidad: 650, precio: 111300 },
    { tipo: "fibra-rural", nombre: "Fibra óptica rural", velocidad: 700, precio: 122800 },
    { tipo: "fibra-rural", nombre: "Fibra óptica rural", velocidad: 750, precio: 136500 },
    { tipo: "fibra-rural", nombre: "Fibra óptica rural", velocidad: 850, precio: 168000 },
    { tipo: "fibra-rural", nombre: "Fibra óptica rural", velocidad: 900, precio: 270300 },

    // INTERNET + TELEVISIÓN URBANO
    { tipo: "television", nombre: "Internet + TV urbano", velocidad: 500, precio: 81400 },
    { tipo: "television", nombre: "Internet + TV urbano", velocidad: 550, precio: 92500 },
    { tipo: "television", nombre: "Internet + TV urbano", velocidad: 600, precio: 103700 },
    { tipo: "television", nombre: "Internet + TV urbano", velocidad: 650, precio: 121800 },
    { tipo: "television", nombre: "Internet + TV urbano", velocidad: 700, precio: 141200 },
    { tipo: "television", nombre: "Internet + TV urbano", velocidad: 750, precio: 152300 },
    { tipo: "television", nombre: "Internet + TV urbano", velocidad: 850, precio: 165900 },
    { tipo: "television", nombre: "Internet + TV urbano", velocidad: 900, precio: 262500 },

    // INTERNET + TELEVISIÓN RURAL
    { tipo: "television", nombre: "Internet + TV rural", velocidad: 500, precio: 81400 },
    { tipo: "television", nombre: "Internet + TV rural", velocidad: 550, precio: 92500 },
    { tipo: "television", nombre: "Internet + TV rural", velocidad: 600, precio: 103700 },
    { tipo: "television", nombre: "Internet + TV rural", velocidad: 650, precio: 121800 },

    // RADIOENLACE URBANO
    { tipo: "radio-urbano", nombre: "Radioenlace urbano", velocidad: 8, precio: 37800 },
    { tipo: "radio-urbano", nombre: "Radioenlace urbano", velocidad: 9, precio: 48600 },
    { tipo: "radio-urbano", nombre: "Radioenlace urbano", velocidad: 11, precio: 59400 },

    // RADIOENLACE RURAL
    { tipo: "radio-rural", nombre: "Radioenlace rural", velocidad: 8, precio: 62700 },
    { tipo: "radio-rural", nombre: "Radioenlace rural", velocidad: 9, precio: 76700 },
    { tipo: "radio-rural", nombre: "Radioenlace rural", velocidad: 11, precio: 90800 },
    { tipo: "radio-rural", nombre: "Radioenlace rural", velocidad: 13, precio: 107100 }
];


/* =================================
   MOSTRAR PLANES
================================= */

const plansContainer = document.getElementById("plansContainer");

function formatearPrecio(precio) {
    return precio.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });
}

function mostrarPlanes(filtro = "todos") {

    if (!plansContainer) return;

    const planesFiltrados = filtro === "todos"
        ? planes
        : planes.filter(plan => {
            if (filtro === "internet") return plan.tipo === "fibra-urbana" || plan.tipo === "fibra-rural";
            if (filtro === "tv") return plan.tipo === "television";
            if (filtro === "radioenlace") return plan.tipo === "radio-urbano" || plan.tipo === "radio-rural";
            return plan.tipo === filtro;
        });

    plansContainer.innerHTML = "";

    if (planesFiltrados.length === 0) {
        plansContainer.innerHTML = "<p>No hay planes disponibles.</p>";
        return;
    }

    planesFiltrados.forEach(plan => {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("plan-card");
        const esRural = plan.nombre.toLowerCase().includes("rural");
        const categoria = plan.tipo.startsWith("fibra") ? "Fibra óptica" : plan.tipo === "television" ? "Internet + TV" : "Radioenlace";
        tarjeta.classList.add(plan.tipo.startsWith("fibra") ? "plan-fiber" : plan.tipo === "television" ? "plan-tv" : "plan-radio");
        tarjeta.classList.add(esRural ? "zone-rural" : "zone-urban");

        const mensaje = `Hola Ruralink, estoy interesado en el plan ${plan.nombre} de ${plan.velocidad} Mbps, con un valor de ${formatearPrecio(plan.precio)} mensuales. ¿Me pueden brindar más información?`;

        const enlaceWhatsApp =
            `https://wa.me/573117747126?text=${encodeURIComponent(mensaje)}`;

        tarjeta.innerHTML = `
            <div class="plan-labels">
                <span class="plan-category">${categoria}</span>
                <span class="plan-zone ${esRural ? "rural" : "urban"}">${esRural ? "Zona rural" : "Zona urbana"}</span>
            </div>
            <h3>${plan.nombre}</h3>

            <p class="plan-speed">
                ${plan.velocidad} Mbps
            </p>

            <p>Velocidad del plan</p>

            <p class="plan-price">
                ${formatearPrecio(plan.precio)}
                <small>/ mes</small>
            </p>

            ${plan.tipo === "television"
                ? "<p class=\"plan-detail\">Incluye 107 canales HD</p>"
                : "<p class=\"plan-detail\">Internet ilimitado</p>"
            }

            <a class="btn btn-primary"
               href="${enlaceWhatsApp}"
               target="_blank"
               rel="noopener noreferrer">
                Consultar plan
            </a>
        `;

        plansContainer.appendChild(tarjeta);
    });
}


/* =================================
   FILTRAR PLANES
================================= */

const botonesFiltro = document.querySelectorAll(".filter-btn");

botonesFiltro.forEach(boton => {

    boton.addEventListener("click", () => {

        botonesFiltro.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        boton.classList.add("active");
        boton.setAttribute("aria-pressed", "true");

        const filtro = boton.dataset.filter;

        mostrarPlanes(filtro);
    });

});

if (plansContainer) {
    const tipoSolicitado = new URLSearchParams(window.location.search).get("tipo");
    const mapaFiltros = { internet: "internet", tv: "tv", radioenlace: "radioenlace" };
    const filtroInicial = mapaFiltros[tipoSolicitado] || "todos";
    const botonInicial = document.querySelector(`.filter-btn[data-filter="${filtroInicial}"]`);
    if (botonInicial) {
        botonesFiltro.forEach(boton => {
            boton.classList.toggle("active", boton === botonInicial);
            boton.setAttribute("aria-pressed", boton === botonInicial ? "true" : "false");
        });
    }
    mostrarPlanes(filtroInicial);
}


/* =================================
   MENÚ PARA CELULARES
================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

document.querySelectorAll(".nav-links a").forEach(enlace => {

    enlace.addEventListener("click", () => {
        if (navLinks) navLinks.classList.remove("active");
    });

});


/* =================================
   AÑO AUTOMÁTICO
================================= */

const currentYear = document.getElementById("currentYear");
if (currentYear) currentYear.textContent = new Date().getFullYear();


/* =================================
   INICIAR PÁGINA
================================= */

if (plansContainer) mostrarPlanes();
