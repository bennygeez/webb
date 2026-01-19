// Book Haven Bookstore Functionality

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Subscribe Buttons (All Pages)
    document.querySelectorAll('.subscribe-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); 
            alert('Thank you for subscribing.');
            form.reset();
        });
    });

    // 2. Add to Cart (Gallery Page)
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            let productName = e.target.getAttribute('data-name');
            if (!productName) {
                // Fallback if attribute is missing
                productName = "Unknown Item";
            }

            // Get existing cart
            let cart = JSON.parse(sessionStorage.getItem('shoppingCart')) || [];
            cart.push(productName);
            sessionStorage.setItem('shoppingCart', JSON.stringify(cart));
            
            alert(productName + ' added to the cart.');
        });
    });

    // 3. Contact Form (About Page)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const feedback = contactForm.querySelector('textarea').value;
            const isCustomOrder = contactForm.querySelector('input[type="checkbox"]').checked;

            const contactData = {
                name: name,
                email: email,
                feedback: feedback,
                customOrder: isCustomOrder,
                date: new Date().toLocaleString()
            };

            let submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
            submissions.push(contactData);
            localStorage.setItem('contactSubmissions', JSON.stringify(submissions));

            alert('Thank you for your message.');
            contactForm.reset();
        });
    }

    // 4. View Cart Modal Logic (Gallery Page)
    const viewCartBtn = document.getElementById('view-cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const clearCartBtn = document.getElementById('modal-clear-btn');
    const processOrderBtn = document.getElementById('modal-process-btn');
    const mainClearBtn = document.getElementById('clear-cart-btn');
    const mainProcessBtn = document.getElementById('process-order-btn');

    function updateCartDisplay() {
        const cartList = document.getElementById('cart-items-list');
        const emptyMsg = document.getElementById('empty-cart-msg');
        
        cartList.innerHTML = '';
        let cart = JSON.parse(sessionStorage.getItem('shoppingCart')) || [];

        if (cart.length === 0) {
            emptyMsg.style.display = 'block';
        } else {
            emptyMsg.style.display = 'none';
            cart.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                li.style.padding = '5px 0';
                li.style.borderBottom = '1px solid #eee';
                cartList.appendChild(li);
            });
        }
    }

    if (viewCartBtn && cartModal) {
        viewCartBtn.addEventListener('click', () => {
            cartModal.style.display = 'block';
            updateCartDisplay();
        });
    }

    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', () => {
            cartModal.style.display = 'none';
        });
    }

    // Clear Cart Function
    function clearCart() {
        sessionStorage.removeItem('shoppingCart');
        alert('Cart cleared.');
        if (cartModal && cartModal.style.display === 'block') {
            updateCartDisplay();
        }
    }

    // Process Order Function
    function processOrder() {
        let cart = JSON.parse(sessionStorage.getItem('shoppingCart')) || [];
        if (cart.length === 0) {
            alert('Your cart is empty.');
        } else {
            alert('Thank you for your order.');
            sessionStorage.removeItem('shoppingCart');
            if (cartModal && cartModal.style.display === 'block') {
                updateCartDisplay();
            }
        }
    }

    if (mainClearBtn) mainClearBtn.addEventListener('click', clearCart);
    if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);
    
    if (mainProcessBtn) mainProcessBtn.addEventListener('click', processOrder);
    if (processOrderBtn) processOrderBtn.addEventListener('click', processOrder);

    // Close modal if clicking outside
    window.onclick = function(event) {
        if (event.target == cartModal) {
            cartModal.style.display = "none";
        }
    }
});