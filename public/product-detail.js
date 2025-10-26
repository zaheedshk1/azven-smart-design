document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productName = urlParams.get('name');
    const productPrice = urlParams.get('price');
    const productImage = urlParams.get('image');

    document.getElementById('product-name').textContent = productName;
    document.getElementById('product-price').textContent = `₹${productPrice}`;
    document.getElementById('product-image').src = productImage;
});
