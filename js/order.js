// Общая логика заказа

// Инициализация функционала заказа
function initOrderSystem() {
    // Инициализация обработчиков для кнопок заказа
    setupOrderButtons();
    
    // Инициализация обработчиков для модальных окон
    setupOrderModals();
    
    // Проверка статуса заказов
    checkOrderStatuses();
}

// Настройка обработчиков для кнопок заказа
function setupOrderButtons() {
    // Обработчики для кнопок добавления в корзину
    document.addEventListener('click', function(e) {
        if (e.target.closest('.add-to-cart-btn')) {
            const button = e.target.closest('.add-to-cart-btn');
            const itemId = button.dataset.id;
            
            // Здесь можно добавить дополнительную логику
            // Например, анимацию добавления в корзину
            animateAddToCart(button);
        }
    });
}

// Анимация добавления в корзину
function animateAddToCart(button) {
    button.style.transform = 'scale(0.95)';
    button.style.backgroundColor = '#4CAF50';
    
    setTimeout(() => {
        button.style.transform = 'scale(1)';
        button.style.backgroundColor = '';
    }, 200);
}

// Настройка модальных окон заказа
function setupOrderModals() {
    // Обработчик для закрытия модальных окон по клавише Esc
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.getElementById('item-modal');
            if (modal && !modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
            }
        }
    });
}

// Проверка статусов заказов
function checkOrderStatuses() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    // Автоматическое обновление статусов (для демонстрации)
    orders.forEach((order, index) => {
        if (order.status === 'processing') {
            // Через 5 минут меняем статус на "готовится"
            const orderTime = new Date(order.date).getTime();
            const currentTime = Date.now();
            const fiveMinutes = 5 * 60 * 1000;
            
            if (currentTime - orderTime > fiveMinutes && order.status === 'processing') {
                orders[index].status = 'cooking';
                localStorage.setItem('orders', JSON.stringify(orders));
            }
        }
        
        if (order.status === 'cooking') {
            // Через 10 минут меняем статус на "готов"
            const orderTime = new Date(order.date).getTime();
            const currentTime = Date.now();
            const tenMinutes = 10 * 60 * 1000;
            
            if (currentTime - orderTime > tenMinutes && order.status === 'cooking') {
                orders[index].status = 'ready';
                localStorage.setItem('orders', JSON.stringify(orders));
            }
        }
        
        if (order.status === 'ready') {
            // Через 5 минут меняем статус на "доставляется" (если доставка)
            const orderTime = new Date(order.date).getTime();
            const currentTime = Date.now();
            const fifteenMinutes = 15 * 60 * 1000;
            
            if (order.orderType === 'delivery' && currentTime - orderTime > fifteenMinutes && order.status === 'ready') {
                orders[index].status = 'delivering';
                localStorage.setItem('orders', JSON.stringify(orders));
            }
        }
        
        if (order.status === 'delivering') {
            // Через 10 минут меняем статус на "доставлен"
            const orderTime = new Date(order.date).getTime();
            const currentTime = Date.now();
            const twentyFiveMinutes = 25 * 60 * 1000;
            
            if (currentTime - orderTime > twentyFiveMinutes && order.status === 'delivering') {
                orders[index].status = 'delivered';
                localStorage.setItem('orders', JSON.stringify(orders));
            }
        }
    });
}

// Получение текста статуса
function getStatusText(status) {
    const statuses = {
        'processing': 'Обрабатывается',
        'cooking': 'Готовится',
        'ready': 'Готов к выдаче',
        'delivering': 'Доставляется',
        'delivered': 'Доставлен',
        'cancelled': 'Отменен'
    };
    
    return statuses[status] || 'Неизвестный статус';
}

// Получение цвета статуса
function getStatusColor(status) {
    const colors = {
        'processing': '#ff9800',
        'cooking': '#2196f3',
        'ready': '#4caf50',
        'delivering': '#9c27b0',
        'delivered': '#607d8b',
        'cancelled': '#f44336'
    };
    
    return colors[status] || '#9e9e9e';
}

// Расчет примерного времени завершения
function getEstimatedCompletionTime(order) {
    const orderTime = new Date(order.date).getTime();
    const currentTime = Date.now();
    const elapsedMinutes = Math.floor((currentTime - orderTime) / (60 * 1000));
    
    let estimatedMinutes;
    
    switch (order.status) {
        case 'processing':
            estimatedMinutes = 35 - elapsedMinutes;
            break;
        case 'cooking':
            estimatedMinutes = 25 - elapsedMinutes;
            break;
        case 'ready':
            estimatedMinutes = order.orderType === 'delivery' ? 15 - elapsedMinutes : 0;
            break;
        case 'delivering':
            estimatedMinutes = 10 - elapsedMinutes;
            break;
        default:
            estimatedMinutes = 0;
    }
    
    return Math.max(0, estimatedMinutes);
}

// Экспорт функций
window.orderSystem = {
    initOrderSystem,
    getStatusText,
    getStatusColor,
    getEstimatedCompletionTime,
    checkOrderStatuses
};