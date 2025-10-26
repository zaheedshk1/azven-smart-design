
// Hero Slider
let slideIndex = 0;
showSlides();

function showSlides() {
    let i;
    let slides = document.getElementsByClassName("slide");
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}
    slides[slideIndex-1].style.display = "block";
    setTimeout(showSlides, 5000); // Change image every 5 seconds
}

function initializeProductCards() {
    // Product Card Web Component
    class ProductCard extends HTMLElement {
        constructor() {
            super();
            this.attachShadow({ mode: 'open' });
        }

        connectedCallback() {
            const template = document.createElement('template');
            template.innerHTML = `
                <style>
                    .product-card {
                        background: #fff;
                        border-radius: 12px;
                        box-shadow: 0 8px 30px rgba(0,0,0,0.12);
                        transition: all 0.3s cubic-bezier(.25,.8,.25,1);
                        position: relative;
                        cursor: pointer;
                        height: 400px;
                        display: flex;
                        flex-direction: column;
                        overflow: hidden;
                    }
                    .product-card:hover {
                        transform: translateY(-5px);
                        box-shadow: 0 12px 28px rgba(0,0,0,0.25), 0 10px 10px rgba(0,0,0,0.22);
                    }
                    .product-image-container {
                        width: 100%;
                        height: 240px;
                        position: relative;
                    }
                    .product-image {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        transition: transform 0.3s ease;
                    }
                    .product-card:hover .product-image {
                        transform: scale(1.1);
                    }
                    .product-info {
                        padding: 15px;
                        flex-grow: 1;
                        display: flex;
                        flex-direction: column;
                        justify-content: space-between;
                        background: #fff;
                    }
                    .product-name {
                        font-size: 1.1rem;
                        font-weight: 600;
                        margin: 0;
                        color: #131921;
                    }
                    .product-vendor {
                        font-size: 0.9rem;
                        color: #555;
                        margin-top: 4px;
                    }
                    .price-container {
                        display: flex;
                        align-items: baseline;
                        gap: 10px;
                        margin-top: 10px;
                    }
                    .discounted-price {
                        font-size: 1.4rem;
                        font-weight: 700;
                        color: #B12704;
                    }
                    .original-price {
                        font-size: 1rem;
                        color: #555;
                        text-decoration: line-through;
                    }
                    .sponsored-banner {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100px;
                        height: 100px;
                        z-index: 3;
                    }
                    .sponsored-banner::before {
                        content: "Sponsored";
                        position: absolute;
                        width: 150px;
                        height: 30px;
                        background-color: #FFC72C;
                        color: #131921;
                        font-weight: bold;
                        font-size: 14px;
                        text-align: center;
                        line-height: 30px;
                        transform: rotate(-45deg) translate(-38px, -15px);
                        box-shadow: 0 2px 4px rgba(0,0,0,0.2);
                    }
                    .discount-badge {
                        position: absolute;
                        top: 12px;
                        right: 12px;
                        background-color: #e53935;
                        color: white;
                        padding: 8px 12px;
                        border-radius: 20px;
                        font-size: 1rem;
                        font-weight: 700;
                        z-index: 3;
                    }
                </style>
                <div class="product-card" id="card">
                    <div class="product-image-container">
                        ${this.hasAttribute('sponsored') ? `<div class="sponsored-banner"></div>` : ''}
                        <img class="product-image" src="${this.getAttribute('image')}" alt="${this.getAttribute('name')}">
                        ${this.hasAttribute('discountAmount') ? `<div class="discount-badge">-${this.getAttribute('discountAmount')}%</div>` : ''}
                    </div>
                    <div class="product-info">
                        <div>
                            <h3 class="product-name">${this.getAttribute('name')}</h3>
                            <p class="product-vendor">by ${this.getAttribute('vendor')}</p>
                        </div>
                        <div class="price-container">
                            <span class="discounted-price">₹${this.getAttribute('discountedPrice')}</span>
                            <span class="original-price">₹${this.getAttribute('originalPrice')}</span>
                        </div>
                    </div>
                </div>
            `;
            this.shadowRoot.appendChild(template.content.cloneNode(true));

            this.shadowRoot.getElementById('card').addEventListener('click', () => {
                window.location.href = `product.html?name=${encodeURIComponent(this.getAttribute('name'))}&price=${encodeURIComponent(this.getAttribute('discountedPrice'))}&image=${encodeURIComponent(this.getAttribute('image'))}`;
            });
        }
    }
    customElements.define('product-card', ProductCard);

    const products = [
        {
            name: "Premium Emulsion Paint",
            vendor: "ColorCraft",
            originalPrice: "120.00",
            discountedPrice: "96.00",
            discountAmount: "20",
            image: "images/premium_emulsion_paint.jpg",
            sponsored: true
        },
        {
            name: "Smart Wardrobe System",
            vendor: "UrbanFlex",
            originalPrice: "850.00",
            discountedPrice: "765.00",
            discountAmount: "10",
            image: "images/smart_wardrobe_system.jpg"
        },
        {
            name: "Italian Marble Flooring",
            vendor: "Verona Tiles",
            originalPrice: "300.00",
            discountedPrice: "225.00",
            discountAmount: "25",
            image: "images/italian_marble_flooring.jpg"
        },
        {
            name: "LED Strip Lighting Kit",
            vendor: "GlowUp",
            originalPrice: "50.00",
            discountedPrice: "37.50",
            discountAmount: "25",
            image: "images/led_strip_lighting_kit.jpg"
        },
        {
            name: "Designer Sofa Set",
            vendor: "Home Decor Inc.",
            originalPrice: "450.00",
            discountedPrice: "360.00",
            discountAmount: "20",
            image: "images/designer_sofa_set.jpg",
            sponsored: true
        },
        {
            name: "Handcrafted Vases",
            vendor: "Artisan Pots",
            originalPrice: "120.00",
            discountedPrice: "90.00",
            discountAmount: "25",
            image: "images/handcrafted_vases.jpg"
        },
        {
            name: "Velvet Curtains",
            vendor: "Elegant Drapes",
            originalPrice: "200.00",
            discountedPrice: "150.00",
            discountAmount: "25",
            image: "images/velvet_curtains.jpg"
        },
        {
            name: "Wicker Patio Set",
            vendor: "Outdoor Living",
            originalPrice: "600.00",
            discountedPrice: "480.00",
            discountAmount: "20",
            image: "images/wicker_patio_set.jpg"
        },
        {
            name: "Oak Wood Dining Table",
            vendor: "Modern Furniture Co.",
            originalPrice: "750.00",
            discountedPrice: "600.00",
            discountAmount: "20",
            image: "images/oak_wood_dining_table.jpg",
            sponsored: true
        },
        {
            name: "Modular Kitchen",
            vendor: "KitchenCraft",
            originalPrice: "1500.00",
            discountedPrice: "1200.00",
            discountAmount: "20",
            image: "images/modular_kitchen.jpg",
            sponsored: true
        }
    ];

    const productGrid = document.querySelector('.product-grid');
    products.forEach(product => {
        const productCard = document.createElement('product-card');
        productCard.setAttribute('name', product.name);
        productCard.setAttribute('vendor', product.vendor);
        productCard.setAttribute('originalPrice', product.originalPrice);
        productCard.setAttribute('discountedPrice', product.discountedPrice);
        productCard.setAttribute('discountAmount', product.discountAmount);
        productCard.setAttribute('image', product.image);
        if (product.discountAmount) {
            productCard.setAttribute('sponsored', '');
        }
        productGrid.appendChild(productCard);
    });
}

function initializeCategoryInteraction() {
    const categoryItems = document.querySelectorAll('.category-item');
    const categoryImage = document.getElementById('category-image');

    if (categoryImage && categoryItems.length > 0) {
        categoryItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                const newImage = item.dataset.image;
                const categoryId = item.dataset.categoryId;
                
                categoryImage.style.opacity = 0;

                setTimeout(() => {
                    categoryImage.src = newImage;
                    categoryImage.dataset.categoryDisplay = categoryId;
                    categoryImage.style.opacity = 1;
                }, 400);

                categoryItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
            });
        });
    }
}

function matchCategoryHeight() {
    const categoryList = document.querySelector('.category-list');
    const categoryImageDisplay = document.querySelector('.category-image-display');

    if (categoryList && categoryImageDisplay) {
        // Reset height to allow natural calculation in case of window resize
        categoryImageDisplay.style.height = 'auto';
        const listHeight = categoryList.offsetHeight;
        categoryImageDisplay.style.height = `${listHeight}px`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initializeProductCards();
    initializeCategoryInteraction();
});

// Run the height matching logic after everything has loaded
window.addEventListener('load', () => {
    matchCategoryHeight();
});

// Also run on window resize to handle responsive changes
window.addEventListener('resize', () => {
    matchCategoryHeight();
});
