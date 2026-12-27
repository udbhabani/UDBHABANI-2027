
console.log("Welcome to UDBHABANI!");

// UDBHABANI WEBSITE ANIMATIONS

console.log("Welcome to UDBHABANI!");

// Reveal sections when visitors scroll

const sections = document.querySelectorAll(".about");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    sections.forEach((section) => {
        section.classList.add("reveal-ready");
        observer.observe(section);
    });

} else {

    sections.forEach((section) => {
        section.classList.add("is-visible");
    });

}

// ===== INTRO SCREEN CONTROL =====

window.addEventListener("load", () => {

    const intro = document.getElementById("introScreen");

    if (intro) {
        setTimeout(() => {
            intro.remove();
        }, 4300);
    }

});
/* ================================
   UDBHABANI REGISTRATION SYSTEM
================================ */

const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const message = document.getElementById("registrationMessage");
        const submitButton = registrationForm.querySelector(".registration-submit");

        // Collect form fields
        const textInputs = registrationForm.querySelectorAll('input[type="text"]');
        const emailInput = registrationForm.querySelector('input[type="email"]');
        const mobileInput = registrationForm.querySelector('input[type="tel"]');
        const selects = registrationForm.querySelectorAll("select");
        const textarea = registrationForm.querySelector("textarea");

        // Collect selected events
        const selectedEvents = Array.from(
            registrationForm.querySelectorAll('input[name="events"]:checked')
        ).map(input => input.value);

        // Check that at least one event is selected
        if (selectedEvents.length === 0) {
            message.textContent = "Please select at least one event.";
            message.style.color = "#ff7a18";
            return;
        }

        const registrationData = {
            fullName: textInputs[0].value.trim(),
            email: emailInput.value.trim(),
            mobile: mobileInput.value.trim(),
            college: textInputs[1].value.trim(),
            department: textInputs[2].value.trim(),
            year: selects[0].value,
            registrationType: selects[1].value,
            events: selectedEvents,
            teamName: textInputs[3].value.trim(),
            teamMembers: selects[2].value,
            requirements: textarea.value.trim()
        };

        // Prevent multiple submissions
        submitButton.disabled = true;
        submitButton.textContent = "SUBMITTING...";

        message.textContent = "Please wait. Your registration is being submitted.";
        message.style.color = "#ffffff";

        try {

            await fetch(
                "https://script.google.com/macros/s/AKfycby4nmqEa6z9u0NHqAyCPjHbpupcwwyp4PT5MzEsQITvSAo2D3KACmDU7QYEK6HvuWYR/exec",
                {
                    method: "POST",
                    mode: "no-cors",
                    headers: {
                        "Content-Type": "text/plain;charset=utf-8"
                    },
                    body: JSON.stringify(registrationData)
                }
            );

            message.textContent = "Thank you! Your registration has been submitted.";
            message.style.color = "#42df9b";

            registrationForm.reset();

        } catch (error) {

            console.error("Registration error:", error);

            message.textContent =
                "Submission could not be completed. Please check your internet connection and try again.";

            message.style.color = "#ff5555";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "SUBMIT REGISTRATION →";

        }

    });

}

/* ==========================================
   UDBHABANI DYNAMIC EVENTS CONNECTION
========================================== */

const EVENTS_API_URL =
"https://script.google.com/macros/s/AKfycby4nmqEa6z9u0NHqAyCPjHbpupcwwyp4PT5MzEsQITvSAo2D3KACmDU7QYEK6HvuWYR/exec";

function loadUdbhEvents() {

    const eventsGrid = document.getElementById("eventsGrid");

    if (!eventsGrid) return;

    const callbackName =
        "udbhEventsCallback_" + Date.now();

    const script = document.createElement("script");

    window[callbackName] = function(events) {

        // Remove the temporary script
        script.remove();
        delete window[callbackName];

        if (!Array.isArray(events)) {
            console.error("Invalid events data.");
            return;
        }

        const existingNames = new Set(
            Array.from(
                eventsGrid.querySelectorAll(".event-card h3")
            ).map(heading =>
                heading.textContent.trim().toLowerCase()
            )
        );

        events.forEach((event, index) => {

            const eventName =
                String(event.EventName || "").trim();

            if (!eventName) return;

            // Avoid duplicate event cards
            if (existingNames.has(eventName.toLowerCase())) {
                return;
            }

            existingNames.add(eventName.toLowerCase());

            const card = document.createElement("div");
            card.className = "event-card";

            const image = document.createElement("div");
            image.className = "event-image dynamic-event-image";

            const number = document.createElement("span");
            number.className = "event-number";
            number.textContent = String(index + 1).padStart(2, "0");

            const category = document.createElement("span");
            category.className = "event-category";
            category.textContent = event.Category || "EVENT";

            image.appendChild(number);
            image.appendChild(category);

            // Find the image URL regardless of the sheet header's spacing or case
const imageKey = Object.keys(event).find(key =>
    key.toLowerCase().replace(/[^a-z0-9]/g, "") === "imageurl"
);

const imageURL = imageKey
    ? String(event[imageKey] || "").trim()
    : "";

if (imageURL) {
    image.style.backgroundImage =
        `url(${JSON.stringify(imageURL)})`;
    image.style.backgroundSize = "cover";
    image.style.backgroundPosition = "center";
}

            const info = document.createElement("div");
            info.className = "event-info";

            const title = document.createElement("h3");
            title.textContent = eventName;

            const description = document.createElement("p");
            description.textContent =
                event.Description || "Discover this UDBHABANI event.";

            const link = document.createElement("a");
            link.href =
                "event-details.html?id=" +
                encodeURIComponent(event.EventID || "");

            link.textContent = "EXPLORE EVENT ↗";

            info.appendChild(title);
            info.appendChild(description);
            info.appendChild(link);

            card.appendChild(image);
            card.appendChild(info);

            eventsGrid.appendChild(card);

        });

    };

    script.onerror = function() {
        console.error("Unable to load events from Google Sheets.");
        script.remove();
        delete window[callbackName];
    };

    script.src =
        EVENTS_API_URL +
        "?view=events&callback=" +
        callbackName;

    document.body.appendChild(script);
}

document.addEventListener("DOMContentLoaded", loadUdbhEvents);

// ==========================================
// LOAD EVENTS AUTOMATICALLY IN REGISTRATION
// ==========================================

function loadRegistrationEvents() {
    const eventContainer = document.getElementById("eventCheckboxes");

    if (!eventContainer) return;

    const EVENTS_API_URL =
        "https://script.google.com/macros/s/AKfycby4nmqEa6z9u0NHqAyCPjHbpupcwwyp4PT5MzEsQITvSAo2D3KACmDU7QYEK6HvuWYR/exec";

    const callbackName = "registrationEventsCallback_" + Date.now();
    const script = document.createElement("script");

    window[callbackName] = function(events) {
        script.remove();
        delete window[callbackName];

        if (!Array.isArray(events)) {
            eventContainer.textContent = "Unable to load events. Please refresh the page.";
            return;
        }

        const publishedEvents = events.filter(event =>
            String(event.Status || "").trim().toLowerCase() === "published" &&
            String(event.EventName || "").trim() !== ""
        );

        eventContainer.innerHTML = "";

        if (publishedEvents.length === 0) {
            eventContainer.textContent = "No events are currently available.";
            return;
        }

        publishedEvents.forEach(event => {
            const eventName = String(event.EventName).trim();

            const label = document.createElement("label");
            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.name = "events";
            checkbox.value = eventName;

            label.appendChild(checkbox);
            label.appendChild(document.createTextNode(" " + eventName));

            eventContainer.appendChild(label);
        });
    };

    script.onerror = function() {
        script.remove();
        delete window[callbackName];
        eventContainer.textContent = "Unable to load events. Please refresh the page.";
    };

    script.src = EVENTS_API_URL + "?view=events&callback=" + callbackName;
    document.body.appendChild(script);
}

document.addEventListener("DOMContentLoaded", loadRegistrationEvents);
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(
        ".mobile-menu-toggle"
    );

    const nav = document.getElementById(
        "mainNavigation"
    );

    if (!toggle || !nav) return;

    function closeMenu() {
        nav.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("menu-open");

        toggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });
});