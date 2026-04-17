import products from './data.js?v=2';

// --- DOM Elements ---
const nav = document.getElementById('navbar');
const featuredGrid = document.getElementById('featured-products');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    // Load featured products if we are on the home page
    if (featuredGrid) {
        renderFeaturedProducts();
    }
    
    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
             navLinks.classList.toggle('active');
             const icon = mobileToggle.querySelector('i');
             if(icon.classList.contains('fa-bars')) {
                 icon.classList.replace('fa-bars', 'fa-xmark');
             } else {
                 icon.classList.replace('fa-xmark', 'fa-bars');
             }
        });
    }

    // Check for category / search filter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryFilter = urlParams.get('category');
    const searchQuery    = urlParams.get('search');
    const productsGrid   = document.getElementById('products-grid');

    if (productsGrid) {
        if (searchQuery) {
            const inlineInput = document.getElementById('search-input');
            if (inlineInput) inlineInput.value = searchQuery;
            filterProducts(searchQuery, true);
        } else {
            renderAllProducts(categoryFilter);
            updateFilterActiveState(categoryFilter);
        }
        
        // Live filtering via buttons
        const filterBtns = document.querySelectorAll('.filters .btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const url = new URL(btn.href, window.location.origin);
                const category = url.searchParams.get('category');
                
                e.preventDefault();
                window.history.pushState({}, '', btn.href);
                renderAllProducts(category);
                updateFilterActiveState(category);
                
                const inlineInput = document.getElementById('search-input');
                if (inlineInput) inlineInput.value = '';
            });
        });
    }

    // ----- Products page inline search -----
    const searchInput = document.getElementById('search-input');
    const searchSuggestions = document.getElementById('search-suggestions');

    if (searchInput && searchSuggestions) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            filterProducts(query);
            
            if (query.length === 0) { 
                searchSuggestions.style.display = 'none'; 
                return; 
            }

            const matchedProducts = products.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            ).slice(0, 5);

            if (matchedProducts.length > 0) {
                searchSuggestions.innerHTML = matchedProducts.map(p => `
                    <a href="product-details.html?id=${p.id}" class="suggestion-item">
                        <img src="${p.image}" loading="lazy" class="suggestion-img" alt="${p.name}">
                        <div class="suggestion-info"><h4>${p.name}</h4><p>${p.category} - $${p.price}</p></div>
                    </a>`).join('');
                searchSuggestions.style.display = 'block';
            } else {
                searchSuggestions.innerHTML = `<div class="suggestion-item"><div class="suggestion-info"><p>No products found.</p></div></div>`;
                searchSuggestions.style.display = 'block';
            }
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-box')) searchSuggestions.style.display = 'none';
        });

        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim().length > 0)
                searchSuggestions.style.display = 'block';
        });
    }

    // ----- Global Search Overlay -----
    const searchOverlay   = document.getElementById('search-overlay');
    const searchToggleBtn = document.getElementById('search-toggle');
    const searchCloseBtn  = document.getElementById('search-close');
    const overlayInput    = document.getElementById('overlay-search-input');
    const overlayResults  = document.getElementById('overlay-results');

    if (searchToggleBtn) searchToggleBtn.addEventListener('click', () => {
        searchOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        setTimeout(() => overlayInput && overlayInput.focus(), 50);
    });

    if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearchOverlay);

    function closeSearchOverlay() {
        if (!searchOverlay) return;
        searchOverlay.classList.remove('open');
        document.body.style.overflow = '';
        if (overlayInput) overlayInput.value = '';
        if (overlayResults) overlayResults.innerHTML = '';
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSearchOverlay();
    });

    if (searchOverlay) {
        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) closeSearchOverlay();
        });
    }

    if (overlayInput && overlayResults) {
        overlayInput.addEventListener('input', () => {
            const query = overlayInput.value.toLowerCase().trim();
            if (query.length < 1) { 
                overlayResults.innerHTML = ''; 
                return; 
            }

            const matched = products.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            ).slice(0, 6);

            if (matched.length > 0) {
                overlayResults.innerHTML = matched.map(p => `
                    <a href="product-details.html?id=${p.id}" class="overlay-result-item">
                        <img src="${p.image}" loading="lazy" alt="${p.name}">
                        <div class="overlay-result-info">
                            <h4>${p.name}</h4>
                            <p>${p.category} &mdash; $${p.price}</p>
                        </div>
                    </a>`).join('');
            } else {
                overlayResults.innerHTML = `<p class="overlay-no-results">No products matched "<strong>${overlayInput.value}</strong>".</p>`;
            }
        });

        overlayInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && overlayInput.value.trim()) {
                window.location.href = `products.html?search=${encodeURIComponent(overlayInput.value.trim())}`;
            }
        });
    }

    // --- Featured Products Filtering ---
    const featuredFilterBtns = document.querySelectorAll('[data-featured-cat]');
    featuredFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.featuredCat;
            renderFeaturedProducts(cat === 'all' ? null : cat);
            
            featuredFilterBtns.forEach(b => {
                b.classList.remove('btn-primary');
                b.classList.add('btn-outline');
            });
            btn.classList.add('btn-primary');
            btn.classList.remove('btn-outline');
        });
    });

    initScrollReveal();
});

// --- Navbar Effects ---
window.addEventListener('scroll', () => {
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }
});

// --- Product Rendering ---
function renderFeaturedProducts(filter = null) {
    if (!featuredGrid) return;
    let featuredItems = products.filter(p => p.featured);
    
    if (filter) {
        featuredItems = featuredItems.filter(p => p.category.toLowerCase() === filter.toLowerCase());
    }
    
    featuredItems = featuredItems.slice(0, 4);
    featuredGrid.innerHTML = featuredItems.map(product => createProductCard(product)).join('');
}

function renderAllProducts(filter = null) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    let filteredProducts = products;
    
    if (filter) {
        filteredProducts = products.filter(p => p.category.toLowerCase() === filter.toLowerCase());
        document.getElementById('category-title').textContent = filter;
    } else {
        document.getElementById('category-title').textContent = 'All';
    }

    productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

function filterProducts(query, isInitial = false) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    const q = query.toLowerCase().trim();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
    productsGrid.innerHTML = filtered.map(p => createProductCard(p)).join('');
    
    if (!isInitial) {
         updateFilterActiveState('___NONE___'); 
         document.getElementById('category-title').textContent = query ? `Results for "${query}"` : 'All';
    }
}

function updateFilterActiveState(activeCategory) {
    const filterBtns = document.querySelectorAll('.filters .btn');
    filterBtns.forEach(btn => {
        const url = new URL(btn.href, window.location.origin);
        const cat = url.searchParams.get('category');
        if ((!activeCategory && !cat) || (activeCategory && cat && cat.toLowerCase() === activeCategory.toLowerCase())) {
            btn.classList.add('btn-primary');
            btn.classList.remove('btn-outline');
        } else {
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-outline');
        }
    });
}

function createProductCard(product) {
    return `
        <div class="product-card">
            <a href="product-details.html?id=${product.id}">
                <div class="product-img">
                    <img src="${product.image}" loading="lazy" alt="${product.name}">
                </div>
            </a>
            <div class="product-info">
                <a href="product-details.html?id=${product.id}">
                    <h3>${product.name}</h3>
                </a>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 10px;">${product.category}</p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span class="product-price">$${product.price}</span>
                    <button class="btn-add-cart" data-id="${product.id}" aria-label="Add to cart">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// --- Cart Functionality ---
export function updateCartCount() {
    const cartCountEl = document.getElementById('cart-count');
    if (!cartCountEl) return;
    const cart = JSON.parse(localStorage.getItem('zia-cart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountEl.textContent = totalItems;
}

export function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('zia-cart')) || [];
    const product = products.find(p => p.id === productId);
    
    if (!product) return;

    const existingIndex = cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('zia-cart', JSON.stringify(cart));
    updateCartCount();
}

// Global click listener for "Add to Cart" buttons
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-add-cart');
    if (btn) {
        const id = parseInt(btn.dataset.id);
        addToCart(id);
        
        // Visual feedback
        const icon = btn.querySelector('i');
        const originalClass = icon.className;
        icon.className = 'fa-solid fa-check';
        btn.classList.add('added');
        
        setTimeout(() => {
            icon.className = originalClass;
            btn.classList.remove('added');
        }, 1500);
    }
});

// --- Animations ---
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.cat-card, .product-card, .section-title');
    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}
