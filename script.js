
// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".glass-card, .project-card, .skill-group, .timeline-card, .cert-card, .stat-card"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {

    element.style.opacity = "0";
    element.style.transform = "translateY(50px)";
    element.style.transition = "all 0.8s ease";

    observer.observe(element);

});

// HEADER EFFECT

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 80) {

        header.style.background =
            "rgba(7,11,23,0.95)";

        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.25)";

    } else {

        header.style.background =
            "rgba(7,11,23,0.75)";

        header.style.boxShadow =
            "none";

    }

});

// ACTIVE NAVIGATION

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});

// PARALLAX EFFECT FOR BLOBS

window.addEventListener("mousemove", (e) => {

    const blob1 =
        document.querySelector(".blob1");

    const blob2 =
        document.querySelector(".blob2");

    const x =
        e.clientX / window.innerWidth;

    const y =
        e.clientY / window.innerHeight;

    blob1.style.transform =
        `translate(${x * 30}px, ${y * 30}px)`;

    blob2.style.transform =
        `translate(-${x * 30}px, -${y * 30}px)`;

});

// BUTTON HOVER SCALE

const buttons = document.querySelectorAll(
    ".btn-primary, .btn-secondary"
);

buttons.forEach((button) => {

    button.addEventListener("mouseenter", () => {

        button.style.transform =
            "scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform =
            "scale(1)";

    });

});

console.log(
    "Anjali Portfolio V2 Loaded Successfully 🚀"
);

