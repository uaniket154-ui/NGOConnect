/* =========================================
   NGO CONNECT
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   NGO DATA
========================================= */

const ngos = [

    {
        id: 1,
        name: "Smile Foundation",
        category: "education",
        categoryName: "Education",
        location: "New Delhi, India",
        description:
            "Works with underserved communities through education, healthcare and livelihood programmes.",
        image:
            "https://images.unsplash.com/photo-1504159506876-f8338247a14a?auto=format&fit=crop&w=900&q=80",
        website:
            "https://www.smilefoundationindia.org/"
    },

    {
        id: 2,
        name: "CRY – Child Rights and You",
        category: "children",
        categoryName: "Children",
        location: "Mumbai, India",
        description:
            "Works to ensure children's rights, education, healthcare and protection.",
        image:
            "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
        website:
            "https://www.cry.org/"
    },

    {
        id: 3,
        name: "Goonj",
        category: "community",
        categoryName: "Community",
        location: "New Delhi, India",
        description:
            "Works with rural communities through development, disaster response and dignity-based solutions.",
        image:
            "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=900&q=80",
        website:
            "https://goonj.org/"
    },

    {
        id: 4,
        name: "Akshaya Patra Foundation",
        category: "food",
        categoryName: "Food",
        location: "Bengaluru, India",
        description:
            "Works to address classroom hunger by providing nutritious meals to children.",
        image:
            "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80",
        website:
            "https://www.akshayapatra.org/"
    },

    {
        id: 5,
        name: "HelpAge India",
        category: "health",
        categoryName: "Health",
        location: "New Delhi, India",
        description:
            "Supports elderly people through healthcare, livelihood and social care programmes.",
        image:
            "https://images.unsplash.com/photo-1559234938-b60fff04894d?auto=format&fit=crop&w=900&q=80",
        website:
            "https://www.helpageindia.org/"
    },

    {
        id: 6,
        name: "Pratham Education Foundation",
        category: "education",
        categoryName: "Education",
        location: "Mumbai, India",
        description:
            "Works to improve learning outcomes and educational opportunities for children and youth.",
        image:
            "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
        website:
            "https://www.pratham.org/"
    }

];


/* =========================================
   VARIABLES
========================================= */

let currentFilter = "all";


/* =========================================
   DOM READY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    renderNGOs();

    setupNavbarScroll();

    setupRevealAnimations();

});


/* =========================================
   RENDER NGO CARDS
========================================= */

function renderNGOs() {

    const grid = document.getElementById("ngoGrid");
    const noResults = document.getElementById("noResults");
    const searchInput = document.getElementById("searchInput");

    if (!grid) return;

    const searchTerm = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const filteredNGOs = ngos.filter(function (ngo) {

        const matchesFilter =
            currentFilter === "all" ||
            ngo.category === currentFilter;

        const searchableText = (
            ngo.name +
            " " +
            ngo.categoryName +
            " " +
            ngo.location +
            " " +
            ngo.description
        ).toLowerCase();

        const matchesSearch =
            searchableText.includes(searchTerm);

        return matchesFilter && matchesSearch;

    });


    grid.innerHTML = "";


    filteredNGOs.forEach(function (ngo) {

        const card = document.createElement("article");

        card.className = "ngo-card";

        card.innerHTML = `

            <div class="ngo-image">

                <img
                    src="${ngo.image}"
                    alt="${ngo.name}"
                    loading="lazy"
                >

                <span class="ngo-category">
                    ${ngo.categoryName}
                </span>

            </div>


            <div class="ngo-content">

                <h3>
                    ${ngo.name}
                </h3>

                <p>
                    ${ngo.description}
                </p>


                <div class="ngo-meta">

                    <div class="ngo-location">

                        <i class="fa-solid fa-location-dot"></i>

                        <span>
                            ${ngo.location}
                        </span>

                    </div>


                    <button
                        class="view-ngo"
                        onclick="openProfile(${ngo.id})"
                    >

                        View profile

                        <i class="fa-solid fa-arrow-right"></i>

                    </button>

                </div>

            </div>

        `;

        grid.appendChild(card);

    });


    if (noResults) {

        noResults.classList.toggle(
            "show",
            filteredNGOs.length === 0
        );

    }

}


/* =========================================
   SEARCH
========================================= */

function filterNGOs() {

    renderNGOs();

}


/* =========================================
   FILTER
========================================= */

function setFilter(filter, button) {

    currentFilter = filter;


    document
        .querySelectorAll(".filter-button")
        .forEach(function (btn) {

            btn.classList.remove("active");

        });


    if (button) {
        button.classList.add("active");
    }


    renderNGOs();


    document
        .getElementById("ngoGrid")
        ?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

}


/* =========================================
   FILTER FROM CAUSE
========================================= */

function filterByCause(cause) {

    currentFilter = cause;


    document
        .querySelectorAll(".filter-button")
        .forEach(function (button) {

            button.classList.remove("active");

            if (
                button.textContent
                    .trim()
                    .toLowerCase() === cause
            ) {
                button.classList.add("active");
            }

        });


    const searchInput =
        document.getElementById("searchInput");

    if (searchInput) {
        searchInput.value = "";
    }


    renderNGOs();


    document
        .getElementById("ngos")
        ?.scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================================
   PROFILE MODAL
========================================= */

function openProfile(id) {

    const ngo = ngos.find(function (item) {
        return item.id === id;
    });


    if (!ngo) return;


    const modal =
        document.getElementById("profileModal");

    const content =
        document.getElementById("profileContent");


    content.innerHTML = `

        <div class="profile-header">

            <div class="profile-icon">
                <i class="fa-solid fa-hands-holding-heart"></i>
            </div>

            <div>

                <div class="profile-category">
                    ${ngo.categoryName}
                </div>

                <h2>
                    ${ngo.name}
                </h2>

            </div>

        </div>


        <p class="profile-description">
            ${ngo.description}
        </p>


        <div class="profile-info">

            <div class="profile-info-item">

                <strong>
                    <i class="fa-solid fa-location-dot"></i>
                    Location
                </strong>

                <span>
                    ${ngo.location}
                </span>

            </div>


            <div class="profile-info-item">

                <strong>
                    <i class="fa-solid fa-heart"></i>
                    Cause
                </strong>

                <span>
                    ${ngo.categoryName}
                </span>

            </div>

        </div>


        <div class="profile-actions">

            <a
                href="${ngo.website}"
                target="_blank"
                rel="noopener noreferrer"
                class="donation-button"
            >

                Visit official website

                <i class="fa-solid fa-arrow-up-right-from-square"></i>

            </a>


            <button
                class="close-profile-button"
                onclick="closeProfile()"
            >

                Close

            </button>

        </div>

    `;


    modal.classList.add("active");

    document.body.classList.add("modal-open");

}


/* =========================================
   CLOSE PROFILE
========================================= */

function closeProfile() {

    const modal =
        document.getElementById("profileModal");

    if (!modal) return;


    modal.classList.remove("active");

    document.body.classList.remove("modal-open");

}


/* =========================================
   CLOSE MODAL WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener("click", function (event) {

    const modal =
        document.getElementById("profileModal");

    if (
        event.target === modal
    ) {
        closeProfile();
    }

});


/* =========================================
   ESC KEY
========================================= */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeProfile();

        closeMobileMenu();

    }

});


/* =========================================
   MOBILE MENU
========================================= */

function toggleMobileMenu() {

    const mobileNav =
        document.getElementById("mobileNav");

    if (!mobileNav) return;

    mobileNav.classList.toggle("active");

}


function closeMobileMenu() {

    const mobileNav =
        document.getElementById("mobileNav");

    if (!mobileNav) return;

    mobileNav.classList.remove("active");

}


/* =========================================
   SCROLL TO NGOs
========================================= */

function scrollToNGOs() {

    const section =
        document.getElementById("ngos");

    if (!section) return;

    section.scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================================
   SCROLL TO CAUSES
========================================= */

function scrollToCauses() {

    const section =
        document.getElementById("causes");

    if (!section) return;

    section.scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================================
   HOME
========================================= */

function goHome() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   NAVBAR SCROLL
========================================= */

function setupNavbarScroll() {

    const navbar =
        document.querySelector(".navbar");

    if (!navbar) return;


    function checkScroll() {

        if (window.scrollY > 30) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    }


    window.addEventListener(
        "scroll",
        checkScroll
    );


    checkScroll();

}


/* =========================================
   REVEAL ANIMATIONS
========================================= */

function setupRevealAnimations() {

    const elements =
        document.querySelectorAll(
            ".section-heading, .ngo-card, .cause-card, .step-card, .about-content"
        );


    elements.forEach(function (element) {

        element.classList.add("reveal");

    });


    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    elements.forEach(function (element) {

        observer.observe(element);

    });

}