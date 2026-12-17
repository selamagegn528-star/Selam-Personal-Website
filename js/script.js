document.documentElement.classList.add("js");

// Sidebar menu: click the button to open or close the menu
const sidebarToggle = document.getElementById("sidebarToggle");
const sidebar = document.getElementById("sidebar");

if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () => {
        const isOpen = sidebar.classList.toggle("open");
        document.body.classList.toggle("sidebar-open", isOpen);
        sidebarToggle.textContent = isOpen ? "×" : "☰";
        sidebarToggle.setAttribute("aria-expanded", String(isOpen));
        sidebarToggle.setAttribute("aria-label", isOpen ? "Close pages menu" : "Open pages menu");
    });
}

// Mark the current page in the sidebar
const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".sidebar .nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

// Reveal boxes as they enter the screen
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach((element) => observer.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("show"));
}

// Current year in the footer
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// Contact form: open the email app with the message filled in
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const value = (id) => document.getElementById(id).value.trim();
        const body = "Name: " + value("name") + "\nEmail: " + value("email") + "\n\n" + value("message");

        window.location.href = "mailto:selamagegn528@gmail.com?subject=" +
            encodeURIComponent(value("subject")) + "&body=" + encodeURIComponent(body);

        document.getElementById("formStatus").textContent =
            "Your email app is opening. Press send there to finish.";
    });
}