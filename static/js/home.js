// Random thoughts
const thoughts = [
    "What if every unfinished project is just a parallel universe waiting for its moment?",
    "Somewhere, someone is living the life you imagined.",
    "Maybe the point isn't to figure everything out.",
    "I wonder what my future self is doing right now.",
    "Curiosity has taken me to places I didn't know existed.",
    "The brain has 47 tabs open and none of them are responding.",
    "Maybe life is just a collection of little side quests.",
    "What a strange and wonderful thing it is to be alive."
];

const thoughtElement = document.getElementById("thought");

document.getElementById("generate").addEventListener("click", () => {
    let next;

    do {
        next = thoughts[Math.floor(Math.random() * thoughts.length)];
    } while (next === thoughtElement.textContent);

    thoughtElement.style.opacity = 0;

    setTimeout(() => {
        thoughtElement.textContent = next;
        thoughtElement.style.opacity = 1;
    }, 200);
});

