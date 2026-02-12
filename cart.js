/*********************************
 * EMAILJS INIT
 *********************************/
(function () {
    emailjs.init("stGapnIs1pBGtH4d9");
})();

/*********************************
 * INITIAL LOAD
 *********************************/
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});

/*********************************
 * RENDER CART
 *********************************/
function renderCart() {
    const container = document.getElementById('summaryContent');
    const cart = CartManager.getCart();

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty.</p>';
        document.getElementById('hiddenItemName').value = '';
        document.getElementById('hiddenTotalPrice').value = '0';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-info">
                <h4>${item.name}</h4>
                <p>$${item.price} / day</p>

                <div class="qty-controls">
                    <button onclick="updateQty('${item.id}', -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="updateQty('${item.id}', 1)">+</button>
                </div>

                <button class="remove-btn" onclick="removeItem('${item.id}')">
                    Remove
                </button>
            </div>
        </div>
    `).join('') + `
        <div class="cart-total">
            <strong>Total: $${CartManager.total()}</strong>
        </div>
    `;

    // Populate hidden form fields for EmailJS
    document.getElementById('hiddenItemName').value =
        cart.map(i => `${i.name} x${i.qty}`).join(', ');

    document.getElementById('hiddenTotalPrice').value =
        CartManager.total();
}

/*********************************
 * QUANTITY HANDLERS
 *********************************/
function updateQty(id, delta) {
    CartManager.updateQty(id, delta);
    renderCart();
}

function removeItem(id) {
    CartManager.remove(id);
    renderCart();
}

/*********************************
 * EMAILJS FORM SUBMISSION
 *********************************/
document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const cart = CartManager.getCart();

    if (cart.length === 0) {
        alert('Your cart is empty.');
        return;
    }

    // Ensure latest values
    document.getElementById('hiddenItemName').value =
        cart.map(i => `${i.name} x${i.qty}`).join(', ');

    document.getElementById('hiddenTotalPrice').value =
        CartManager.total();

    emailjs.sendForm(
        'Rentals',
        'template_i50cr0k',
        this
    ).then(() => {
        alert('Booking request sent successfully!');
        CartManager.clear();
        window.location.href = 'index.html';
    }).catch(err => {
        console.error('EmailJS error:', err);
        alert('Failed to send booking. Please try again.');
    });
});
