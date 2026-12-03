const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggle.textContent = theme === "dark" ? "☀" : "☾";
    localStorage.setItem("pixel-theme", theme);
}

applyTheme(localStorage.getItem("pixel-theme") || "light");

themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

// MESSAGE MODAL
const messageOverlay = document.getElementById("messageOverlay");
const openMessageForm = document.getElementById("openMessageForm");
const closeMessageForm = document.getElementById("closeMessageForm");

openMessageForm.addEventListener("click", () => {
    messageOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
});

function closeModal() {
    messageOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

closeMessageForm.addEventListener("click", closeModal);

// Close when clicking outside the modal
messageOverlay.addEventListener("click", (event) => {
    if (event.target === messageOverlay) {
        closeModal();
    }
});

// Close with Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
});

// EMAIL FORM
document.getElementById("emailForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const subject = document.getElementById("emailSubject").value.trim();
    const message = document.getElementById("emailMessage").value.trim();

    const recipient = "YOUR_EMAIL@example.com";

    const body = `
Hello Maryam!

From: ${name}
Email: ${email}

${message}
`;

    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
});
