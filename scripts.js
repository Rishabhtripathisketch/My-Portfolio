
document.addEventListener("DOMContentLoaded", () => {

    // 1. Mobile Navigation
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "×" : "☰";
    });

    // Close menu after clicking navigation links
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });

    // 2. Active Navigation Highlight
    if ("IntersectionObserver" in window) {
        const sections = document.querySelectorAll("main section[id]");

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    document.querySelectorAll(".nav-link").forEach(link => {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === "#" + entry.target.id
                        );
                    });
                }
            });
        }, { rootMargin: "-35% 0px -55% 0px" });

        sections.forEach(section => observer.observe(section));
    }

    // 3. Contact Form Validation
    const contactForm = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");

    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        feedback.className = "form-feedback";

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 2) {
            feedback.textContent = "Please enter your name correctly.";
            feedback.classList.add("error");
            document.getElementById("name").focus();
            return;
        }

        if (!emailPattern.test(email)) {
            feedback.textContent = "Please enter a valid email address.";
            feedback.classList.add("error");
            document.getElementById("email").focus();
            return;
        }

        if (message.length < 10) {
            feedback.textContent =
                "Message must contain at least 10 characters.";

            feedback.classList.add("error");
            document.getElementById("message").focus();
            return;
        }

        feedback.textContent =
            "Form validated successfully! Thank you for contacting me.";

        feedback.classList.add("success");

        contactForm.reset();
    });

    // 4. Automatically Update Footer Year
    document.getElementById("year").textContent =
        new Date().getFullYear();

    // 5. Back to Top Button
    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});
