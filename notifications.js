const notificationBell = document.getElementById("notificationBell");
const notificationPanel = document.getElementById("notificationPanel");
const notificationCount = document.getElementById("notificationCount");
const notificationList = document.getElementById("notificationList");
const markAllRead = document.getElementById("markAllRead");
const notificationWrapper = document.getElementById("notificationWrapper");

const notificationStorageKey = "udbhabaniReadAnnouncements";

let notifications = [];
let readNotifications = new Set();

try {
    readNotifications = new Set(
        JSON.parse(localStorage.getItem(notificationStorageKey) || "[]")
    );
} catch (error) {
    console.log("Notification storage unavailable.");
}

function saveReadNotifications() {
    try {
        localStorage.setItem(
            notificationStorageKey,
            JSON.stringify([...readNotifications])
        );
    } catch (error) {
        console.log("Unable to save read status.");
    }
}

function renderNotifications() {
    notificationList.replaceChildren();

    const unreadCount = notifications.filter(
        item => !readNotifications.has(item.id)
    ).length;

    notificationCount.textContent =
        unreadCount > 99 ? "99+" : String(unreadCount);

    notificationCount.hidden = unreadCount === 0;

    if (notifications.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No announcements available yet.";
        notificationList.appendChild(message);
        return;
    }

    notifications.forEach(item => {
        const link = document.createElement("a");
        link.href = "announcements.html";
        link.className = "notification-item";

        const isUnread = !readNotifications.has(item.id);

        if (isUnread) {
            link.classList.add("unread");
        }

        const title = document.createElement("strong");
        title.textContent = item.title;

        const details = document.createElement("small");
        details.textContent =
            (isUnread ? "NEW · " : "") +
            item.date +
            (item.hasDocument ? " · PDF attached" : "");

        link.append(title, details);

        link.addEventListener("click", () => {
            readNotifications.add(item.id);
            saveReadNotifications();
        });

        notificationList.appendChild(link);
    });
}

notificationBell.addEventListener("click", () => {
    notificationPanel.hidden = !notificationPanel.hidden;

    notificationBell.setAttribute(
        "aria-expanded",
        String(!notificationPanel.hidden)
    );
});

markAllRead.addEventListener("click", () => {
    notifications.forEach(item => {
        readNotifications.add(item.id);
    });

    saveReadNotifications();
    renderNotifications();
});

document.addEventListener("click", event => {
    if (!notificationWrapper.contains(event.target)) {
        notificationPanel.hidden = true;
        notificationBell.setAttribute("aria-expanded", "false");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        notificationPanel.hidden = true;
        notificationBell.setAttribute("aria-expanded", "false");
    }
});

// Receive published announcements from Apps Script
function renderFestNotifications(data) {
    if (!Array.isArray(data)) return;

    notifications = data.map(item => ({
        id: String(
            item.announcementID ||
            item.AnnouncementID ||
            item.AnnouncementId ||
            item.ID ||
            item.Title ||
            item.title ||
            ""
        ),
        title: item.Title || item.title || "Official Announcement",
        date: item.Date || item.date || "",
        hasDocument: Boolean(item.documentURL || item.DocumentURL)
    })).filter(item => item.id);

    notifications.reverse();
    renderNotifications();
}

function loadFestNotifications() {
    const oldScript = document.getElementById("notificationApi");

    if (oldScript) oldScript.remove();

    const script = document.createElement("script");
    script.id = "notificationApi";

    script.src =
        "https://script.google.com/macros/s/AKfycby4nmqEa6z9u0NHqAyCPjHbpupcwwyp4PT5MzEsQITvSAo2D3KACmDU7QYEK6HvuWYR/exec" +
        "?view=announcements&callback=renderFestNotifications&t=" +
        Date.now();

    script.onerror = () => {
        notificationList.textContent =
            "Unable to load notifications. Please refresh.";
    };

    document.body.appendChild(script);
}

loadFestNotifications();

// Check for new announcements every 60 seconds
setInterval(loadFestNotifications, 60000);