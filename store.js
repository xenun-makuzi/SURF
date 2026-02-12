// --- store.js ---

let inventory = [];
let filteredInventory = [];
let visibleCount = 12;

document.addEventListener('DOMContentLoaded', () => {
    fetch('inventory.json')
        .then(res => res.json())
        .then(data => {
            inventory = data.products;
            
            // STEP 1: Fill the dropdown first so the options exist
            populateCategories();

            // STEP 2: Check the URL for the category
            const urlParams = new URLSearchParams(window.location.search);
            const selectedCategory = urlParams.get('cat');

            if (selectedCategory) {
                const categorySelect = document.getElementById('categoryFilter');
                // Decode handles spaces like %20
                const decodedCat = decodeURIComponent(selectedCategory);
                
                // Set the dropdown value to match the URL
                categorySelect.value = decodedCat;
            }

            // STEP 3: Now apply filters based on that selection
            applyFilters();
        });

    // Listeners for manual filtering
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.querySelectorAll('select').forEach(s => s.addEventListener('change', applyFilters));
});

function populateCategories() {
    const catSelect = document.getElementById('categoryFilter');
    // Get unique sub-categories instead of main categories
    const subCategories = [...new Set(inventory.map(p => p.sub_category))];
    
    subCategories.forEach(sub => {
        if(!sub) return; // Skip if empty
        const option = document.createElement('option');
        option.value = sub;
        option.textContent = sub;
        catSelect.appendChild(option);
    });
}

function applyFilters() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const cat = document.getElementById('categoryFilter').value;

    filteredInventory = inventory.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search);
        // This checks if the selection matches EITHER the category OR sub-category
        const matchesCat = (cat === 'all' || cat === '' || p.category === cat || p.sub_category === cat);
        return matchesSearch && matchesCat;
    });

    visibleCount = 12;
    document.getElementById('viewMoreBtn').style.display = 'block';
    renderGrid();
}

// Update renderGrid in store.js
// --- store.js (Updated renderGrid) ---
function renderGrid() {
    const grid = document.getElementById('storeGrid');
    const itemsToShow = filteredInventory.slice(0, visibleCount);
    
    if (itemsToShow.length === 0) {
        grid.innerHTML = `<p class="no-results">No items found.</p>`;
        return;
    }

    grid.innerHTML = itemsToShow.map(item => `
        <div class="product-card">
            <a href="product.html?id=${item.id}" class="product-link">
                <img src="${item.image}" alt="${item.name}">
                <div class="product-info">
                    <h3>${item.name}</h3>
                    <p class="price">$${item.price}</p>
                </div>
            </a>
            <button class="add-to-cart-btn" onclick="CartManager.add({id:'${item.id}', name:'${item.name}', price:${item.price}, image:'${item.image}'})">
                <i class="fa fa-cart-plus"></i> Add to Cart
            </button>
        </div>
    `).join('');
}
document.getElementById('viewMoreBtn').addEventListener('click', () => {
    visibleCount += 12;
    renderGrid();

    // Hide button if all items are shown
    if (visibleCount >= filteredInventory.length) {
        document.getElementById('viewMoreBtn').style.display = 'none';
    }
});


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
// Inside store.js, add this inside the existing document.addEventListener('DOMContentLoaded', () => { ... })
const viewMoreBtn = document.getElementById('viewMoreBtn');
if (viewMoreBtn) {
    viewMoreBtn.addEventListener('click', () => {
        visibleCount += 12; // Increase the number of items to show by 12
        renderGrid(); // Re-run the grid render to show new items
    });
}