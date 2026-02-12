const CartManager = {
    key: 'party_rental_cart',

    getCart() {
        return JSON.parse(localStorage.getItem(this.key)) || [];
    },

    saveCart(cart) {
        localStorage.setItem(this.key, JSON.stringify(cart));
        this.updateCount();
    },

    add(item) {
        const cart = this.getCart();
        const existing = cart.find(p => p.id === item.id);

        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...item, qty: 1 });
        }

        this.saveCart(cart);
    },

    remove(id) {
        const cart = this.getCart().filter(p => p.id !== id);
        this.saveCart(cart);
    },

    updateQty(id, delta) {
        const cart = this.getCart();
        const item = cart.find(p => p.id === id);
        if (!item) return;

        item.qty += delta;

        if (item.qty <= 0) {
            this.remove(id);
        } else {
            this.saveCart(cart);
        }
    },

    clear() {
        localStorage.removeItem(this.key);
        this.updateCount();
    },

    count() {
        return this.getCart().reduce((sum, p) => sum + p.qty, 0);
    },

    total() {
        return this.getCart().reduce((sum, p) => sum + p.price * p.qty, 0);
    },

    // Change this in cart-manager.js
updateCount() {
    const countElements = document.querySelectorAll('.cart-count-shared');
    const total = this.count();

    countElements.forEach(el => {
        el.textContent = total;
        el.style.display = total > 0 ? 'flex' : 'none';
    });
}

};

// Auto-update count on every page load
document.addEventListener('DOMContentLoaded', () => {
    CartManager.updateCount();
});
