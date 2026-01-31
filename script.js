const recipes = [
    {
        id: 1,
        title: "Grilled Salmon with Asparagus",
        image: "./salmon.png", // Verify this path after copy
        time: "25 min",
        servings: "2",
        difficulty: "Medium",
        tags: ["Healthy", "Seafood", "Dinner"],
        ingredients: [
            "2 Salmon fillets",
            "1 bunch Asparagus",
            "1 Lemon, sliced",
            "2 tbsp Olive Oil",
            "2 cloves Garlic, minced",
            "Salt & Pepper to taste"
        ],
        instructions: "1. Preheat grill to medium-high heat.\n2. Brush salmon and asparagus with olive oil and garlic.\n3. Season with salt and pepper.\n4. Grill salmon for 6-8 minutes per side.\n5. Grill asparagus for 3-4 minutes until tender.\n6. Serve with lemon slices."
    },
    {
        id: 2,
        title: "Classic Gourmet Burger",
        image: "./burger.png",
        time: "30 min",
        servings: "4",
        difficulty: "Easy",
        tags: ["American", "Beef", "Cheat Meal"],
        ingredients: [
            "1 lb Ground Beef (80/20)",
            "4 Brioche Buns",
            "4 slices Cheddar Cheese",
            "Lettuce, Tomato, Onion",
            "Salt & Pepper",
            "Special Sauce (Mayo, Ketchup, Relish)"
        ],
        instructions: "1. Form beef into 4 patties, season liberally.\n2. Heat cast iron skillet or grill.\n3. Cook patties 4 mins per side for medium.\n4. Add cheese in last minute to melt.\n5. Toast buns.\n6. Assemble with toppings and sauce."
    },
    {
        id: 3,
        title: "Vegetarian Pasta Primavera",
        image: "./pasta.png",
        time: "20 min",
        servings: "4",
        difficulty: "Easy",
        tags: ["Vegetarian", "Italian", "Quick"],
        ingredients: [
            "12 oz Spaghetti or Linguine",
            "1 cup Cherry Tomatoes",
            "1 cup Broccoli florets",
            "1 Bell Pepper, sliced",
            "3 tbsp Olive Oil",
            "Parmesan Cheese",
            "Fresh Basil"
        ],
        instructions: "1. Boil pasta in salted water.\n2. Sauté vegetables in olive oil until tender-crisp.\n3. Toss drained pasta with veggies.\n4. Top with fresh parmesan and basil.\n5. Serve immediately."
    }
];

// Elements
const container = document.getElementById('recipe-container');
const searchInput = document.getElementById('search-input');
const modal = document.getElementById('recipe-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');

// Init
function init() {
    renderRecipes(recipes);
    setupEventListeners();
    registerServiceWorker();
}

// Render
function renderRecipes(data) {
    container.innerHTML = '';
    if (data.length === 0) {
        container.innerHTML = '<p style="text-align:center; grid-column: 1/-1; color: var(--text-muted);">No recipes found.</p>';
        return;
    }

    data.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}" class="card-image" loading="lazy">
            <div class="card-content">
                <div class="card-tags">
                    ${recipe.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <h3 class="card-title">${recipe.title}</h3>
                <div class="card-meta">
                    <span class="meta-item"><i data-feather="clock" style="width:14px;"></i> ${recipe.time}</span>
                    <span class="meta-item"><i data-feather="users" style="width:14px;"></i> ${recipe.servings}</span>
                    <span class="meta-item"><i data-feather="bar-chart" style="width:14px;"></i> ${recipe.difficulty}</span>
                </div>
            </div>
        `;
        card.addEventListener('click', () => openModal(recipe));
        container.appendChild(card);
    });
    feather.replace();
}

// Modal Logic
function openModal(recipe) {
    modalBody.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}" class="modal-header-img">
        <div class="modal-body-content">
            <h2 class="modal-title">${recipe.title}</h2>
            
            <div class="modal-grid">
                <div>
                    <h3 style="margin-bottom:15px; color:var(--text-main);">Ingredients</h3>
                    <ul class="ingredients-list">
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                </div>
                <div>
                    <h3 style="margin-bottom:15px; color:var(--text-main);">Instructions</h3>
                    <div class="instructions">
                        ${recipe.instructions.split('\n').map(step => `<p>${step}</p>`).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    modal.classList.remove('hidden');
    // small timeout to allow display:flex to apply before opacity transition
    setTimeout(() => modal.classList.add('active'), 10);
}

function closeRecipeModal() {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

// Event Listeners
function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = recipes.filter(r =>
            r.title.toLowerCase().includes(term) ||
            r.tags.some(tag => tag.toLowerCase().includes(term))
        );
        renderRecipes(filtered);
    });

    // Modal
    closeModal.addEventListener('click', closeRecipeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeRecipeModal();
    });

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeRecipeModal();
    });
}

// Service Worker Registration
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(reg => console.log('SW Registered'))
                .catch(err => console.log('SW Fail', err));
        });
    }
}

// Start
init();
