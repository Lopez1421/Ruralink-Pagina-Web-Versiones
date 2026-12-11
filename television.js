(() => {
    const categories = [
        { name: "Nacionales", channels: ["Caracol Televisión", "RCN Televisión", "Canal Uno", "Señal Colombia", "Canal Institucional", "Canal del Congreso", "RCN TV HD", "Caracol HD2"] },
        { name: "Regionales", channels: ["Telecafé", "Safari", "Teleantioquia", "Teleislas", "Citytv", "Canal Capital", "Telecaribe", "Canal TRO", "Telepacífico", "Trece+", "Canal Zoom", "Teleantioquia Emociona"] },
        { name: "Infantiles", channels: ["Cartoonito", "Cartoon Network", "Disney Channel", "Disney Junior", "Discovery Kids", "Canal Infantil", "Nick", "Tooncast", "Baby TV", "FMH Kids", "Animotion", "Memorias Toons", "Nick Jr."] },
        { name: "Documentales", channels: ["Discovery Channel", "Animal Planet", "Discovery Home & Health", "Investigation Discovery", "Discovery Turbo", "TLC HD", "Discovery Science", "Discovery HGTV", "Love Nature", "National Geographic", "History Channel", "History 2", "Atlas"] },
        { name: "Variedad", channels: ["Azmundo", "Azteca Corazón", "Azteca Clic", "Univision", "Telemundo", "E!", "IVC", "Hogar TV", "CGTN Español", "CGTN Documentary", "Star Channel", "UltraHit"] },
        { name: "Cocina, agro y novelas", channels: ["Food Network", "TV Agro", "Canal de las Estrellas", "Tlnovelas"] },
        { name: "Deportes", channels: ["ESPN", "ESPN 2", "ESPN 3", "ESPN 4", "ESPN 5", "ESPN 6", "ESPN 7", "Win Sports"] },
        { name: "Películas", channels: ["TNT", "Cinecanal", "FX", "FMH Movie", "Comedy Central", "Universal", "Universal Channel", "USA Network", "Warner Bros.", "Cine Hispano", "Space", "Golden", "De Película", "Azteca Cinema", "TCM", "Cine Premium", "Hollywood Channel", "Cine Familiar", "Memorias Film"] },
        { name: "Series", channels: ["AXN", "TNT Series", "A&E", "Pánico", "Far West", "Flashback", "Memorias Series"] },
        { name: "Series y películas", channels: ["Sony", "Pánico", "Lifetime", "Cine Platino", "Cine Mexicano", "Sony Movies", "FMH Family", "Rewind"] },
        { name: "Noticias", channels: ["Cable Noticias", "CNN en Español", "France 24"] },
        { name: "Música", channels: ["HTV", "Rumba TV", "Telenostalgia", "La Kalle", "Video Rola", "Mi Música Televisión", "Mi Música Salsa", "Mi Música Popular", "Mi Música Reggaetón", "Romántica", "Memorias", "Memorias Corazón", "Memorias Tropical", "Memorias Classic", "Kizzi"] },
        { name: "Religiosos", channels: ["Tele VID", "Cristovisión", "Teleamiga", "EWTN", "Enlace", "3ABN"] }
    ];

    // Logos descargados de la página original de Ruralink. Se sirven desde el
    // propio sitio para que la guía no dependa de recursos externos.
    const logoFolder = "./assets/images/television/";
    const logos = {
        "Caracol Televisión": "logo-caracol.jpg",
        "RCN Televisión": "Canal_RCN_logo.jpg",
        "Canal Uno": "logo-canal-UNO.jpg",
        "Señal Colombia": "senalcolombia.jpg",
        "Canal Institucional": "logo-canal-institucional.png",
        "Canal del Congreso": "CANAL-CONGRESO.png",
        "RCN TV HD": "RCNHD2-C.jpg",
        "Caracol HD2": "logo-caracol.jpg",
        "Telecafé": "brand.gif",
        "Safari": "LOGO-SAFARI.jpeg",
        "Teleantioquia": "TELEANTIOQUIA.png",
        "Teleantioquia Emociona": "TELEANTIOQUIA.png",
        "Teleislas": "Teleislas_Logo.png",
        "Citytv": "city.png",
        "Canal Capital": "canal-capital.png",
        "Telecaribe": "logo-Telecaribe.png",
        "Canal TRO": "logo-canal-tro.png",
        "Telepacífico": "telepacifico.png",
        "Trece+": "logo-Trece.png",
        "Canal Zoom": "CanalZoom2018-1.png",
        "Cartoonito": "Cartoonito_-_Logo_2021.svg_.png",
        "Cartoon Network": "cartnet.jpg",
        "Disney Channel": "logo-disney-channel-.jpg",
        "Disney Junior": "disney-junior-logo.jpg",
        "Discovery Kids": "logo-discovery-kids.png",
        "Canal Infantil": "Canal_Infantil.webp",
        "Nick": "NICKELODEON.png",
        "Tooncast": "logo-tooncast.png",
        "Baby TV": "logo-baby-tv.png",
        "FMH Kids": "fmh-kids-2.jpg",
        "Animotion": "logo_animotion2.png",
        "Memorias Toons": "logo-memorias-toons-png.png",
        "Nick Jr.": "Nick_Jr.logo_.png",
        "Discovery Channel": "discovery-channel-logo.png",
        "Animal Planet": "logo-animal-planet.png",
        "Discovery Home & Health": "hhd.png",
        "Investigation Discovery": "logo-discovery-id.png",
        "Discovery Turbo": "logo-discovery-turbo.jpg",
        "TLC HD": "logo-tlc.png",
        "Discovery Science": "logo-discovery-scence.jpg",
        "Discovery HGTV": "HGTV_logo-1.png",
        "Love Nature": "logo-love-nature.jpg",
        "National Geographic": "logo-natgeo.png",
        "History Channel": "logo-history.jpg",
        "History 2": "logo-history-chanel-2.png",
        "Atlas": "logo_atlas.png",
        "Azmundo": "logo-az-mundo.png",
        "Azteca Corazón": "logo-azcorazon.png",
        "Azteca Clic": "logo-az-clic.jpg",
        "Univision": "univision_logo.png",
        "Telemundo": "Telemundo_Logo.jpg",
        "E!": "logo-E.jpg",
        "IVC": "IVC_Network_Logo.png",
        "Hogar TV": "logo-hogar-tv.jpg",
        "CGTN Español": "CGTN.png",
        "CGTN Documentary": "CGTN_Documentary_logo.png",
        "Star Channel": "Star_Channel_2021.png",
        "UltraHit": "55588411-ff03-48c1-b011-067e1d7d2f88-image-1.jpg",
        "Food Network": "logo-food-netword.png",
        "TV Agro": "logo-tv-agro.png",
        "Canal de las Estrellas": "logo-canal-de-las-estrellas.png",
        "Tlnovelas": "Tlnovelas_2011.png",
        "ESPN": "ESPN-Logo.png",
        "ESPN 2": "logo-espn-2.png",
        "ESPN 3": "logo_ESPN_3-sin.png",
        "ESPN 4": "ESPN-4.png",
        "ESPN 5": "ESPN-5.png",
        "ESPN 6": "ESPN-6.png",
        "ESPN 7": "ESPN-7.png",
        "Win Sports": "Win_Sports_nuevo_logo.svg_.png",
        "TNT": "2048px-TNT_Logo_2016.svg_.png",
        "Cinecanal": "logo-CinecanalLA.png",
        "FX": "fx_logo_.jpg",
        "FMH Movie": "FMH_MOVIES-2.png",
        "Comedy Central": "COMEDY-CENTRAL.png",
        "Universal": "logo-studio-universal.jpg",
        "Universal Channel": "logo-universal-channel.jpg",
        "USA Network": "USA_Network_2020.svg_.png",
        "Warner Bros.": "logo-warner-channel.png",
        "Cine Hispano": "CINE-HISPANO-2.png",
        "Space": "Space-Logo.png",
        "Golden": "Golden_logo.png",
        "De Película": "logo_de-pelicula_m.png",
        "Azteca Cinema": "logo-azcinema.png",
        "TCM": "logo_tcm_m-120x80-1.png",
        "Cine Premium": "cine-premium.jpeg",
        "Hollywood Channel": "Canal-Hollywood-logo.jpg",
        "Cine Familiar": "CINE-FAMILIAR.jpeg",
        "Memorias Film": "logo-MEMORIAS-FILM-png-.png",
        "AXN": "axn_logo.jpg",
        "TNT Series": "tnt-series.png",
        "A&E": "logo-AYE.png",
        "Pánico": "PANICO-HD.png",
        "Far West": "logo_farwest.png",
        "Flashback": "logo_flashback.png",
        "Memorias Series": "logo-MEMORIAS-SERIES-png-.png",
        "Sony": "logo_sony_m.png",
        "Lifetime": "logo-life-time.png",
        "Cine Platino": "images.jpeg",
        "Cine Mexicano": "CINEMEXICANO.png",
        "Sony Movies": "sony-movies-logo.png",
        "FMH Family": "logo_family-1.png",
        "Rewind": "logo_rewind.png",
        "Cable Noticias": "cablenot.png",
        "CNN en Español": "logo-CNN_en_Espanol.png",
        "France 24": "logo-france-24.png",
        "HTV": "Htv_logo.svg_.png",
        "Rumba TV": "logo-rumba-tv.png",
        "Telenostalgia": "ligo-telenostagia.png",
        "La Kalle": "logo-la-kalle.png",
        "Video Rola": "Videorola.webp",
        "Mi Música Televisión": "WhatsApp_Image_2026-04-27_at_07.45.53-removebg-preview.png",
        "Mi Música Salsa": "MIMUSICA-SALSA.webp",
        "Mi Música Popular": "MIMUSICA-POPULAR.webp",
        "Mi Música Reggaetón": "MIMUSICA-REGGAETON-2.png",
        "Romántica": "ROMANTICA.webp",
        "Memorias": "LOGO-MEMORIAS.png",
        "Memorias Corazón": "logo-memorias-corazon.png",
        "Memorias Tropical": "logo-memorias-tropical.png",
        "Memorias Classic": "logo-MEMORIAS-CLASSIC.png",
        "Kizzi": "logo-kizzi.png",
        "Tele VID": "logo_televida.png",
        "Cristovisión": "LOGO-crsto-vicion.png",
        "Teleamiga": "logo-tele-amiga.png",
        "EWTN": "EWTN.png",
        "Enlace": "enlace.png",
        "3ABN": "3ABN_logo.svg_.png"
    };

    const nav = document.getElementById("channelCategoryNav");
    const catalog = document.getElementById("channelCatalog");
    if (!nav || !catalog) return;

    function slugify(value) {
        return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    }

    function initials(name) {
        const words = name.replace(/[^\p{L}\p{N}\s]/gu, " ").trim().split(/\s+/).filter(Boolean);
        if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
        return words.slice(0, 3).map((word) => word[0]).join("").toUpperCase();
    }

    categories.forEach((category, categoryIndex) => {
        const id = `canales-${slugify(category.name)}`;
        const link = document.createElement("a");
        link.href = `#${id}`;
        link.textContent = category.name;
        nav.append(link);

        const section = document.createElement("section");
        section.className = "channel-category";
        section.id = id;
        section.setAttribute("aria-labelledby", `${id}-title`);

        const heading = document.createElement("div");
        heading.className = "channel-category-heading";
        heading.innerHTML = `<h2 id="${id}-title">${category.name}</h2><p>${category.channels.length} canales</p>`;

        const grid = document.createElement("div");
        grid.className = "channel-grid";

        category.channels.forEach((name, index) => {
            const card = document.createElement("article");
            card.className = "channel-card";
            const accent = (categoryIndex * 37 + index * 23) % 360;
            card.style.setProperty("--channel-accent", `hsl(${accent} 70% 38%)`);
            card.style.setProperty("--channel-tint", `hsl(${accent} 70% 94%)`);

            const logoFrame = document.createElement("div");
            logoFrame.className = "channel-logo-frame";
            const logoFile = logos[name];
            if (logoFile) {
                const image = document.createElement("img");
                image.src = `${logoFolder}${encodeURIComponent(logoFile)}`;
                image.alt = `${name}, logo del canal`;
                if (name === "Atlas") image.classList.add("channel-logo-atlas");
                if (name.startsWith("ESPN")) image.classList.add("channel-logo-espn");
                if (name === "ESPN" || name === "ESPN 3" || /^ESPN [567]$/.test(name)) {
                    image.classList.add("channel-logo-espn-cropped");
                }
                image.loading = "lazy";
                image.addEventListener("error", () => {
                    image.remove();
                    const fallback = document.createElement("span");
                    fallback.className = "channel-logo-placeholder";
                    fallback.textContent = initials(name);
                    fallback.setAttribute("aria-hidden", "true");
                    logoFrame.append(fallback);
                }, { once: true });
                logoFrame.append(image);
            } else {
                const fallback = document.createElement("span");
                fallback.className = "channel-logo-placeholder";
                fallback.textContent = initials(name);
                fallback.setAttribute("aria-hidden", "true");
                logoFrame.append(fallback);
            }

            const title = document.createElement("h3");
            title.textContent = name;
            const type = document.createElement("span");
            type.className = "channel-type";
            type.textContent = category.name;
            card.append(logoFrame, title, type);
            grid.append(card);
        });

        section.append(heading, grid);
        catalog.append(section);
    });
})();
