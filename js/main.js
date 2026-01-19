// Главный скрипт для всего сайта

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация приложения
    initApp();
});

function initApp() {
    // Обновление счетчика корзины
    updateCartCount();
    
    // Инициализация выбора типа заказа
    setupOrderTypeSelector();
    
    // Инициализация уведомлений
    setupNotifications();
    
    // Загрузка текущей страницы
    loadCurrentPage();
}

function setupOrderTypeSelector() {
    const orderTypeBtns = document.querySelectorAll('.order-type-btn');
    const tableSelection = document.querySelector('.table-selection');
    const deliveryTime = document.getElementById('delivery-time');
    const cookingTime = document.getElementById('cooking-time');
    
    if (!orderTypeBtns.length) return;
    
    // Получаем текущий сохраненный тип заказа
    const savedOrderType = localStorage.getItem('orderType') || 'delivery';
    let currentOrderType = savedOrderType;
    
    orderTypeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const newOrderType = this.dataset.type;
            
            // Если тип не изменился - ничего не делаем
            if (newOrderType === currentOrderType) return;
            
            // Убираем активный класс со всех кнопок
            orderTypeBtns.forEach(b => b.classList.remove('active'));
            // Добавляем активный класс на нажатую кнопку
            this.classList.add('active');
            
            // Показываем/скрываем выбор столика
            if (newOrderType === 'restaurant') {
                if (tableSelection) tableSelection.classList.remove('hidden');
                if (deliveryTime) deliveryTime.textContent = '15-25 мин';
                if (cookingTime) cookingTime.textContent = '15-25 мин';
            } else {
                if (tableSelection) tableSelection.classList.add('hidden');
                if (deliveryTime) deliveryTime.textContent = '35-45 мин';
                if (cookingTime) cookingTime.textContent = '25-35 мин';
            }
            
            // Сохраняем тип заказа в localStorage
            localStorage.setItem('orderType', newOrderType);
            currentOrderType = newOrderType;
            
            // Показываем уведомление ТОЛЬКО при реальной смене
            if (window.showNotification) {
                window.showNotification(`Тип заказа изменен: ${newOrderType === 'delivery' ? 'Доставка' : 'В ресторане'}`);
            }
        });
    });
    
    // Устанавливаем сохраненный тип заказа без уведомления
    const savedBtn = document.querySelector(`.order-type-btn[data-type="${savedOrderType}"]`);
    if (savedBtn) {
        savedBtn.classList.add('active');
        
        if (savedOrderType === 'restaurant') {
            if (tableSelection) tableSelection.classList.remove('hidden');
            if (deliveryTime) deliveryTime.textContent = '15-25 мин';
            if (cookingTime) cookingTime.textContent = '15-25 мин';
        }
    }
}

function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
        if (totalItems > 0) {
            element.style.display = 'flex';
        } else {
            element.style.display = 'none';
        }
    });
}

function setupNotifications() {
    // Функция для показа уведомлений
    window.showNotification = function(message, type = 'success') {
        const notification = document.getElementById('notification');
        const notificationText = document.getElementById('notification-text');
        
        if (!notification || !notificationText) return;
        
        // Устанавливаем цвет в зависимости от типа
        const colors = {
            success: '#9a1c22',
            error: '#e35436',
            warning: '#e1bb3e'
        };
        
        notification.style.backgroundColor = colors[type] || colors.success;
        notificationText.textContent = message;
        notification.classList.remove('hidden');
        
        // Автоматическое скрытие через 3 секунды
        setTimeout(() => {
            notification.classList.add('hidden');
        }, 3000);
    };
}

function loadCurrentPage() {
    // Проверяем, на какой странице мы находимся
    const path = window.location.pathname;
    
    if (path.includes('menu.html')) {
        // Загружаем меню
        if (typeof loadMenu === 'function') {
            loadMenu();
        }
    } else if (path.includes('cart.html')) {
        // Загружаем корзину
        if (typeof loadCart === 'function') {
            loadCart();
        }
    } else if (path.includes('tracking.html')) {
        // Загружаем отслеживание
        if (typeof loadTracking === 'function') {
            loadTracking();
        }
    } else if (path.includes('promotions.html')) {
        // Загружаем акции
        if (typeof loadPromotions === 'function') {
            loadPromotions();
        }
    }
}
// Определяем showNotification если её нет
if (typeof showNotification === 'undefined') {
    window.showNotification = function(message, type = 'success') {
        console.log('Уведомление:', message, 'Тип:', type);
        
        const notification = document.getElementById('notification');
        const notificationText = document.getElementById('notification-text');
        
        if (!notification || !notificationText) {
            alert(message); // временная заглушка
            return;
        }
        
        // Устанавливаем цвет в зависимости от типа
        const colors = {
            success: '#9a1c22',
            error: '#e35436',
            warning: '#e1bb3e',
            info: '#2196f3'
        };
        
        notification.style.backgroundColor = colors[type] || colors.success;
        notificationText.textContent = message;
        notification.classList.remove('hidden');
        
        // Автоматическое скрытие через 3 секунды
        setTimeout(() => {
            notification.classList.add('hidden');
        }, 3000);
    };
}
// Экспорт функций для использования в других модулях
window.utils = {
    updateCartCount,
    showNotification: window.showNotification
};