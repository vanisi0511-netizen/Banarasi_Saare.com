/* ================================================
   BanarasiSaare.com - Main JavaScript
   ================================================ */

// Cart functionality
let cart = [];
let cartCount = 0;

// Product data (sample products)
const products = [
    {
        id: 1,
        name: "Royal Banarasi Silk Saree",
        category: "Bridal Collection",
        price: 15999,
        originalPrice: 19999,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600",
        rating: 4.8,
        reviews: 124,
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Katan Silk Banarasi Saree",
        category: "Silk Collection",
        price: 12999,
        originalPrice: 15999,
        image: "https://images.unsplash.com/photo-1583391727512-5f60e06bf6b4?w=600",
        rating: 4.7,
        reviews: 89,
        badge: "New"
    },
    {
        id: 3,
        name: "Organza Banarasi Saree",
        category: "Festive Wear",
        price: 18999,
        originalPrice: 22999,
        image: "https://images.unsplash.com/photo-1595039838779-f3780873afdd?w=600",
        rating: 4.9,
        reviews: 156,
        badge: "Premium"
    },
    {
        id: 4,
        name: "Georgette Banarasi Saree",
        category: "Daily Wear",
        price: 8999,
        originalPrice: 11999,
        image: "https://images.unsplash.com/photo-1613909207039-6b173b755cc1?w=600",
        rating: 4.6,
        reviews: 78,
        badge: "Trending"
    },
    {
        id: 5,
        name: "Tussar Silk Banarasi Saree",
        category: "Silk Collection",
        price: 14599,
        originalPrice: 17999,
        image: "https://images.unsplash.com/photo-1609297590758-2a5b1eb9a9c3?w=600",
        rating: 4.8,
        reviews: 112,
        badge: ""
    },
    {
        id: 6,
        name: "Chiffon Banarasi Saree",
        category: "Daily Wear",
        price: 7999,
        originalPrice: 9999,
        image: "https://images.unsplash.com/photo-1583912268183-eb4838cc9a38?w=600",
        rating: 4.5,
        reviews: 65,
        badge: ""
    },
    {
        id: 7,
        name: "Bridal Red Banarasi Saree",
        category: "Bridal Collection",
        price: 24999,
        originalPrice: 29999,
        image: "https://images.unsplash.com/photo-1616166330003-8e10464618a3?w=600",
        rating: 5.0,
        reviews: 203,
        badge: "Exclusive"
    },
    {
        id: 8,
        name: "Golden Work Banarasi Saree",
        category: "Festive Wear",
        price: 16999,
        originalPrice: 20999,
        image: "https://images.unsplash.com/photo-1613909207039-6b173b755cc1?w=600",
        rating: 4.7,
        reviews: 91,
        badge: "Popular"
    }
];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize cart from localStorage
    loadCart();
    
    // Update cart count display
    updateCartCount();
    
    // Initialize mobile menu toggle
    initMobileMenu();
    
    // Initialize quantity selectors
    initQuantitySelectors();
    
    // Initialize product actions
    initProductActions();
    
    // Initialize newsletter form
    initNewsletterForm();
    
    // Initialize contact form
    initContactForm();
});

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('banarasiCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('banarasiCart', JSON.stringify(cart));
}

// Update cart count display
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = cartCount;
    });
}

// Add to cart
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    cartCount += quantity;
    saveCart();
    updateCartCount();
    
    // Show success message
    showNotification(`${product.name} added to cart!`);
}

// Remove from cart
function removeFromCart(productId) {
    const index = cart.findIndex(item => item.id === productId);
    if (index > -1) {
        cartCount -= cart[index].quantity;
        cart.splice(index, 1);
        saveCart();
        updateCartCount();
    }
}

// Update cart item quantity
function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        cartCount += quantity - item.quantity;
        item.quantity = quantity;
        saveCart();
        updateCartCount();
    }
}

// Mobile menu toggle
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
}

// Quantity selectors
function initQuantitySelectors() {
    const quantityBtns = document.querySelectorAll('.quantity-selector button');
    
    quantityBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            let value = parseInt(input.value);
            
            if (this.textContent === '+') {
                value++;
            } else if (this.textContent === '-' && value > 1) {
                value--;
            }
            
            input.value = value;
            
            // Trigger custom event for quantity change
            input.dispatchEvent(new Event('quantityChange'));
        });
    });
}

// Product actions (add to cart, wishlist, quick view)
function initProductActions() {
    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            addToCart(productId);
        });
    });
    
    // Wishlist buttons
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.toggle('active');
            if (this.classList.contains('active')) {
                showNotification('Added to wishlist!');
            } else {
                showNotification('Removed from wishlist');
            }
        });
    });
    
    // Quick view buttons
    const quickViewBtns = document.querySelectorAll('.quick-view-btn');
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            showQuickView(productId);
        });
    });
}

// Newsletter form
function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input').value;
            if (email) {
                showNotification('Thank you for subscribing!');
                this.reset();
            }
        });
    }
}

// Contact form
function initContactForm() {
    const form = document.querySelector('.contact-form form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">✓</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #8B0000, #6B0000);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .nav-menu.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        padding: 20px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }
`;
document.head.appendChild(style);

// Quick view modal (placeholder)
function showQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // For demo purposes, just show notification
    showNotification(`Quick view: ${product.name}`);
}

// Filter products
function filterProducts(category, priceRange) {
    let filtered = [...products];
    
    if (category && category !== 'all') {
        filtered = filtered.filter(p => p.category.toLowerCase().includes(category.toLowerCase()));
    }
    
    if (priceRange) {
        const [min, max] = priceRange.split('-').map(Number);
        filtered = filtered.filter(p => p.price >= min && p.price <= max);
    }
    
    return filtered;
}

// Sort products
function sortProducts(productsArray, sortBy) {
    const sorted = [...productsArray];
    
    switch(sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            // For demo, just reverse
            sorted.reverse();
            break;
    }
    
    return sorted;
}

// Export functions for use in HTML
window.BanarasiSaare = {
    addToCart,
    removeFromCart,
    updateCartQuantity,
    filterProducts,
    sortProducts,
    products
};
