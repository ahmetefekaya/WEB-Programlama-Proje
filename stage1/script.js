// ============================================================
//  German Torque Garage — script.js
//  Stage 1: Landing Page interactions
// ============================================================

// ── 1. Dynamic copyright year ────────────────────────────────
// Automatically keeps the footer year up to date
var yearEl = document.getElementById("footer-year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// ── 2. Stage card entrance animation ────────────────────────
// Cards fade in one by one when the page loads
var stageCards = document.querySelectorAll(".stage-card");

stageCards.forEach(function (card, index) {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.4s ease, transform 0.4s ease";

    setTimeout(function () {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
    }, 100 + index * 100); // each card delays by 100ms
});

// ── 3. Smooth scroll for anchor links ───────────────────────
// Adds smooth scrolling behaviour to any in-page # links
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        var target = document.querySelector(link.getAttribute("href"));
        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});
