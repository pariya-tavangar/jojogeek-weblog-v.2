//THEME TOGGLE
const themeToggle = document.getElementById("themeToggle");
    const storageKey = "pixel-theme";

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);

        if (themeToggle) {
            themeToggle.textContent = theme === "dark" ? "☀" : "☾";
        }

        try {
            localStorage.setItem(storageKey, theme);
        } catch (error) {
        }
    }

    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem(storageKey) || "light";
    } catch (error) {
    }

    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const current = document.documentElement.getAttribute("data-theme");

            applyTheme(current === "dark" ? "light" : "dark");
        });
    }
