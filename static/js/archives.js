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

// ARCHIVE FILTERS
const posts = document.getElementById("posts");
const cards = [...document.querySelectorAll(".post-card")];
const search = document.getElementById("search");
const sort = document.getElementById("sort");
const categoryButtons = document.querySelectorAll(".category");

let activeCategory = "all";

function updateArchive() {
    const query = search.value.toLowerCase();

    cards.forEach(card => {
        const matchesCategory =
            activeCategory === "all" ||
            card.dataset.category === activeCategory;

        const matchesSearch =
            card.innerText.toLowerCase().includes(query);

        card.style.display =
            matchesCategory && matchesSearch ? "" : "none";
    });

    document.getElementById("empty").style.display =
        cards.every(card => card.style.display === "none")
        ? "block" : "none";
}

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(b => b.classList.remove("active"));
        button.classList.add("active");

        activeCategory = button.dataset.category;
        updateArchive();
    });
});

search.addEventListener("input", updateArchive);

// SORTING
sort.addEventListener("change", () => {
    const sorted = [...cards];

    if (sort.value === "newest") {
        sorted.sort((a,b) => b.dataset.date - a.dataset.date);
    } else if (sort.value === "oldest") {
        sorted.sort((a,b) => a.dataset.date - b.dataset.date);
    } else {
        sorted.sort((a,b) =>
            a.querySelector("h3").textContent.localeCompare(
                b.querySelector("h3").textContent
            )
        );
    }

    sorted.forEach(card => posts.appendChild(card));
    updateArchive();
});

// GRID / LIST
const gridBtn = document.getElementById("gridBtn");
const listBtn = document.getElementById("listBtn");

gridBtn.addEventListener("click", () => {
    posts.classList.remove("list");
    gridBtn.classList.add("active");
    listBtn.classList.remove("active");
});

listBtn.addEventListener("click", () => {
    posts.classList.add("list");
    listBtn.classList.add("active");
    gridBtn.classList.remove("active");
});

// COUNT
document.getElementById("totalPosts").textContent =
    String(cards.length).padStart(2, "0");

// RANDOM ARTICLE
document.getElementById("randomPost").addEventListener("click", () => {
    const visible = cards.filter(card => card.style.display !== "none");

    if (!visible.length) {
        alert("No files available in this search!");
        return;
    }

    const random = visible[Math.floor(Math.random() * visible.length)];

    random.scrollIntoView({behavior:"smooth",block:"center"});

    random.animate([
        {transform:"scale(1)"},
        {transform:"scale(1.035)"},
        {transform:"scale(1)"}
    ], {duration:500});
});
