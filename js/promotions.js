// Логика для страницы акций

// Данные акций
const promotionsData = [
    {
        id: 1,
        title: "Скидка 20% на первую доставку",
        description: "Закажите доставку впервые и получите скидку 20% на весь заказ. Акция действует для новых клиентов.",
        conditions: "Акция действует только для первого заказа через сайт. Минимальная сумма заказа 500 руб.",
        endDate: "31.12.2026",
        code: "WELCOME20"
    },
    {
        id: 2,
        title: "Пицца дня всего за 299 руб.",
        description: "Каждый день специальная пицца по специальной цене. Успейте попробовать!",
        conditions: "Акция действует ежедневно с 12:00 до 16:00. Одна пицца в одни руки.",
        endDate: "Бессрочно",
        code: "PIZZADAY"
    },
    {
        id: 3,
        title: "Набор 'Семейный ужин'",
        description: "Пицца + паста + салат + напиток = всего 1499 руб. Идеально для семейного ужина!",
        conditions: "В наборе пицца на выбор, паста Карбонара, салат Цезарь и 1л напитка.",
        endDate: "30.11.2026",
        code: "FAMILY"
    },
    {
        id: 4,
        title: "Две пиццы по цене одной",
        description: "При заказе двух пицц одинакового размера, вторая пицца в подарок!",
        conditions: "Акция действует на пиццы одинакового размера. Не распространяется на пиццу дня.",
        endDate: "15.12.2026",
        code: "2FOR1"
    },
    {
        id: 5,
        title: "Скидка 15% на заказы от 2000 руб.",
        description: "Сделайте заказ на сумму от 2000 рублей и получите скидку 15%.",
        conditions: "Акция не суммируется с другими предложениями. Доставка бесплатно.",
        endDate: "31.12.2026",
        code: "BIGORDER15"
    },
    {
        id: 6,
        title: "Бесплатная доставка",
        description: "Бесплатная доставка при заказе от 1000 рублей в любое время суток.",
        conditions: "Действует в радиусе 5 км от ресторана. Минимальная сумма заказа 1000 руб.",
        endDate: "Бессрочно",
        code: "FREEDELIVERY"
    }
];

// Загрузка акций
function loadPromotions() {
    const promotionsContainer = document.querySelector('.promotions-container');
    
    if (!promotionsContainer) return;
    
    displayPromotions();
}

// Отображение акций
function displayPromotions() {
    const promotionsContainer = document.querySelector('.promotions-container');
    
    if (!promotionsContainer) return;
    
    promotionsContainer.innerHTML = '';
    
    promotionsData.forEach(promotion => {
        const promotionCard = createPromotionCard(promotion);
        promotionsContainer.appendChild(promotionCard);
    });
}

// Создание карточки акции
function createPromotionCard(promotion) {
    const div = document.createElement('div');
    div.className = 'promotion-card';
    div.innerHTML = `
        <div class="promotion-header">
            <h3>${promotion.title}</h3>
            <div class="promotion-code">
                <span>Промокод:</span>
                <strong>${promotion.code}</strong>
            </div>
        </div>
        <div class="promotion-body">
            <p>${promotion.description}</p>
            <div class="promotion-conditions">
                <p><strong>Условия:</strong> ${promotion.conditions}</p>
                <p><strong>Действует до:</strong> ${promotion.endDate}</p>
            </div>
            <button class="use-promotion-btn" data-code="${promotion.code}">
                <i class="fas fa-tag"></i>
                Использовать промокод
            </button>
        </div>
    `;
    
    // Обработчик для кнопки использования промокода
    const useButton = div.querySelector('.use-promotion-btn');
    useButton.addEventListener('click', function() {
        usePromotion(promotion.code);
    });
    
    return div;
}

// Использование промокода
function usePromotion(code) {
    // Сохраняем промокод в localStorage
    localStorage.setItem('activePromotion', code);
    
    // Показываем уведомление
    window.utils.showNotification(`Промокод "${code}" активирован!`);
    
    // Если находимся на странице корзины, обновляем её
    if (window.location.pathname.includes('cart.html')) {
        if (typeof updateCartSummary === 'function') {
            updateCartSummary();
        }
    }
}

// Проверка активного промокода
function getActivePromotion() {
    return localStorage.getItem('activePromotion');
}

// Применение скидки к сумме
function applyPromotionDiscount(subtotal) {
    const activePromotion = getActivePromotion();
    
    if (!activePromotion) return subtotal;
    
    // Находим данные акции
    const promotion = promotionsData.find(p => p.code === activePromotion);
    if (!promotion) return subtotal;
    
    let discount = 0;
    
    // Применяем соответствующую скидку
    switch(activePromotion) {
        case 'WELCOME20':
            if (subtotal >= 500) {
                discount = subtotal * 0.2;
            }
            break;
        case 'BIGORDER15':
            if (subtotal >= 2000) {
                discount = subtotal * 0.15;
            }
            break;
        case 'FREEDELIVERY':
            // Эта скидка применяется к доставке, а не к сумме
            break;
    }
    
    return Math.max(0, subtotal - discount);
}

// Экспорт функций
window.loadPromotions = loadPromotions;
window.getActivePromotion = getActivePromotion;
window.applyPromotionDiscount = applyPromotionDiscount;