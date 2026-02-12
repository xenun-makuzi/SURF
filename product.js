document.addEventListener('DOMContentLoaded', () => {
    // 1. Get the unique ID from the URL (e.g., product.html?id=tropical-pool-02)
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    if (!productId) {
        window.location.href = 'store.html';
        return;
    }

    // 2. Fetch the inventory data
    fetch('inventory.json')
        .then(res => res.json())
        .then(data => {
            // 3. Find the SPECIFIC product matching the URL ID
            const product = data.products.find(p => p.id === productId);
            
            if (product) {
                renderProductDetails(product, data.products);
            } else {
                window.location.href = 'store.html'; // Redirect if ID doesn't exist
            }
        })
        .catch(err => console.error("Error loading product:", err));
});

// --- product.js (Updated renderProductDetails logic) ---
function renderProductDetails(item, allProducts) {
    // 1. Update Text Content
    document.getElementById('prodTitle').textContent = item.name;
    document.getElementById('prodPrice').textContent = item.price;
    document.getElementById('prodSubCat').textContent = item.sub_category || item.category;
    document.getElementById('prodDesc').textContent = item.description || "No description available for this item.";
    
    // 2. Update Image
    document.getElementById('mainImage').src = `${item.image}`;
    document.getElementById('mainImage').alt = item.name;

    // 3. Update Specs (if they exist in your JSON)
    if (item.dimensions) document.getElementById('specSize').textContent = item.dimensions;
    if (item.power) document.getElementById('specPower').textContent = item.power;

    // 4. Setup the "Add to Cart" Button
    const actionArea = document.querySelector('.action-area');
    actionArea.innerHTML = `
        <button class="btn-book-now" id="addToCartMain">
            <span class="btn-text">Add to Cart</span>
            <span class="btn-icon"><i class="fa fa-shopping-cart"></i></span>
        </button>
        <p class="guarantee-text"><i class="fa fa-lock"></i> No-Risk Booking. Free cancellation.</p>
    `;

    document.getElementById('addToCartMain').addEventListener('click', () => {
        CartManager.add({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image
        });
        alert(`${item.name} added to cart!`);
    });

    // 5. Run the other sections


function renderSimilarProducts(current, all) {
    const grid = document.getElementById('similarGrid');
    // Filter for same category, excluding the current item
    const similar = all.filter(p => p.sub_category === current.sub_category && p.id !== current.id).slice(0, 4);
    
    if (similar.length === 0) {
        grid.innerHTML = "<p>Check out our other great rentals in the store!</p>";
        return;
    }

    grid.innerHTML = similar.map(p => `
        <div class="product-card" onclick="window.location.href='product.html?id=${p.id}'">
            <div class="product-img-wrapper">
                <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="product-info">
                <h4>${p.name}</h4>
                <p class="p-price">$${p.price}</p>
            </div>
        </div>
    `).join('');
}

// 15 Review Pool
const reviewPool = [
    { name: "Jessica R.", text: "The kids had a blast! The setup was professional and fast.", stars: 5 },
    { name: "Michael T.", text: "Best racing slide we have ever rented. Huge hit for the 4th of July!", stars: 5 },
    { name: "Sarah L.", text: "Cleanest inflatable I've ever seen. Definitely renting again.", stars: 5 },
    { name: "David K.", text: "Massive size! It looked even better in person than in the photos.", stars: 5 },
    { name: "Emily D.", text: "The team was on time and very helpful with safety instructions.", stars: 4 },
    { name: "Brandon W.", text: "Perfect for our church event. The dual lanes kept the line moving.", stars: 5 },
    { name: "Chris P.", text: "Easy booking process. The slide was the highlight of the party.", stars: 5 },
    { name: "Amanda M.", text: "Great price for a full day rental. Highly recommend Sky High.", stars: 4 },
    { name: "Jason B.", text: "The Tropical Pool slide was perfect for the Houston heat!", stars: 5 },
    { name: "Kelly H.", text: "Solid equipment. You can tell they take care of their stuff.", stars: 5 },
    { name: "Robert J.", text: "Excellent customer service from start to finish.", stars: 5 },
    { name: "Michelle V.", text: "Safe, fun, and affordable. My daughter was so happy.", stars: 5 },
    { name: "Tyler S.", text: "The obstacle course was a workout! Kids were tired out—perfect.", stars: 5 },
    { name: "Olivia G.", text: "Great communication throughout the delivery window.", stars: 4 },
    { name: "Nathan F.", text: "120 items to choose from? I'm coming back for every birthday!", stars: 5 }
];

function renderShuffledReviews() {
    const grid = document.getElementById('reviewGrid');
    const shuffled = [...reviewPool].sort(() => 0.5 - Math.random()).slice(0, 3);
    
    grid.innerHTML = shuffled.map(r => `
        <div class="review-card">
            <div class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
            <p>"${r.text}"</p>
            <strong>- ${r.name}</strong>
        </div>
    `).join('');
}

function handleAvailabilityClick() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    window.location.href = `cart.html?prefill=${productId}`;
}
// Function to handle the "Book Now" logic
function handleBookNow() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    
    // Redirect to cart page with the product ID in the URL
    if (productId) {
        window.location.href = `cart.html?prefill=${productId}`;
    } else {
        console.error("No product ID found for booking");
    }
}
      renderSimilarProducts(item, allProducts);
    renderShuffledReviews();
    
}
// Ensure the button in product.html is linked
document.querySelector('.btn-book-now').onclick = handleBookNow;
