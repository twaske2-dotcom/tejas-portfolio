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

        const sectionTop = section.offsetTop - 150;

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
    ".section-heading, .info-card, .skill-card, .timeline-item, .project-card, .cert-card, .approach-item, .research-box div"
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
                behavior: "smooth"
            });

        }

    });

});


/* =========================================================
   PHOTO ERROR HANDLING
========================================================= */

const profileImage = document.querySelector(".photo-frame img");

if (profileImage) {

    profileImage.addEventListener("error", () => {

        console.log(
            "profile.jpg not found. Make sure profile.jpg is in the same folder as index.html."
        );

    });

}


/* =========================================================
   RESUME BUTTON
========================================================= */

const resumeButton = document.querySelector(".resume-btn");

if (resumeButton) {

    resumeButton.addEventListener("click", (event) => {

        event.preventDefault();

        alert(
            "Resume download link will be added here."
        );

    });

}