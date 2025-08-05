document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartItemsList = document.getElementById('cart-items');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = button.getAttribute('data-name');
            const productPrice = button.getAttribute('data-price');

            const cartItem = document.createElement('li');
            cartItem.textContent = `${productName} - $${productPrice}`;
            cartItemsList.appendChild(cartItem);
        });
    });

    const checkoutButton = document.getElementById('checkout-btn');
    checkoutButton.addEventListener('click', function() {
        alert('Thank you for shopping with VOX Clothing! Your order has been placed.');
        // Additional checkout logic can be added here
    });
});