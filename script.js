/* ========================================
   ANA SOFIA DO LAGO — LANDING PAGE
   JavaScript: Filters, Animations, Interactivity
   ======================================== */

// ---- Property Data ----
const properties = [
    {
        id: 1, title: "Penthouse Polanco", location: "Ciudad de México", state: "CDMX", type: "venta", price: 12500000, bedrooms: 3, bathrooms: 3, area: 280, image: "images/property-1.png",
        description: "Exclusivo penthouse con vistas panorámicas de la ciudad. Acabados de lujo en mármol y maderas nobles. Amplia terraza privada, diseño abierto y amenidades de primer nivel en la zona más prestigiosa de Polanco.",
        gallery: ["images/property-1.png", "images/property-2.png", "images/property-3.png", "images/property-4.png"]
    },
    {
        id: 2, title: "Residencia Bosque Real", location: "Estado de México", state: "Estado de México", type: "venta", price: 8900000, bedrooms: 4, bathrooms: 3, area: 350, image: "images/property-2.png",
        description: "Majestuosa residencia rodeada de naturaleza. Arquitectura contemporánea que maximiza la luz natural. Grandes jardines, espacios de doble altura y seguridad 24/7 en un entorno familiar y tranquilo.",
        gallery: ["images/property-2.png", "images/property-5.png", "images/property-6.png", "images/property-7.png"]
    },
    {
        id: 3, title: "Departamento Frente al Mar", location: "Cancún, Quintana Roo", state: "Quintana Roo", type: "preventa", price: 6200000, bedrooms: 2, bathrooms: 2, area: 140, image: "images/property-3.png",
        description: "Moderno departamento en preventa con acceso directo a la playa de arena blanca. Amenidades estilo resort, alberca infinity y terrazas que invitan a disfrutar de los impresionantes amaneceres del Caribe Mexicano.",
        gallery: ["images/property-3.png", "images/property-8.png", "images/property-9.png", "images/property-10.png"]
    },
    {
        id: 4, title: "Casa Cumbres", location: "Monterrey, Nuevo León", state: "Nuevo León", type: "venta", price: 5800000, bedrooms: 3, bathrooms: 2, area: 220, image: "images/property-4.png",
        description: "Hermosa casa de diseño moderno en una de las zonas con mayor plusvalía de Monterrey. Cuenta con patio interior, roof garden con asador y acabados térmicos de alta eficiencia para máximo confort.",
        gallery: ["images/property-4.png", "images/property-1.png", "images/property-5.png", "images/property-2.png"]
    },
    {
        id: 5, title: "Penthouse Américas", location: "Guadalajara, Jalisco", state: "Jalisco", type: "venta", price: 9400000, bedrooms: 3, bathrooms: 3, area: 310, image: "images/property-5.png",
        description: "Lujoso penthouse en el corazón financiero de Guadalajara. Diseño vanguardista, ventanales de piso a techo, cocina italiana equipada y domótica integrada para un estilo de vida inteligente y sofisticado.",
        gallery: ["images/property-5.png", "images/property-3.png", "images/property-6.png", "images/property-8.png"]
    },
    {
        id: 6, title: "Hacienda Colonial Restaurada", location: "Mérida, Yucatán", state: "Yucatán", type: "venta", price: 7500000, bedrooms: 5, bathrooms: 4, area: 480, image: "images/property-6.png",
        description: "Auténtica hacienda restaurada que fusiona historia y modernidad. Muros de mampostería, pisos de pasta originales, exuberantes jardines tropicales y una imponente piscina central. Un verdadero santuario privado.",
        gallery: ["images/property-6.png", "images/property-7.png", "images/property-9.png", "images/property-10.png"]
    },
    {
        id: 7, title: "Villa Riviera Maya", location: "Playa del Carmen, Quintana Roo", state: "Quintana Roo", type: "preventa", price: 11200000, bedrooms: 4, bathrooms: 3, area: 320, image: "images/property-7.png",
        description: "Exclusiva villa en desarrollo boutique. Diseño orgánico insertado en la selva maya, uso de materiales locales, cenote privado en áreas comunes y a pocos minutos de las vibrantes playas del Caribe.",
        gallery: ["images/property-7.png", "images/property-2.png", "images/property-4.png", "images/property-1.png"]
    },
    {
        id: 8, title: "Loft Roma Norte", location: "Ciudad de México", state: "CDMX", type: "venta", price: 4200000, bedrooms: 1, bathrooms: 1, area: 95, image: "images/property-8.png",
        description: "Espectacular loft industrial en el corazón de la colonia Roma. Techos altos, vigas aparentes, ladrillo expuesto y ventanales enormes. Ideal para personas que buscan un estilo de vida urbano y bohemio.",
        gallery: ["images/property-8.png", "images/property-5.png", "images/property-10.png", "images/property-3.png"]
    },
    {
        id: 9, title: "Desarrollo Residencial Satélite", location: "Naucalpan, Estado de México", state: "Estado de México", type: "preventa", price: 3800000, bedrooms: 2, bathrooms: 2, area: 110, image: "images/property-9.png",
        description: "Preventa de amplios departamentos con distribución inteligente. Excelentes áreas verdes, casa club con gimnasio, alberca techada y estricta seguridad. Una inversión segura para el futuro de tu familia.",
        gallery: ["images/property-9.png", "images/property-6.png", "images/property-2.png", "images/property-4.png"]
    },
    {
        id: 10, title: "Torre Marina Vallarta", location: "Puerto Vallarta, Jalisco", state: "Jalisco", type: "preventa", price: 7800000, bedrooms: 3, bathrooms: 2, area: 175, image: "images/property-10.png",
        description: "Elegante condominio frente a la marina. Vistas inigualables a los yates y al atardecer en la Bahía de Banderas. Acabados importados, club de playa privado y un ambiente náutico inigualable.",
        gallery: ["images/property-10.png", "images/property-3.png", "images/property-7.png", "images/property-1.png"]
    },
    {
        id: 11, title: "Casa del Valle", location: "San Pedro Garza García, Nuevo León", state: "Nuevo León", type: "preventa", price: 14500000, bedrooms: 5, bathrooms: 4, area: 520, image: "images/property-4.png",
        description: "Propiedad de súper lujo en preventa. Espacios monumentales, salón de juegos, sala de cine privada, cava climatizada y alberca infinita con vistas a la Sierra Madre. Diseño arquitectónico de firma exclusiva.",
        gallery: ["images/property-4.png", "images/property-8.png", "images/property-5.png", "images/property-2.png"]
    },
    {
        id: 12, title: "Departamento Santa Fe", location: "Ciudad de México", state: "CDMX", type: "preventa", price: 5600000, bedrooms: 2, bathrooms: 2, area: 130, image: "images/property-1.png",
        description: "Concepto innovador en Santa Fe, enfocado en el bienestar y la sustentabilidad. Apartamento con gran iluminación, amenidades tipo hotel, coworking space, spa y acceso rápido a corporativos.",
        gallery: ["images/property-1.png", "images/property-9.png", "images/property-6.png", "images/property-10.png"]
    }
];

// ---- DOM Elements ----
const propertyGrid = document.getElementById("propertyGrid");
const filterType = document.getElementById("filterType");
const filterState = document.getElementById("filterState");
const propertyCount = document.getElementById("propertyCount");
const emptyState = document.getElementById("emptyState");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const navbar = document.getElementById("navbar");
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

// Modal Elements
const propertyModal = document.getElementById("propertyModal");
const closeModalBtn = document.getElementById("closeModal");
const modalOverlay = document.getElementById("modalOverlay");
const modalMainImage = document.getElementById("modalMainImage");
const modalBadge = document.getElementById("modalBadge");
const modalThumbnails = document.getElementById("modalThumbnails");
const modalLocationText = document.getElementById("modalLocationText");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalFeatures = document.getElementById("modalFeatures");
const modalDescription = document.getElementById("modalDescription");
const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

// ---- State ----
let activeType = "todos";
let activeState = "todos";

// ---- Initialize ----
document.addEventListener("DOMContentLoaded", () => {
    populateStateFilter();
    renderProperties();
    initScrollAnimations();
    initNavbar();
    initContactForm();
    initCountUp();
});

// ---- Populate State Dropdown ----
function populateStateFilter() {
    const states = [...new Set(properties.map((p) => p.state))].sort();
    states.forEach((state) => {
        const opt = document.createElement("option");
        opt.value = state;
        opt.textContent = state;
        filterState.appendChild(opt);
    });
}

// ---- Render Properties ----
function renderProperties() {
    const filtered = properties.filter((p) => {
        const matchType = activeType === "todos" || p.type === activeType;
        const matchState = activeState === "todos" || p.state === activeState;
        return matchType && matchState;
    });

    propertyCount.textContent = filtered.length;

    if (filtered.length === 0) {
        propertyGrid.innerHTML = "";
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
        propertyGrid.innerHTML = filtered
            .map(
                (p, i) => `
            <article class="property-card" data-id="${p.id}" style="animation-delay: ${i * .08}s; cursor: pointer;">
                <div class="property-card-image">
                    <img src="${p.image}" alt="${p.title}" loading="lazy">
                    <span class="property-badge ${p.type}">${p.type === "preventa" ? "Preventa" : "Venta"}</span>
                </div>
                <div class="property-card-body">
                    <div class="property-location">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        ${p.location}
                    </div>
                    <h3 class="property-title">${p.title}</h3>
                    <p class="property-price">$${formatPrice(p.price)} <span>MXN</span></p>
                    <div class="property-features">
                        <div class="feature">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7v11a2 2 0 002 2h14a2 2 0 002-2V7"/><path d="M21 10H3"/><path d="M7 20V7"/><path d="M17 20V7"/><rect x="1" y="3" width="22" height="4" rx="1"/></svg>
                            ${p.bedrooms} Rec.
                        </div>
                        <div class="feature">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16a1 1 0 011 1v3a4 4 0 01-4 4H7a4 4 0 01-4-4v-3a1 1 0 011-1z"/><path d="M6 12V5a2 2 0 012-2h3v2.25"/><circle cx="12" cy="7" r="2"/></svg>
                            ${p.bathrooms} Baños
                        </div>
                        <div class="feature">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
                            ${p.area} m²
                        </div>
                    </div>
                </div>
            </article>
        `
            )
            .join("");
    }
}

function formatPrice(num) {
    return num.toLocaleString("es-MX");
}

// ---- Filter Event Listeners ----
filterType.addEventListener("click", (e) => {
    if (e.target.classList.contains("pill")) {
        filterType.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
        e.target.classList.add("active");
        activeType = e.target.dataset.filter;
        renderProperties();
    }
});

filterState.addEventListener("change", () => {
    activeState = filterState.value;
    renderProperties();
});

// ---- Navbar ----
function initNavbar() {
    // Scroll behavior
    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 80);
    });

    // Mobile toggle
    navToggle.addEventListener("click", () => {
        navToggle.classList.toggle("open");
        navLinks.classList.toggle("open");
    });

    // Close on link click
    navLinks.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            navToggle.classList.remove("open");
            navLinks.classList.remove("open");
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll("section[id]");
    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY + 120;
        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
                    link.classList.add("active");
                }
            }
        });
    });
}

// ---- Scroll Reveal Animations ----
function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// ---- Counter Animation ----
function initCountUp() {
    const counters = document.querySelectorAll(".stat-number[data-target]");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.target);
                    animateCounter(el, target);
                    observer.unobserve(el);
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach((c) => observer.observe(c));
}

function animateCounter(el, target) {
    const duration = 1800;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ---- Contact Form ----
function initContactForm() {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Simple validation
        const name = document.getElementById("formName").value.trim();
        const email = document.getElementById("formEmail").value.trim();
        const message = document.getElementById("formMessage").value.trim();

        if (!name || !email || !message) return;

        // Show success
        contactForm.classList.add("hidden");
        formSuccess.classList.remove("hidden");

        // Reset after 5s
        setTimeout(() => {
            contactForm.reset();
            contactForm.classList.remove("hidden");
            formSuccess.classList.add("hidden");
        }, 5000);
    });
}

// ==== PROJECT TABS ==== //
const projectTabs = document.querySelectorAll(".project-tab");
const projectSections = document.querySelectorAll(".project-section");

projectTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        // Remove active from all
        projectTabs.forEach(t => t.classList.remove("active"));
        projectSections.forEach(s => s.classList.remove("active"));

        // Activate clicked
        tab.classList.add("active");
        const projectId = tab.dataset.project;
        const section = document.getElementById(`project-${projectId}`);
        if (section) {
            section.classList.add("active");
            // Re-trigger reveal animations
            section.querySelectorAll(".reveal").forEach(el => {
                el.classList.remove("visible");
                setTimeout(() => el.classList.add("visible"), 50);
            });
        }
    });
});

// ==== MODAL & GALLERY LOGIC ==== //
propertyGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".property-card");
    if (!card) return;

    const id = parseInt(card.dataset.id);
    const property = properties.find(p => p.id === id);
    if (property) {
        openModal(property);
    }
});

function openModal(property) {
    // Populate Data
    modalMainImage.src = property.image;
    modalMainImage.alt = property.title;

    modalBadge.textContent = property.type === "preventa" ? "Preventa" : "Venta";
    modalBadge.className = `property-badge ${property.type}`;

    modalLocationText.textContent = property.location;
    modalTitle.textContent = property.title;
    modalPrice.innerHTML = `$${formatPrice(property.price)} <span>MXN</span>`;

    // Features
    modalFeatures.innerHTML = `
        <div class="feature">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7v11a2 2 0 002 2h14a2 2 0 002-2V7"/><path d="M21 10H3"/><path d="M7 20V7"/><path d="M17 20V7"/><rect x="1" y="3" width="22" height="4" rx="1"/></svg>
            ${property.bedrooms} Rec.
        </div>
        <div class="feature">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16a1 1 0 011 1v3a4 4 0 01-4 4H7a4 4 0 01-4-4v-3a1 1 0 011-1z"/><path d="M6 12V5a2 2 0 012-2h3v2.25"/><circle cx="12" cy="7" r="2"/></svg>
            ${property.bathrooms} Baños
        </div>
        <div class="feature">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
            ${property.area} m²
        </div>
    `;

    // Description
    modalDescription.innerHTML = `<h3 style="margin-bottom: 10px; color: var(--gold-dark); font-weight: 400;">Acerca de la propiedad</h3><p>${property.description}</p>`;

    // WhatsApp URL
    const message = encodeURIComponent(`Hola Ana Sofia, me interesa recibir más información sobre la propiedad "${property.title}" en ${property.location}.`);
    modalWhatsappBtn.href = `https://wa.me/5215512345678?text=${message}`;

    // Gallery Thumbnails
    modalThumbnails.innerHTML = property.gallery.map((imgSrc, index) => `
        <div class="thumbnail ${index === 0 ? 'active' : ''}" data-src="${imgSrc}">
            <img src="${imgSrc}" alt="Galería ${index + 1}">
        </div>
    `).join("");

    // Show Modal
    propertyModal.classList.add("visible");
    document.body.style.overflow = "hidden"; // Prevent background scroll
}

// Close Modal logic
function closeModal() {
    propertyModal.classList.remove("visible");
    document.body.style.overflow = "";
}

closeModalBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && propertyModal.classList.contains("visible")) {
        closeModal();
    }
});

// Gallery Click Logic
modalThumbnails.addEventListener("click", (e) => {
    const thumb = e.target.closest(".thumbnail");
    if (!thumb) return;

    const newSrc = thumb.dataset.src;
    if (modalMainImage.src.endsWith(newSrc)) return;

    modalMainImage.style.opacity = "0"; // fade out
    setTimeout(() => {
        modalMainImage.src = newSrc;
        modalMainImage.style.opacity = "1"; // fade in
    }, 200);

    modalThumbnails.querySelectorAll(".thumbnail").forEach(t => t.classList.remove("active"));
    thumb.classList.add("active");
});
