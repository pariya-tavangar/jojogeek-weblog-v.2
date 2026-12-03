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

// CATEGORY FILTERING
const searchInput = document.getElementById('categorySearch');
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.category-card');
const emptyState = document.getElementById('emptyState');
const categoryCount = document.getElementById('categoryCount');

let activeFilter = 'all';

function filterCategories() {
    const query = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    cards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const group = card.dataset.group;

        const matchesSearch = name.includes(query);
        const matchesFilter = activeFilter === 'all' || group === activeFilter;

        const visible = matchesSearch && matchesFilter;

        card.style.display = visible ? 'flex' : 'none';

        if (visible) visibleCount++;
    });

    emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    categoryCount.textContent = `${String(visibleCount).padStart(2, '0')} CATEGORIES`;
}

searchInput.addEventListener('input', filterCategories);

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        activeFilter = button.dataset.filter;
        filterCategories();
    });
});
