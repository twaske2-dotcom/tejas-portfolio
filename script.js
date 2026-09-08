/* =========================================================
   TEJAS PORTFOLIO JAVASCRIPT
========================================================= */


/* =========================================================
   NAVBAR ACTIVE LINK
========================================================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 180;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements = document.querySelectorAll(
    ".section-heading, .info-card, .skill-card, .timeline-item, .project-card, .cert-card, .approach-item, .conference-card, .contact-content"
);

revealElements.forEach(element => {

    element.classList.add("reveal");

});


const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   SMOOTH NAVIGATION
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================================
   PROFILE PHOTO ERROR HANDLING
========================================================= */

const profileImages = document.querySelectorAll(
    ".photo-frame img, .about-photo img"
);

profileImages.forEach(image => {

    image.addEventListener("error", () => {

        console.log(
            "profile.jpg not found. Make sure profile.jpg is in the same folder as index.html."
        );

    });

});


/* =========================================================
   RESUME BUTTON
========================================================= */

const resumeButton = document.querySelector(".resume-btn");

if (resumeButton) {

    resumeButton.addEventListener("click", (event) => {

        const resumePath = resumeButton.getAttribute("href");

        if (!resumePath || resumePath === "#") {

            event.preventDefault();

            alert(
                "Please place your resume.pdf file in the same folder as index.html."
            );

        }

    });

}


/* =========================================================
   CERTIFICATE LINKS
========================================================= */

const certificateCards = document.querySelectorAll(".cert-card");

certificateCards.forEach(card => {

    card.addEventListener("click", () => {

        const certificatePath = card.getAttribute("href");

        if (certificatePath) {

            console.log(
                "Opening certificate:",
                certificatePath
            );

        }

    });

});


/* =========================================================
   PAGE LOAD
========================================================= */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});