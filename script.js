let recipes = [];
let editingId = null;   // null = adding new, otherwise the id being edited

const list = document.querySelector("#list");
const pages = document.querySelector("#pages");
const form = document.querySelector("#form");

// Editing only works on your own PC, where server.py is running
const canEdit = ["localhost", "127.0.0.1"].includes(location.hostname);
document.body.classList.toggle("readonly", !canEdit);

async function load() {
    try {
        const response = await fetch("recipes.json", { cache: "no-store" });
        recipes = await response.json();
    } catch (error) {
        list.innerHTML = "<p>Could not load recipes.</p>";
        return;
    }
    render();
}

async function save() {
    const response = await fetch("/api/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(recipes)
    });
    if (!response.ok) alert("Could not save! Is server.py running?");
}

// ---------- Drawing the page ----------
function render() {
    list.innerHTML = "";
    pages.innerHTML = "";

    recipes.sort((a, b) =>
        a.country.localeCompare(b.country) || a.title.localeCompare(b.title)
    );

    let lastCountry = "";
    for (const recipe of recipes) {
        if (recipe.country !== lastCountry) {
            list.innerHTML += `<h2>${recipe.country}</h2>`;
            lastCountry = recipe.country;
        }
        list.innerHTML += `<p><a href="#${recipe.id}">${recipe.title}</a></p>`;
    }

    for (const recipe of recipes) {
        let items = "";
        for (const ingredient of recipe.ingredients) {
            items += `<li>${ingredient}</li>`;
        }

        let steps = "";
        for (const step of recipe.steps) {
            steps += `<li>${step}</li>`;
        }

        pages.innerHTML += `
            <section id="${recipe.id}">
                <h2>${recipe.title}</h2>
                <h3>Ingredients</h3>
                <ul>${items}</ul>
                <h3>Steps</h3>
                <ol>${steps}</ol>
                <a href="#contents">Back to contents</a>
                <div class="actions">
                    <button class="edit" data-id="${recipe.id}">Edit recipe</button>
                    <button class="delete" data-id="${recipe.id}">Delete recipe</button>
                </div>
            </section>`;
    }
}

// ---------- Add or update a recipe ----------
form.addEventListener("submit", async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));

    data.country = data.country.trim();
    data.title = data.title.trim();
    data.ingredients = data.ingredients.split("\n").filter(line => line.trim());
    data.steps = data.steps.split("\n").filter(line => line.trim());

    if (editingId) {
        const index = recipes.findIndex(r => r.id === editingId);
        recipes[index] = { ...recipes[index], ...data, id: editingId };
        editingId = null;
        form.querySelector("button").textContent = "Save recipe";
    } else {
        data.id = "r" + Date.now();
        recipes.push(data);
    }

    await save();
    form.reset();
    render();
});

// ---------- Edit and delete buttons ----------
pages.addEventListener("click", async event => {
    const editButton = event.target.closest(".edit");
    if (editButton) {
        const recipe = recipes.find(r => r.id === editButton.dataset.id);

        form.elements.country.value = recipe.country;
        form.elements.title.value = recipe.title;
        form.elements.ingredients.value = recipe.ingredients.join("\n");
        form.elements.steps.value = recipe.steps.join("\n");

        editingId = recipe.id;
        form.querySelector("button").textContent = "Update recipe";

        location.hash = "#contents";
        setTimeout(() => form.scrollIntoView(), 0);
        return;
    }

    const deleteButton = event.target.closest(".delete");
    if (!deleteButton) return;
    if (!confirm("Delete this recipe?")) return;

    recipes = recipes.filter(r => r.id !== deleteButton.dataset.id);
    await save();
    location.hash = "#contents";
    render();
});

load();