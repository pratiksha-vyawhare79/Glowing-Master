/* Shopping Cart Section */
if (document.readyState == 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
} else {
    ready();
}

function ready() {
    var addToCartButtons = document.querySelectorAll('.btn-link');
    addToCartButtons.forEach(function(button) {
        button.addEventListener('click', addToCartClicked);
    });

    document.querySelector('.btn-purchase').addEventListener('click', purchaseClicked);
}

function purchaseClicked() {
    alert('Thank you for your purchase!!!');
    var cartItems = document.querySelector('.cart-items');
    while (cartItems.hasChildNodes()) {
        cartItems.removeChild(cartItems.firstChild);
    }
    updateCartTotal();
}

function addToCartClicked(event) {
    var button = event.target;
    var shopCard = button.closest('.shop-card');
    var title = shopCard.querySelector('.card-title').innerText;
    var price = shopCard.querySelector('.span').innerText;
    var imageSrc = shopCard.querySelector('.img-cover').src;
    addItemToCart(title, price, imageSrc);
    updateCartTotal();
}

function addItemToCart(title, price, imageSrc) {
    var cartRow = document.createElement('tr');
    cartRow.classList.add('cart-row');
    var cartItems = document.querySelector('.cart-items');
    var cartItemTitles = cartItems.querySelectorAll('.cart-item-title');

    cartItemTitles.forEach(function(cartItemTitle) {
        if (cartItemTitle.innerText === title) {
            alert('This item has already been added to the cart!');
            return;
        }
    });

    var cartRowContents = `
        <td class="cart-item cart-column">
            <img class="cart-item-image" src="${imageSrc}" width="50" height="50">
            <span class="cart-item-title">${title}</span>
        </td>
        <td class="cart-price cart-column">${price}</td>
        <td class="cart-item cart-column">
            <input class="cart-quantity-input" type="number" value="1" style="width: 50px">
            <button class="btn btn-danger" type="button">Remove</button>
        </td>
    `;

    cartRow.innerHTML = cartRowContents;
    cartItems.appendChild(cartRow);

    cartRow.querySelector('.btn-danger').addEventListener('click', removeCartItem);
    cartRow.querySelector('.cart-quantity-input').addEventListener('change', quantityChanged);
}

function removeCartItem(event) {
    var buttonClicked = event.target;
    buttonClicked.parentElement.parentElement.remove();
    updateCartTotal();
}

function quantityChanged(event) {
    var input = event.target;
    if (isNaN(input.value) || input.value <= 0) {
        input.value = 1;
    }
    updateCartTotal();
}

function updateCartTotal() {
    var cartItemContainer = document.querySelector('.cart-items');
    var cartRows = cartItemContainer.querySelectorAll('.cart-row');
    var total = 0;

    cartRows.forEach(function(cartRow) {
        var priceElement = cartRow.querySelector('.cart-price');
        var quantityElement = cartRow.querySelector('.cart-quantity-input');
        var price = parseFloat(priceElement.innerText.replace('Rs. ', ''));
        var quantity = quantityElement.value;
        total += price * quantity;
    });

    total = Math.round(total * 100) / 100;
    document.querySelector('.cart-total-price').innerText = 'Rs. ' + total.toFixed(2);
}
