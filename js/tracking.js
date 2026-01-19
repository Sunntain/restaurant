// Логика для страницы отслеживания заказа

// Загрузка отслеживания
function loadTracking() {
    const trackingContainer = document.getElementById('tracking-container');
    const activeOrdersContainer = document.getElementById('active-orders');
    const noOrdersElement = document.querySelector('.no-orders');
    
    if (!trackingContainer) return;
    
    displayOrders();
    
    // Автоматическое обновление статусов каждые 30 секунд
    setInterval(() => {
        window.orderSystem.checkOrderStatuses();
        displayOrders();
    }, 30000);
}

// Отображение заказов
function displayOrders() {
    const activeOrdersContainer = document.getElementById('active-orders');
    const noOrdersElement = document.querySelector('.no-orders');
    
    if (!activeOrdersContainer || !noOrdersElement) return;
    
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const activeOrders = orders.filter(order => 
        order.status !== 'delivered' && order.status !== 'cancelled'
    );
    
    if (activeOrders.length === 0) {
        activeOrdersContainer.classList.add('hidden');
        noOrdersElement.classList.remove('hidden');
        return;
    }
    
    // Показываем активные заказы
    activeOrdersContainer.classList.remove('hidden');
    noOrdersElement.classList.add('hidden');
    
    // Сортируем по дате (новые сверху)
    activeOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Очищаем контейнер
    activeOrdersContainer.innerHTML = '';
    
    // Добавляем каждый заказ
    activeOrders.forEach(order => {
        const orderElement = createOrderElement(order);
        activeOrdersContainer.appendChild(orderElement);
    });
}

// Создание элемента заказа
function createOrderElement(order) {
    const statusText = window.orderSystem.getStatusText(order.status);
    const statusColor = window.orderSystem.getStatusColor(order.status);
    const estimatedMinutes = window.orderSystem.getEstimatedCompletionTime(order);
    const orderTypeText = order.orderType === 'delivery' ? 'Доставка' : 'В ресторане';
    const tableInfo = order.orderType === 'restaurant' && order.tableNumber ? 
        ` | Столик №${order.tableNumber}` : '';
    
    const div = document.createElement('div');
    div.className = 'order-card';
    div.innerHTML = `
        <div class="order-header">
            <div class="order-info">
                <h3>Заказ #${order.id}</h3>
                <span class="order-date">${formatDate(order.date)}</span>
            </div>
            <div class="order-status" style="background-color: ${statusColor}">
                ${statusText}
            </div>
        </div>
        
        <div class="order-details">
            <div class="order-type">
                <i class="fas ${order.orderType === 'delivery' ? 'fa-truck' : 'fa-utensils'}"></i>
                <span>${orderTypeText}${tableInfo}</span>
            </div>
            
            <div class="order-items">
                <h4>Состав заказа:</h4>
                <ul>
                    ${order.items.map(item => `
                        <li>${item.name} × ${item.quantity} - ${window.utils.formatPrice(item.price * item.quantity)}</li>
                    `).join('')}
                </ul>
            </div>
            
            <div class="order-total">
                <span>Итого:</span>
                <strong>${window.utils.formatPrice(order.total)}</strong>
            </div>
        </div>
        
        <div class="order-progress">
            <div class="progress-bar">
                ${createProgressSteps(order.status)}
            </div>
            
            ${estimatedMinutes > 0 ? `
                <div class="estimated-time">
                    <i class="fas fa-clock"></i>
                    <span>Примерное время до готовности: ~${estimatedMinutes} мин</span>
                </div>
            ` : ''}
        </div>
    `;
    
    return div;
}

// Создание прогресс-бара
function createProgressSteps(status) {
    const steps = [
        { id: 'processing', label: 'Обработка', icon: 'fa-clipboard-check' },
        { id: 'cooking', label: 'Готовится', icon: 'fa-utensils' },
        { id: 'ready', label: 'Готов', icon: 'fa-check' }
    ];
    
    if (status === 'delivering' || status === 'delivered') {
        steps.push({ id: 'delivering', label: 'Доставляется', icon: 'fa-truck' });
    }
    
    if (status === 'delivered') {
        steps.push({ id: 'delivered', label: 'Доставлен', icon: 'fa-home' });
    }
    
    let activeIndex = steps.findIndex(step => step.id === status);
    if (activeIndex === -1) activeIndex = 0;
    
    return steps.map((step, index) => {
        const isActive = index <= activeIndex;
        const isLast = index === steps.length - 1;
        
        return `
            <div class="progress-step ${isActive ? 'active' : ''}">
                <div class="step-icon">
                    <i class="fas ${step.icon}"></i>
                </div>
                <span class="step-label">${step.label}</span>
                ${!isLast ? '<div class="step-connector"></div>' : ''}
            </div>
        `;
    }).join('');
}

// Форматирование даты
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit'
    });
}
// ===== ИСПРАВЛЕНИЯ И ДОПОЛНЕНИЯ =====

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Загружаем отслеживание если функция существует
    if (typeof loadTracking === 'function') {
        loadTracking();
    }
    
    // Инициализируем поиск
    setupOrderSearch();
    
    // Инициализируем FAQ
    setupFAQ();
    
    // Инициализируем поддержку
    setupSupport();
    
    // Инициализируем модальное окно
    setupModal();
});

// Настройка поиска заказа с валидацией
function setupOrderSearch() {
    const searchBtn = document.getElementById('track-order');
    const searchInput = document.getElementById('order-search');
    const validationMessage = document.createElement('div');
    
    if (!searchBtn || !searchInput) return;
    
    // Создаем элемент для сообщения об ошибке
    validationMessage.className = 'validation-message';
    validationMessage.textContent = 'Номер заказа должен содержать 13 цифр';
    searchInput.parentNode.appendChild(validationMessage);
    
    // Валидация ввода (только цифры, максимум 13)
    searchInput.addEventListener('input', function() {
        // Убираем все не-цифры
        this.value = this.value.replace(/\D/g, '');
        
        // Ограничиваем 13 цифрами
        if (this.value.length > 13) {
            this.value = this.value.substring(0, 13);
        }
        
        // Проверяем валидность
        validateOrderNumber(this.value);
    });
    
    // Валидация при потере фокуса
    searchInput.addEventListener('blur', function() {
        validateOrderNumber(this.value);
    });
    
    // Поиск при клике
    searchBtn.addEventListener('click', function() {
        const orderNumber = searchInput.value.trim();
        
        if (validateOrderNumber(orderNumber)) {
            // Ищем заказ
            const orders = JSON.parse(localStorage.getItem('orders')) || [];
            const foundOrder = orders.find(order => 
                order.id && order.id.toString() === orderNumber
            );
            
            if (foundOrder) {
                // Показываем детали заказа
                showOrderDetails(foundOrder);
                searchInput.value = '';
                searchInput.classList.remove('invalid');
                validationMessage.classList.remove('show');
                
                // Показываем уведомление
                if (typeof showNotification === 'function') {
                    showNotification(`Заказ #${orderNumber} найден!`, 'success');
                }
            } else {
                // Показываем ошибку
                searchInput.classList.add('invalid');
                validationMessage.classList.add('show');
                
                if (typeof showNotification === 'function') {
                    showNotification('Заказ не найден. Проверьте номер заказа.', 'error');
                } else {
                    alert('Заказ не найден. Проверьте номер заказа.');
                }
            }
        }
    });
    
    // Поиск при нажатии Enter
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
    
    // Функция валидации
    function validateOrderNumber(number) {
        if (!number) {
            searchInput.classList.remove('invalid');
            validationMessage.classList.remove('show');
            return false;
        }
        
        const isValid = /^\d{13}$/.test(number);
        
        if (number.length > 0 && !isValid) {
            searchInput.classList.add('invalid');
            validationMessage.classList.add('show');
            return false;
        } else {
            searchInput.classList.remove('invalid');
            validationMessage.classList.remove('show');
            return isValid;
        }
    }
}

// Настройка FAQ (раскрывающиеся вопросы)
function setupFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Закрываем все открытые FAQ
            document.querySelectorAll('.faq-item.active').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });
            
            // Открываем/закрываем текущий
            faqItem.classList.toggle('active', !isActive);
        });
    });
}

// Настройка поддержки
function setupSupport() {
    const supportBtn = document.getElementById('contact-support');
    if (!supportBtn) return;
    
    supportBtn.addEventListener('click', function() {
        if (typeof showNotification === 'function') {
            showNotification('Свяжитесь с поддержкой по телефону +7 (495) 123-45-67', 'info');
        } else {
            alert('Свяжитесь с поддержкой по телефону +7 (495) 123-45-67 или email: support@gustoitaliano.ru');
        }
    });
}

// Настройка модального окна
function setupModal() {
    const modal = document.getElementById('order-details-modal');
    const modalClose = modal?.querySelector('.modal-close');
    
    if (!modal) return;
    
    // Закрытие по крестику
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }
    
    // Закрытие по клику вне окна
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            modal.classList.add('hidden');
        }
    });
    
    // Кнопка отмены заказа
    const cancelBtn = document.getElementById('cancel-order-btn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            if (typeof showNotification === 'function') {
                showNotification('Отмена заказа временно недоступна. Позвоните в поддержку.', 'warning');
            } else {
                alert('Отмена заказа временно недоступна. Позвоните в поддержку.');
            }
            modal.classList.add('hidden');
        });
    }
    
    // Кнопка повторного заказа
    const reorderBtn = document.getElementById('reorder-btn');
    if (reorderBtn) {
        reorderBtn.addEventListener('click', function() {
            if (typeof showNotification === 'function') {
                showNotification('Функция повторного заказа скоро будет доступна!', 'info');
            } else {
                alert('Функция повторного заказа скоро будет доступна!');
            }
            modal.classList.add('hidden');
        });
    }
}

// Показать детали заказа в модальном окне
function showOrderDetails(order) {
    const modal = document.getElementById('order-details-modal');
    if (!modal) return;
    
    // Заполняем данные (добавьте эту функцию если её нет)
    fillOrderDetails(order);
    
    // Показываем модальное окно
    modal.classList.remove('hidden');
}

// Заполнение деталей заказа (если этой функции нет)
function fillOrderDetails(order) {
    // Эта функция должна заполнять модальное окно данными заказа
    // Добавьте её реализацию если нужно
    console.log('Показываем детали заказа:', order);
}

// Экспортируем новые функции
window.setupOrderSearch = setupOrderSearch;
window.setupFAQ = setupFAQ;
window.setupSupport = setupSupport;
window.showOrderDetails = showOrderDetails;
// Экспорт функций
window.loadTracking = loadTracking;