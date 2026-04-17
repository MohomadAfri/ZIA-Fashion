import products from './data.js';
import { updateCartCount } from './app.js';

// --- UI Elements ---
const cartItemsContainer = document.getElementById('cart-items');
const emptyCartDiv = document.getElementById('empty-cart');
const cartContentDiv = document.getElementById('cart-content');
const subtotalEl = document.getElementById('subtotal-price');
const totalEl = document.getElementById('total-price');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    
    // Event Delegation for cart actions
    if (cartItemsContainer) {
        cartItemsContainer.addEventListener('click', (e) => {
            const qtyBtn = e.target.closest('.qty-btn');
            if (qtyBtn) {
                const id = parseInt(qtyBtn.dataset.id);
                const change = parseInt(qtyBtn.dataset.change);
                updateQty(id, change);
                return;
            }
            
            const removeBtn = e.target.closest('.remove-item-btn');
            if (removeBtn) {
                const id = parseInt(removeBtn.dataset.id);
                removeFromCart(id);
                return;
            }
        });
    }
});

function renderCart() {
    let cart = JSON.parse(localStorage.getItem('zia-cart')) || [];
    
    // Refresh cached image URLs with latest from products data
    let cartUpdated = false;
    cart.forEach(item => {
        const freshProduct = products.find(p => p.id === item.id);
        if (freshProduct && freshProduct.image !== item.image) {
            item.image = freshProduct.image;
            cartUpdated = true;
        }
    });

    if (cartUpdated) {
        localStorage.setItem('zia-cart', JSON.stringify(cart));
    }
    
    if (cart.length === 0) {
        if (emptyCartDiv) emptyCartDiv.style.display = 'block';
        if (cartContentDiv) cartContentDiv.style.display = 'none';
        return;
    }

    if (emptyCartDiv) emptyCartDiv.style.display = 'none';
    if (cartContentDiv) cartContentDiv.style.display = 'block';

    cartItemsContainer.innerHTML = cart.map(item => `
        <tr>
            <td data-label="Product">
                <div class="cart-item-info">
                    <img src="${item.image}" class="cart-item-img" alt="${item.name}">
                    <div>
                        <h4 style="margin-bottom: 5px;">${item.name}</h4>
                        <p style="color: var(--text-muted); font-size: 0.8rem;">Category: ${item.category}</p>
                    </div>
                </div>
            </td>
            <td data-label="Price">$${item.price.toFixed(2)}</td>
            <td data-label="Qty">
                <div class="qty-control">
                    <button class="qty-btn" data-id="${item.id}" data-change="-1">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" data-id="${item.id}" data-change="1">+</button>
                </div>
            </td>
            <td data-label="Subtotal">$${(item.price * item.quantity).toFixed(2)}</td>
            <td data-label="Action">
                <button class="remove-item-btn" data-id="${item.id}" style="background: transparent; color: var(--text-muted); font-size: 1.2rem; cursor: pointer;">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        </tr>
    `).join('');

    calculateTotals(cart);
}

function calculateTotals(cart) {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${subtotal.toFixed(2)}`;
}

function updateQty(id, change) {
    let cart = JSON.parse(localStorage.getItem('zia-cart')) || [];
    const itemIndex = cart.findIndex(i => i.id === id);
    
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        localStorage.setItem('zia-cart', JSON.stringify(cart));
        renderCart();
        updateCartCount();
    }
}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem('zia-cart')) || [];
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem('zia-cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}
