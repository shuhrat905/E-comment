// Данные продуктов
const products = [
    {
        id: 1,
        name: 'HAVIT HV-G92 Gamepad',
        price: 120,
        originalPrice: 160,
        discount: -40,
        rating: 5,
        reviews: 88,
        image: 'image.png'
    },
    {
        id: 2,
        name: 'AK-900 Wired Keyboard',
        price: 960,
        originalPrice: 1160,
        discount: -35,
        rating: 4,
        reviews: 75,
        image: 'image copy.png'
    },
    {
        id: 3,
        name: 'IPS LCD Gaming Monitor',
        price: 370,
        originalPrice: 400,
        discount: -30,
        rating: 5,
        reviews: 99,
        image: 'image copy 2.png'
    },
    {
        id: 4,
        name: 'S-Series Comfort Chair',
        price: 375,
        originalPrice: 400,
        discount: -25,
        rating: 4.5,
        reviews: 99,
        image: 'image copy 3.png'
    },
    {
        id: 5,
        name: 'S-Series Comfort Chair',
        price: 375,
        originalPrice: 400,
        discount: -25,
        rating: 4.5,
        reviews: 99,
        image: 'image copy 3.png'
    }
];

// Данные категорий
const categories = [
    { id: 1, name: 'Phones', icon: '📱' },
    { id: 2, name: 'Computers', icon: '🖥️' },
    { id: 3, name: 'SmartWatch', icon: '⌚' },
    { id: 4, name: 'Camera', icon: '📷' },
    { id: 5, name: 'HeadPhones', icon: '🎧' },
    { id: 6, name: 'Gaming', icon: '🎮' }
];

// Данные Best Selling продуктов
const bestSellingProducts = [
    {
        id: 1,
        name: 'The north coat',
        price: 260,
        originalPrice: 360,
        rating: 5,
        reviews: 88,
        image: 'image copy 4.png'
    },
    {
        id: 2,
        name: 'Gucci duffle bag',
        price: 960,
        originalPrice: 1160,
        rating: 4.5,
        reviews: 88,
        image: 'image copy 5.png'
    },
    {
        id: 3,
        name: 'RGB liquid CPU Cooler',
        price: 160,
        originalPrice: 170,
        rating: 4.5,
        reviews: 88,
        image: 'image copy 6.png'
    },
    {
        id: 4,
        name: 'Small BookSelf',
        price: 360,
        originalPrice: null,
        rating: 5,
        reviews: 88,
        image: 'image copy 7.png'
    }
];

// Данные Explore продуктов
const exploreProducts = [
    {
        id: 1,
        name: 'JBL Boombox 2',
        price: 100,
        rating: 3,
        reviews: 35,
        colors: ['red', 'brown'],
        image: 'image copy 8.png'
    },
    {
        id: 2,
        name: 'CANON EOS DSLR Camera',
        price: 360,
        rating: 4,
        reviews: 88,
        colors: ['black'],
        image: 'image copy 9.png'
    },
    {
        id: 3,
        name: 'ASUS FHD Gaming Laptop',
        price: 700,
        rating: 5,
        reviews: 325,
        colors: ['black'],
        image: 'image copy 10.png'
    },
    {
        id: 4,
        name: 'Curology Product Set',
        price: 500,
        rating: 4,
        reviews: 145,
        colors: ['purple'],
        image: 'image copy 11.png'
    },
    {
        id: 5,
        name: 'Kids Electric Car',
        price: 960,
        rating: 4.5,
        reviews: 65,
        colors: ['red', 'pink'],
        image: 'image copy 12.png'
    },
    {
        id: 6,
        name: 'Jr. Zoom Soccer Cleats',
        price: 1160,
        rating: 5,
        reviews: 35,
        colors: ['yellow'],
        image: 'image copy 13.png'
    },
    {
        id: 7,
        name: 'GP11 Shooter USB Gamepad',
        price: 660,
        rating: 4.5,
        reviews: 55,
        colors: ['black'],
        image: 'image copy 14.png'
    },
    {
        id: 8,
        name: 'Quilted Satin Jacket',
        price: 660,
        rating: 4.5,
        reviews: 55,
        colors: ['green'],
        image: 'image copy 15.png'
    }
];

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderCategories();
    renderBestSellingProducts();
    renderExploreProducts();
    initTimer();
    initPromoTimer();
    initCarouselControls();
    initCategoriesControls();
});

// Рендер продуктов
function renderProducts() {
    const container = document.getElementById('productsScroll');
    
    products.forEach(product => {
        const card = createProductCard(product);
        container.appendChild(card);
    });
}

// Создание карточки продукта
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const starsHTML = createStarsHTML(product.rating);
    
    card.innerHTML = `
        <div class="product-image-wrapper">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="discount-badge">${product.discount}%</div>
            <div class="product-actions">
                <button class="action-btn" title="Add to Wishlist">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
                <button class="action-btn" title="Quick View">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                    </svg>
                </button>
            </div>
            <button class="add-to-cart-btn">Add To Cart</button>
        </div>
        
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            
            <div class="product-price">
                <span class="price-current">$${product.price}</span>
                <span class="price-original">$${product.originalPrice}</span>
            </div>
            
            <div class="product-rating">
                <div class="stars">
                    ${starsHTML}
                </div>
                <span class="review-count">(${product.reviews})</span>
            </div>
        </div>
    `;
    
    return card;
}

// Создание звезд рейтинга
function createStarsHTML(rating) {
    let html = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    // Полные звезды
    for (let i = 0; i < fullStars; i++) {
        html += `<svg class="star" viewBox="0 0 24 24" fill="#FFAD33">
            <polygon points="12 2 15.09 10.26 24 10.5 17.55 16.16 19.98 24.5 12 18.92 4.02 24.5 6.45 16.16 0 10.5 8.91 10.26"/>
        </svg>`;
    }
    
    // Половинчатая звезда
    if (hasHalfStar) {
        html += `<svg class="star half" viewBox="0 0 24 24" fill="#FFAD33">
            <defs>
                <linearGradient id="halfGrad" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="50%" style="stop-color:#FFAD33;stop-opacity:1" />
                    <stop offset="50%" style="stop-color:#000000;stop-opacity:0.25" />
                </linearGradient>
            </defs>
            <polygon points="12 2 15.09 10.26 24 10.5 17.55 16.16 19.98 24.5 12 18.92 4.02 24.5 6.45 16.16 0 10.5 8.91 10.26" fill="url(#halfGrad)"/>
        </svg>`;
        // Пустые звезды
        for (let i = fullStars + 1; i < 5; i++) {
            html += `<svg class="star empty" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1" opacity="0.25">
                <polygon points="12 2 15.09 10.26 24 10.5 17.55 16.16 19.98 24.5 12 18.92 4.02 24.5 6.45 16.16 0 10.5 8.91 10.26"/>
            </svg>`;
        }
    } else {
        // Пустые звезды
        for (let i = fullStars; i < 5; i++) {
            html += `<svg class="star empty" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1" opacity="0.25">
                <polygon points="12 2 15.09 10.26 24 10.5 17.55 16.16 19.98 24.5 12 18.92 4.02 24.5 6.45 16.16 0 10.5 8.91 10.26"/>
            </svg>`;
        }
    }
    
    return html;
}

// Инициализация таймера обратного отсчета
function initTimer() {
    // Устанавливаем время окончания (через 3 дня 23 часа 19 минут 56 секунд)
    let totalSeconds = (3 * 24 * 60 * 60) + (23 * 60 * 60) + (19 * 60) + 56;
    
    function updateTimer() {
        const days = Math.floor(totalSeconds / (24 * 60 * 60));
        const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
        const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
        const seconds = totalSeconds % 60;
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        
        totalSeconds--;
        
        if (totalSeconds < 0) {
            totalSeconds = 0;
            clearInterval(timerInterval);
        }
    }
    
    updateTimer();
    const timerInterval = setInterval(updateTimer, 1000);
}

// Инициализация управления каруселью
function initCarouselControls() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const scroll = document.getElementById('productsScroll');
    
    const scrollAmount = 320; // 270px (ширина карточки) + 30px (gap) + 20px (доп. отступ)
    
    prevBtn.addEventListener('click', () => {
        scroll.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });
    
    nextBtn.addEventListener('click', () => {
        scroll.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
}

// Рендер категорий
function renderCategories() {
    const container = document.getElementById('categoriesScroll');
    
    categories.forEach(category => {
        const card = createCategoryCard(category);
        container.appendChild(card);
    });
}

// Создание карточки категории
function createCategoryCard(category) {
    const card = document.createElement('div');
    card.className = 'category-card';
    
    const iconSVG = getCategoryIcon(category.name);
    
    card.innerHTML = `
        <div class="category-icon">
            ${iconSVG}
        </div>
        <span class="category-name">${category.name}</span>
    `;
    
    return card;
}

// Получение иконки по названию категории (Bootstrap Icons)
function getCategoryIcon(categoryName) {
    const icons = {
        'Phones': '<i class="bi bi-phone" style="font-size: 32px;"></i>',
        'Computers': '<i class="bi bi-display" style="font-size: 32px;"></i>',
        'SmartWatch': '<i class="bi bi-smartwatch" style="font-size: 32px;"></i>',
        'Camera': '<i class="bi bi-camera" style="font-size: 32px;"></i>',
        'HeadPhones': '<i class="bi bi-headphones" style="font-size: 32px;"></i>',
        'Gaming': '<i class="bi bi-joystick" style="font-size: 32px;"></i>'
    };
    
    return icons[categoryName] || icons['Phones'];
}

// Инициализация управления категориями
function initCategoriesControls() {
    const prevBtn = document.querySelector('.cat-prev-btn');
    const nextBtn = document.querySelector('.cat-next-btn');
    const scroll = document.getElementById('categoriesScroll');
    
    const scrollAmount = 230; // 170px (ширина карточки) + 30px (gap) + 30px (доп. отступ)
    
    prevBtn.addEventListener('click', () => {
        scroll.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });
    
    nextBtn.addEventListener('click', () => {
        scroll.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
}

// Рендер Best Selling продуктов
function renderBestSellingProducts() {
    const container = document.getElementById('bestSellingGrid');
    
    bestSellingProducts.forEach(product => {
        const card = createBestSellingCard(product);
        container.appendChild(card);
    });
}

// Создание карточки Best Selling продукта
function createBestSellingCard(product) {
    const card = document.createElement('div');
    card.className = 'best-selling-card';
    
    const starsHTML = createStarsHTML(product.rating);
    const priceHTML = product.originalPrice 
        ? `<span class="best-selling-current">$${product.price}</span><span class="best-selling-original">$${product.originalPrice}</span>`
        : `<span class="best-selling-current">$${product.price}</span>`;
    
    card.innerHTML = `
        <div class="best-selling-image-wrapper">
            <img src="${product.image}" alt="${product.name}" class="best-selling-image">
            <div class="best-selling-actions">
                <button class="action-btn" title="Add to Wishlist">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
                <button class="action-btn" title="Quick View">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                    </svg>
                </button>
            </div>
            <button class="add-to-cart-btn">Add To Cart</button>
        </div>
        
        <div class="best-selling-info">
            <h3 class="best-selling-name">${product.name}</h3>
            
            <div class="best-selling-price">
                ${priceHTML}
            </div>
            
            <div class="product-rating">
                <div class="stars">
                    ${starsHTML}
                </div>
                <span class="review-count">(${product.reviews})</span>
            </div>
        </div>
    `;
    
    return card;
}

// Рендер Explore продуктов
function renderExploreProducts() {
    const container = document.getElementById('exploreGrid');
    
    exploreProducts.forEach(product => {
        const card = createExploreCard(product);
        container.appendChild(card);
    });
}

// Создание карточки Explore продукта
function createExploreCard(product) {
    const card = document.createElement('div');
    card.className = 'explore-card';
    
    const starsHTML = createStarsHTML(product.rating);
    const colorDotsHTML = product.colors.map(color => 
        `<div style="width: 20px; height: 20px; border-radius: 50%; background-color: ${color === 'red' ? '#EF4444' : color === 'pink' ? '#EC4899' : color === 'brown' ? '#92400E' : color === 'yellow' ? '#FBBF24' : color === 'green' ? '#22C55E' : color === 'purple' ? '#A855F7' : '#000'}; border: 2px solid #E8E8E8; cursor: pointer;"></div>`
    ).join('');
    
    card.innerHTML = `
        <div class="explore-image-wrapper">
            <img src="${product.image}" alt="${product.name}" class="explore-image">
            <div class="explore-actions">
                <button class="action-btn" title="Add to Wishlist">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
                <button class="action-btn" title="Quick View">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                    </svg>
                </button>
            </div>
            <button class="add-to-cart-btn">Add To Cart</button>
        </div>
        
        <div class="best-selling-info">
            <h3 class="best-selling-name">${product.name}</h3>
            
            <div class="best-selling-price">
                <span class="best-selling-current">$${product.price}</span>
            </div>
            
            <div style="display: flex; gap: 8px; align-items: center;">
                <div class="stars" style="gap: 4px;">
                    ${starsHTML}
                </div>
                <span class="review-count">(${product.reviews})</span>
            </div>

            <div style="display: flex; gap: 8px; margin-top: 8px;">
                ${colorDotsHTML}
            </div>
        </div>
    `;
    
    return card;
}

// Инициализация промо-таймера
function initPromoTimer() {
    let totalSeconds = (5 * 24 * 60 * 60) + (23 * 60 * 60) + (59 * 60) + 35;
    
    function updatePromoTimer() {
        const days = Math.floor(totalSeconds / (24 * 60 * 60));
        const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
        const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
        const seconds = totalSeconds % 60;
        
        document.getElementById('promoDays').textContent = String(days).padStart(2, '0');
        document.getElementById('promoHours').textContent = String(hours).padStart(2, '0');
        document.getElementById('promoMinutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('promoSeconds').textContent = String(seconds).padStart(2, '0');
        
        totalSeconds--;
        
        if (totalSeconds < 0) {
            totalSeconds = 0;
            clearInterval(promoTimerInterval);
        }
    }
    
    updatePromoTimer();
    const promoTimerInterval = setInterval(updatePromoTimer, 1000);
}

