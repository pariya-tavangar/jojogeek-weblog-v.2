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

// DATE
const today = new Date();

document.getElementById('currentDate').textContent =
    today.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).toUpperCase();

// MOOD SELECTOR
const moodItems = document.querySelectorAll('.mood-item');
const currentMood = document.getElementById('currentMood');
const sidebarMood = document.getElementById('sidebarMood');

moodItems.forEach(item => {
    item.addEventListener('click', () => {
        moodItems.forEach(m => m.classList.remove('selected'));
        item.classList.add('selected');

        const mood = item.dataset.mood;
        currentMood.textContent = mood.toUpperCase();
        sidebarMood.textContent = mood.toUpperCase();
    });
});

// JOURNAL ENTRIES
const journalForm = document.getElementById('journalForm');
const entriesList = document.getElementById('entriesList');
const entryCount = document.getElementById('entryCount');
const totalEntries = document.getElementById('totalEntries');
const monthEntries = document.getElementById('monthEntries');
const emptyState = document.getElementById('emptyState');

function updateStats() {
    const count = entriesList.querySelectorAll('.entry').length;

    entryCount.textContent = `${String(count).padStart(2, '0')} ENTRIES`;
    totalEntries.textContent = String(count).padStart(2, '0');

    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    const monthCount = [...entriesList.querySelectorAll('.entry')].filter(entry => {
        return Number(entry.dataset.month) === currentMonth &&
               Number(entry.dataset.year) === currentYear;
    }).length;

    monthEntries.textContent = String(monthCount).padStart(2, '0');
    emptyState.style.display = count === 0 ? 'block' : 'none';
}

function attachDeleteButton(button) {
    button.addEventListener('click', () => {
        if (confirm('Delete this journal entry?')) {
            button.closest('.entry').remove();
            updateStats();
        }
    });
}

document.querySelectorAll('.delete-entry').forEach(attachDeleteButton);

journalForm.addEventListener('submit', event => {
    event.preventDefault();

    const title = document.getElementById('entryTitle').value.trim();
    const text = document.getElementById('entryText').value.trim();
    const mood = document.getElementById('entryMood').value;

    if (!title || !text) return;

    const day = today.getDate();
    const month = today.toLocaleDateString('en-US', {month: 'short'}).toUpperCase();
    const time = today.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });

    const entry = document.createElement('article');
    entry.className = 'entry';
    entry.dataset.month = today.getMonth();
    entry.dataset.year = today.getFullYear();

    const dateColumn = document.createElement('div');
    dateColumn.className = 'entry-date';
    dateColumn.style.background = '#d3b9e8';

    const dateNumber = document.createElement('strong');
    dateNumber.textContent = String(day);

    const dateMonth = document.createElement('span');
    dateMonth.textContent = month;

    dateColumn.append(dateNumber, dateMonth);

    const body = document.createElement('div');
    body.className = 'entry-body';

    const meta = document.createElement('div');
    meta.className = 'entry-meta';
    meta.textContent = `${today.getFullYear()} · ${time} · PERSONAL`;

    const heading = document.createElement('h3');
    heading.textContent = title;

    const paragraph = document.createElement('p');
    paragraph.textContent = text;

    const bottom = document.createElement('div');
    bottom.className = 'entry-bottom';

    const moodTag = document.createElement('span');
    moodTag.className = 'mood';
    moodTag.textContent = mood;

    const actions = document.createElement('div');
    actions.className = 'entry-actions';

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-entry';
    deleteButton.textContent = 'DELETE';

    actions.append(deleteButton);
    bottom.append(moodTag, actions);
    body.append(meta, heading, paragraph, bottom);
    entry.append(dateColumn, body);

    entriesList.prepend(entry);

    attachDeleteButton(deleteButton);
    journalForm.reset();
    updateStats();
});

updateStats();
