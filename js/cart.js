// Логика для страницы корзины

// Загрузка корзины
function loadCart() {
    const cartContainer = document.getElementById('cart-container');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!cartContainer) return;
    
    displayCart();
    
    // Обработчик для оформления заказа
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
}

// Отображение корзины
function displayCart() {
    const cartContainer = document.getElementById('cart-container');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Ваша корзина пуста</h3>
                <p>Добавьте что-нибудь из меню, чтобы сделать заказ</p>
                <a href="menu.html" class="cta-button">Перейти в меню</a>
            </div>
        `;
        updateCartSummary(0, 0);
        return;
    }
    
    // Очищаем контейнер
    cartContainer.innerHTML = '';
    
    // Добавляем каждый товар
    cart.forEach(item => {
        const cartItem = createCartItemElement(item);
        cartContainer.appendChild(cartItem);
    });
    
    // Обновляем итоговую сумму
    updateCartSummary();
}

// Создание элемента корзины
function createCartItemElement(item) {
    const totalPrice = item.price * item.quantity;
    
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
        <img src="../images/${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
            <h4>${item.name}</h4>
            <p>${window.utils.formatPrice(item.price)} × ${item.quantity} = ${window.utils.formatPrice(totalPrice)}</p>
            <div class="cooking-time">
                <i class="fas fa-clock"></i>
                <span>${item.time} мин</span>
            </div>
        </div>
        <div class="cart-item-controls">
            <button class="quantity-btn decrease" data-id="${item.id}">-</button>
            <span class="item-quantity">${item.quantity}</span>
            <button class="quantity-btn increase" data-id="${item.id}">+</button>
            <button class="remove-item" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    // Обработчики для кнопок
    const decreaseBtn = div.querySelector('.decrease');
    const increaseBtn = div.querySelector('.increase');
    const removeBtn = div.querySelector('.remove-item');
    
    decreaseBtn.addEventListener('click', () => updateQuantity(item.id, -1));
    increaseBtn.addEventListener('click', () => updateQuantity(item.id, 1));
    removeBtn.addEventListener('click', () => removeFromCart(item.id));
    
    return div;
}

// Обновление количества товара
function updateQuantity(itemId, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const itemIndex = cart.findIndex(item => item.id === itemId);
    
    if (itemIndex === -1) return;
    
    cart[itemIndex].quantity += change;
    
    // Если количество стало 0 или меньше, удаляем товар
    if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1);
        window.utils.showNotification('Товар удален из корзины');
    }
    
    // Сохраняем корзину
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Обновляем отображение
    displayCart();
    window.utils.updateCartCount();
}

// Удаление товара из корзины
function removeFromCart(itemId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== itemId);
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    displayCart();
    window.utils.updateCartCount();
    
    window.utils.showNotification('Товар удален из корзины');
}

// Обновление итоговой суммы
function updateCartSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const subtotalElement = document.getElementById('cart-subtotal');
    const deliveryCostElement = document.getElementById('delivery-cost');
    const totalElement = document.getElementById('cart-total');
    const cookingTimeElement = document.getElementById('total-cooking-time');
    
    if (cart.length === 0) {
        if (subtotalElement) subtotalElement.textContent = '0 ₽';
        if (deliveryCostElement) deliveryCostElement.textContent = '0 ₽';
        if (totalElement) totalElement.textContent = '0 ₽';
        if (cookingTimeElement) cookingTimeElement.textContent = '0 мин';
        return;
    }
    
    // Подсчет суммы
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderType = localStorage.getItem('orderType') || 'delivery';
    
    // Стоимость доставки
    const deliveryCost = orderType === 'delivery' ? (subtotal > 1000 ? 0 : 200) : 0;
    const total = subtotal + deliveryCost;
    
    // Время приготовления (максимальное время среди блюд)
    const maxCookingTime = Math.max(...cart.map(item => item.time));
    const totalCookingTime = orderType === 'delivery' ? maxCookingTime + 30 : maxCookingTime;
    
    // Обновляем элементы
    if (subtotalElement) subtotalElement.textContent = window.utils.formatPrice(subtotal);
    if (deliveryCostElement) deliveryCostElement.textContent = window.utils.formatPrice(deliveryCost);
    if (totalElement) totalElement.textContent = window.utils.formatPrice(total);
    if (cookingTimeElement) cookingTimeElement.textContent = window.utils.formatTime(totalCookingTime);
}

// Оформление заказа
function checkout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        window.utils.showNotification('Добавьте товары в корзину перед оформлением заказа', 'error');
        return;
    }
    
    const orderType = localStorage.getItem('orderType') || 'delivery';
    const tableNumber = orderType === 'restaurant' ? document.getElementById('table-number').value : null;
    
    // Создание заказа
    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: cart,
        status: 'processing',
        orderType: orderType,
        tableNumber: tableNumber,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 
               (orderType === 'delivery' ? (cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) > 1000 ? 0 : 200) : 0)
    };
    
    // Сохранение заказа
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Очистка корзины
    localStorage.removeItem('cart');
    
    // Обновление интерфейса
    displayCart();
    window.utils.updateCartCount();
    
    // Показываем сообщение об успехе
    window.utils.showNotification('Заказ успешно оформлен! Номер заказа: #' + order.id, 'success');
    
    // Перенаправляем на страницу отслеживания через 2 секунды
    setTimeout(() => {
        window.location.href = 'tracking.html';
    }, 2000);
}

// Экспорт функций
window.loadCart = loadCart;
window.updateCartSummary = updateCartSummary;