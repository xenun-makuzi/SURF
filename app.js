// --- app.js ---

let inventory = null;

// 1. Load the data
fetch('inventory.json')
  .then(res => res.json())
  .then(data => {
    inventory = data;
    renderHome(inventory);
    buildCategoryMenu(inventory);
    setupSearch('desktopSearchInput');
  });

// 2. Build Category Cards
function buildCategoryMenu(inventory) {
    const categoryGrid = document.getElementById('category-grid');
    if (!categoryGrid) return;

    const categoryMap = {};
    inventory.products.forEach(product => {
        // Group by sub_category for the visual grid, but we will link by main category
        if (!categoryMap[product.sub_category]) {
            categoryMap[product.sub_category] = product;
        }
    });

    categoryGrid.innerHTML = Object.values(categoryMap).map(cat => `
        <div class="category-card" 
             onclick="location.href='store.html?cat=${encodeURIComponent(cat.category)}'">
            <img src="${cat.image}" alt="${cat.sub_category}">
            <div class="category-overlay">
                <h3>${cat.sub_category}</h3>
            </div>
        </div>
    `).join('');
}

// ... rest of your renderHome and setupSearch functions

/*********************************
 * RENDER HOME SECTIONS
 *********************************/
// Update the renderHome function in app.js
// --- app.js (Updated renderHome) ---
function renderHome(inventory) {
    const spotlightGrid = document.getElementById('spotlight-grid');
    if (!spotlightGrid) return;

    const featuredItems = inventory.products
        .filter(p => p.category === 'Water Slides')
        .slice(0, 4);

    spotlightGrid.innerHTML = featuredItems.map(item => `
        <div class="product-card">
            <div class="badge-available"><i class="fa fa-check"></i> Available</div>
            
            <a href="product.html?id=${item.id}">
                <img src="${item.image}" alt="${item.name}" style="width:100%; height:200px; object-fit:cover;">
            </a>

            <div class="product-info">
                <a href="product.html?id=${item.id}" style="text-decoration:none; color:inherit;">
                    <h3>${item.name}</h3>
                </a>
                <p class="product-price">$${item.price}</p>
                
                <button class="book-btn" onclick="CartManager.add({id:'${item.id}', name:'${item.name}', price:${item.price}, image:'${item.image}'})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}


/*********************************
 * BUILD CATEGORY GRID FROM JSON
 *********************************/
function buildCategoryMenu(inventory) {
    const categoryGrid = document.getElementById('category-grid');
    if (!categoryGrid) return;

    const categoryMap = {};
    inventory.products.forEach(product => {
        // We use sub_category as the unique key to separate Pool vs Racing
        if (!categoryMap[product.sub_category]) {
            categoryMap[product.sub_category] = product;
        }
    });

    categoryGrid.innerHTML = Object.values(categoryMap).map(cat => `
        <div class="category-card" 
             onclick="location.href='store.html?cat=${encodeURIComponent(cat.sub_category)}'">
            <img src="${cat.image}" alt="${cat.sub_category}">
            <div class="category-overlay">
                <h3>${cat.sub_category}</h3>
            </div>
        </div>
    `).join('');
}


/*********************************
 * SEARCH (DESKTOP + MOBILE READY)
 *********************************/
function setupSearch(inputId) {
    const input = document.getElementById(inputId); //
    if (!input) return; //

    input.addEventListener('input', () => {
        const query = input.value.toLowerCase(); //
        if (!inventory || query.length < 2) return; //

        const results = inventory.products.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.sub_category.toLowerCase().includes(query)
        ); //

        console.log('Search results:', results); //
    });
}


/*********************************
 * NAVBAR / HAMBURGER MENU
 *********************************/
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburgerMenu'); //
    const navMenu = document.getElementById('navMenu'); //
    const closeBtn = document.getElementById('menuClose'); //

    if (!hamburger || !navMenu) return; //

    hamburger.addEventListener('click', (e) => {
        e.stopPropagation(); //
        hamburger.classList.toggle('open'); //
        navMenu.classList.toggle('active'); //
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            hamburger.classList.remove('open'); //
            navMenu.classList.remove('active'); //
        });
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open'); //
            navMenu.classList.remove('active'); //
        });
    });

    document.addEventListener('click', () => {
        hamburger.classList.remove('open'); //
        navMenu.classList.remove('active'); //
    });
});