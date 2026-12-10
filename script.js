// Alpine Ascents - Interactive Functionality
document.addEventListener("DOMContentLoaded", function () {
    // 1. Highlight Active Navigation Link on Click / Page Load
    const currentPage = window.location.pathname.split("/").pop() || "home.html";
    document.querySelectorAll(".nav-links a").forEach(function (link) {
        const href = link.getAttribute("href");
        if (href && href.split("#")[0] === currentPage) {
            link.classList.add("active-link");
        }
        link.addEventListener("click", function () {
            document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active-link"));
            link.classList.add("active-link");
        });
    });

    // 2. Visitor Counter beside Logo
    let count = parseInt(localStorage.getItem("alpineVisitorCount") || "1242", 10);
    if (!sessionStorage.getItem("alpineSessionCounted")) {
        count += 1;
        localStorage.setItem("alpineVisitorCount", count.toString());
        sessionStorage.setItem("alpineSessionCounted", "true");
    }
    const navBrand = document.querySelector(".nav-brand");
    if (navBrand && !document.getElementById("visitorBadge")) {
        const badge = document.createElement("span");
        badge.id = "visitorBadge";
        badge.className = "visitor-badge";
        badge.textContent = "Visitors: " + count.toLocaleString();
        navBrand.appendChild(badge);
    }

    // 3. Continuous Bottom Scrolling Ticker with Date, Time & HTML5 Geolocation
    let userLocationText = "Location: Karachi, Pakistan (Default)";
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
            function (pos) {
                const lat = pos.coords.latitude.toFixed(4);
                const lon = pos.coords.longitude.toFixed(4);
                userLocationText = "Location: Lat " + lat + "°, Lon " + lon + "°";
                updateTickerText();
            },
            function () {
                userLocationText = "Location: Karachi, Pakistan";
                updateTickerText();
            },
            { timeout: 5000 }
        );
    }

    const tickerBar = document.createElement("div");
    tickerBar.className = "bottom-ticker";
    const tickerTrack = document.createElement("div");
    tickerTrack.className = "bottom-ticker-track";
    tickerBar.appendChild(tickerTrack);
    document.body.appendChild(tickerBar);

    function updateTickerText() {
        const now = new Date();
        const dateStr = now.toLocaleDateString(undefined, {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
        });
        const timeStr = now.toLocaleTimeString();
        tickerTrack.textContent =
            "🏔️ Welcome to Alpine Ascents  |  📅 Date: " + dateStr +
            "  |  🕒 Time: " + timeStr +
            "  |  📍 " + userLocationText +
            "  |  Always check weather & permits before high-altitude climbs.";
    }
    updateTickerText();
    setInterval(updateTickerText, 1000);

    // 4. Contact Form Validation & Thank You Message Below Form
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const nameInput = document.getElementById("contactName");
            const emailInput = document.getElementById("contactEmail");
            const messageInput = document.getElementById("contactMessage");

            const nameVal = nameInput ? nameInput.value.trim() : "";
            const emailVal = emailInput ? emailInput.value.trim() : "";
            const msgVal = messageInput ? messageInput.value.trim() : "";

            let thankYouBox = document.getElementById("formThankYouMsg");
            if (!thankYouBox) {
                thankYouBox = document.createElement("div");
                thankYouBox.id = "formThankYouMsg";
                contactForm.insertAdjacentElement("afterend", thankYouBox);
            }

            if (!nameVal || !emailVal || !msgVal) {
                thankYouBox.className = "form-thankyou-msg error";
                thankYouBox.textContent = "Please fill in your name, email, and message before submitting.";
                return;
            }

            thankYouBox.className = "form-thankyou-msg success";
            thankYouBox.innerHTML =
                "Thank you, <strong>" + escapeHtml(nameVal) +
                "</strong>! Your message has been submitted. Our team will contact you shortly.";

            contactForm.reset();
        });
    }

    function escapeHtml(text) {
        const div = document.createElement("div");
        div.textContent = text;
        return div.innerHTML;
    }
});

// Smooth Scroll & Navigation Helpers
function goToContact() {
    const target = document.getElementById("contact") || document.getElementById("contactForm");
    if (target) {
        target.scrollIntoView({ behavior: "smooth" });
    }
}

function goToBook() {
    goToContact();
}

function goToAbout() {
    window.location.href = "about.html";
}

function readMore() {
    window.location.href = "femouspeaks.html";
}