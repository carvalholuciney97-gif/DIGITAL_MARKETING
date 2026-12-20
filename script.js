
// =====================================
// DIGITAL MARKETING - JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", () => {
// CATÁLOGO DE FERRAMENTAS DE IA

const searchInput = document.getElementById("aiSearch");
const filterButtons = document.querySelectorAll(".filter");
const aiCards = document.querySelectorAll(".ai-card");

let selectedCategory = "all";

function filterTools() {

    const search = searchInput.value.toLowerCase();

    aiCards.forEach(card => {

        const text = card.textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = text.includes(search);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        card.hidden = !(matchesSearch && matchesCategory);

    });

    const visibleCards = [...aiCards].filter(card => !card.hidden);

    document.getElementById("noResults").hidden =
        visibleCards.length > 0;
}

searchInput.addEventListener("input", filterTools);

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedCategory = button.dataset.filter;

        filterTools();

    });

});


    // 1. Animações ao aparecer no ecrã

    const elements = document.querySelectorAll(
        ".hero-text, .hero-visual, .service-card, .about, .contact"
    );

    elements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    elements.forEach(element => {
        observer.observe(element);
    });


    // 2. Destacar a secção ativa no menu

    const sections = document.querySelectorAll("main section");
    const links = document.querySelectorAll(".menu a");

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                links.forEach(link => {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(
                    `.menu a[href="#${entry.target.id}"]`
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }

            }

        });

    }, {
        threshold: 0.4
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    // 3. Botão voltar ao topo

    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";
    topButton.className = "back-to-top";
    topButton.setAttribute("aria-label", "Voltar ao topo");

    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // 4. Mensagem de boas-vindas na consola

    console.log(
        "DIGITAL MARKETING - Site carregado com sucesso!"
    );

});

// FILTROS DO PORTEFÓLIO

const portfolioFilters = document.querySelectorAll(".portfolio-filter");
const portfolioCards = document.querySelectorAll(".portfolio-card");

portfolioFilters.forEach(button => {

    button.addEventListener("click", () => {

        portfolioFilters.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        portfolioCards.forEach(card => {

            card.hidden =
                category !== "todos" &&
                card.dataset.category !== category;

        });

    });

});

/* =================================
   LOJA DIGITAL - PESQUISA E FILTROS
================================= */

const productSearch = document.getElementById("productSearch");

const shopFilters = document.querySelectorAll(".shop-filter");

const productCards = document.querySelectorAll(".product-card");

const productCount = document.getElementById("productCount");

const shopNoResults = document.getElementById("shopNoResults");

let activeShopCategory = "todos";

function filterProducts() {

    const search = productSearch.value.toLowerCase();

    let visible = 0;

    productCards.forEach(card => {

        const text = card.textContent.toLowerCase();

        const category = card.dataset.category;

        const matchesText = text.includes(search);

        const matchesCategory =
            activeShopCategory === "todos" ||
            category === activeShopCategory;

        const show = matchesText && matchesCategory;

        card.hidden = !show;

        if (show) {
            visible++;
        }

    });

    productCount.textContent = visible + " produtos";

    shopNoResults.hidden = visible !== 0;

}

if (productSearch) {

    productSearch.addEventListener("input", filterProducts);

    shopFilters.forEach(button => {

        button.addEventListener("click", () => {

            shopFilters.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            activeShopCategory = button.dataset.filter;

            filterProducts();

        });

    });

    filterProducts();

}
