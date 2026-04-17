import products from './data.js';
import { addToCart } from './app.js';

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) {
        window.location.href = 'products.html';
        return;
    }

    const product = products.find(p => p.id === productId);

    if (product) {
        document.title = `${product.name} | ZIA Fashion`;
        document.getElementById('p-name').textContent = product.name;
        document.getElementById('p-category').textContent = product.category;
        document.getElementById('p-price').textContent = `$${product.price}`;
        document.getElementById('p-desc').textContent = product.description;
        document.getElementById('p-image').querySelector('img').src = product.image;
        document.getElementById('p-image').querySelector('img').alt = product.name;

        // Setup Add to Cart Button for this specific page
        const addBtn = document.getElementById('add-to-cart-btn');
        addBtn.addEventListener('click', () => {
             addToCart(product.id);
             addBtn.textContent = 'Added to Cart!';
             addBtn.classList.add('btn-secondary');
             addBtn.classList.remove('btn-primary');
             setTimeout(() => {
                 addBtn.textContent = 'Add to Cart';
                 addBtn.classList.add('btn-primary');
                 addBtn.classList.remove('btn-secondary');
             }, 2000);
        });

        renderRelatedProducts(product.category, product.id);
        renderReviews(product.reviews);
        initReviewForm();
    } else {
        window.location.href = 'products.html';
    }
});

function renderRelatedProducts(category, currentId) {
    const relatedGrid = document.getElementById('related-products');
    const related = products.filter(p => p.category === category && p.id !== currentId).slice(0, 4);
    
    relatedGrid.innerHTML = related.map(product => `
        <div class="product-card">
            <a href="product-details.html?id=${product.id}">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
            </a>
            <div class="product-info">
                <a href="product-details.html?id=${product.id}">
                    <h3>${product.name}</h3>
                </a>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 10px;">${product.category}</p>
                <span class="product-price">$${product.price}</span>
            </div>
        </div>
    `).join('');
}

function renderReviews(reviews) {
    const reviewsList = document.getElementById('reviews-list');
    const noReviews = document.getElementById('no-reviews');

    if (!reviews || reviews.length === 0) {
        noReviews.style.display = 'block';
        return;
    }

    noReviews.style.display = 'none';
    reviewsList.innerHTML = reviews.map(review => `
        <div style="background: var(--bg-dark); padding: 25px; border-radius: 8px; border: 1px solid var(--glass-border);">
            <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                <span style="font-weight: 700;">${review.user}</span>
                <span style="color: var(--text-muted); font-size: 0.8rem;">${review.date}</span>
            </div>
            <div style="color: var(--primary); margin-bottom: 10px;">
                ${Array(5).fill(0).map((_, i) => `<i class="fa-${i < review.rating ? 'solid' : 'regular'} fa-star"></i>`).join('')}
            </div>
            <p style="color: var(--text-muted); line-height: 1.6;">"${review.comment}"</p>
        </div>
    `).join('');
}

function initReviewForm() {
    const stars = document.querySelectorAll('#star-input i');
    let currentRating = 0;

    stars.forEach(star => {
        star.addEventListener('click', (e) => {
            currentRating = parseInt(e.target.dataset.rating);
            updateStarUI(currentRating);
        });
        
        star.addEventListener('mouseover', (e) => {
            const hoverRating = parseInt(e.target.dataset.rating);
            updateStarUI(hoverRating);
        });

        star.addEventListener('mouseleave', () => {
            updateStarUI(currentRating);
        });
    });

    function updateStarUI(rating) {
        stars.forEach((s, i) => {
            if (i < rating) {
                s.classList.replace('fa-regular', 'fa-solid');
            } else {
                s.classList.replace('fa-solid', 'fa-regular');
            }
        });
    }

    const form = document.getElementById('review-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your review! (This is a dummy store, so your review won\'t be saved to a database).');
        form.reset();
        currentRating = 0;
        updateStarUI(0);
    });
}
