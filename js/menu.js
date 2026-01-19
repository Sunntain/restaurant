// Логика для страницы меню

// Данные меню
const menuData = {
    pizza: [
        { id: 'pizza-1', name: 'Пицца с грибами', price: 450, time: 15, image: 'pizza-1.jpg', 
          description: 'Тонкое тесто, томатный соус, моцарелла и ароматные шампиньоны.' },
        { id: 'pizza-2', name: 'Пицца с мясом и грибами', price: 550, time: 18, image: 'pizza-2.jpg',
          description: 'ОСытная пицца для всей семьи с мясной начинкой и тянущимся сыром.' },
        { id: 'pizza-3', name: 'Пицца Пепперони', price: 600, time: 20, image: 'pizza-3.jpg',
          description: 'Любимая классика — пепперони, моцарелла и томатный соус.' },
        { id: 'pizza-4', name: 'Пицца «Четыре сыра»', price: 520, time: 17, image: 'pizza-4.jpg',
          description: 'Пицца с Нежное сочетание разных сортов сыра на тонком итальянском тесте., ананасами и сыром моцарелла' },
        { id: 'pizza-5', name: 'Пицца с оливками и травами', price: 480, time: 16, image: 'pizza-5.jpg',
          description: 'Пицца Лёгкая пицца с оливками, сыром и ароматными итальянскими травами. болгарским перцем, помидорами, луком, оливками и грибами' }
    ],
    food: [
        { id: 'food-1', name: 'Стейк на гриле', price: 380, time: 12, image: 'food-1.jpg',
          description: 'Сочный стейк, приготовленный на гриле, подаётся с овощами и ароматными травами.' },
        { id: 'food-2', name: 'Стейк с картофелем фри', price: 420, time: 25, image: 'food-2.jpg',
          description: 'Сытное блюдо для хорошего аппетита — стейк и хрустящий картофель фри.' },
        { id: 'food-3', name: 'Паста с курицей в сливочном соусе', price: 350, time: 20, image: 'food-3.jpg',
          description: 'Итальянская паста с нежной курицей в мягком сливочном соусе.' },
        { id: 'food-4', name: 'Паста с креветками в томатном соусе', price: 680, time: 15, image: 'food-4.jpg',
          description: 'Паста с креветками и насыщенным томатным соусом по итальянскому рецепту.' },
        { id: 'food-5', name: 'Паста Альфредо', price: 320, time: 10, image: 'food-5.jpg',
          description: 'Классическая паста в сливочном соусе с пармезаном и свежим базиликом.' }
    ],
    salad: [
        { id: 'salad-1', name: 'Зелёный салат', price: 280, time: 8, image: 'salad-1.jpg',
          description: 'Свежие листья салата, томаты черри и лёгкая заправка.' },
        { id: 'salad-2', name: 'Салат с курицей', price: 320, time: 10, image: 'salad-2.jpg',
          description: 'Куриное филе, свежие овощи и нежный соус — вкусно и сытно.' },
        { id: 'salad-3', name: 'Салат с авокадо', price: 290, time: 7, image: 'salad-3.jpg',
          description: 'Свежие овощи, авокадо и зелень с лёгкой заправкой.' },
        { id: 'salad-4', name: 'Салат с курицей и сыром', price: 240, time: 6, image: 'salad-4.jpg',
          description: 'Сытный салат с курицей, овощами и сыром.' },
        { id: 'salad-5', name: 'Цезарь с курицей', price: 350, time: 9, image: 'salad-5.jpg',
          description: 'Классический салат с курицей, сухариками, пармезаном и фирменным соусом.' }
    ],
    soup: [
        { id: 'soup-1', name: 'Томатный суп с морепродуктами', price: 420, time: 12, image: 'soup-1.jpg',
          description: 'Итальянская классика из спелых томатов с вкуснейшими дарами моря.' },
        { id: 'soup-2', name: 'Тыквенный крем-суп', price: 250, time: 15, image: 'soup-2.jpg',
          description: 'Нежный крем-суп из тыквы со сливочными нотами.' },
        { id: 'soup-3', name: 'Крем-суп из зелёного горошка', price: 270, time: 14, image: 'soup-3.jpg',
          description: 'Лёгкий и мягкий суп с натуральным вкусом горошка.' },
        { id: 'soup-4', name: 'Грибной крем-суп', price: 260, time: 18, image: 'soup-4.jpg',
          description: 'Домашний крем-суп из шампиньонов со сливками.' },
        { id: 'soup-5', name: 'Томатный крем-суп', price: 230, time: 16, image: 'soup-5.jpg',
          description: 'Насыщенный томатный крем-суп — просто и по-итальянски.' }
    ],
    dessert: [
        { id: 'dessert-1', name: 'Тирамису', price: 280, time: 5, image: 'dessert-1.jpg',
          description: 'Классический итальянский десерт с кофейной пропиткой, нежным кремом маскарпоне и какао.' },
        { id: 'dessert-2', name: 'Чизкейк по-домашнему', price: 320, time: 5, image: 'dessert-2.jpg',
          description: 'Нежный сливочный чизкейк на хрустящей основе, идеально к чаю или кофе.' },
        { id: 'dessert-3', name: 'Ягодные вафли', price: 250, time: 5, image: 'dessert-3.jpg',
          description: 'Хрустящие вафли, воздушный крем и свежие ягоды — лёгкий и нежный десерт.' },
        { id: 'dessert-4', name: 'Панкейки с клубникой', price: 300, time: 8, image: 'dessert-4.jpg',
          description: 'Пышные панкейки со свежей клубникой и сладким сиропом, любимы и детьми, и взрослыми.' },
        { id: 'dessert-5', name: 'Морковный торт', price: 270, time: 5, image: 'dessert-5.jpg',
          description: 'Сочный домашний торт с орехами и кремом из сливочного сыра.' }
    ],
    drink: [
        { id: 'drink-1', name: 'Домашний ягодный лимонад', price: 150, time: 2, image: 'drink-1.jpg',
          description: 'Освежающий лимонад с натуральными ягодами и лёгкой кислинкой.' },
        { id: 'drink-2', name: 'Персиковый холодный чай', price: 180, time: 3, image: 'drink-2.jpg',
          description: 'Ароматный чай со льдом и мягким вкусом спелого персика.' },
        { id: 'drink-3', name: 'Мохито безалкогольный', price: 200, time: 4, image: 'drink-3.jpg',
          description: 'Лайм, мята и газированная вода — освежающий напиток для всей семьи.' },
        { id: 'drink-4', name: 'Фруктовый айс-ти', price: 220, time: 5, image: 'drink-4.jpg',
          description: 'Лёгкий чай со льдом и фруктовыми нотами.' },
        { id: 'drink-5', name: 'Малиновый лимонад', price: 240, time: 4, image: 'drink-5.jpg',
          description: 'Натуральный лимонад с малиной и свежей мятой.' }
    ]
};

// Загрузка меню
function loadMenu() {
    const menuGrid = document.getElementById('menu-items');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const params = window.utils.getUrlParams();
    
    if (!menuGrid) return;
    
    // Обработчики для фильтров
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Убираем активный класс со всех кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Добавляем активный класс на нажатую кнопку
            this.classList.add('active');
            
            // Фильтруем меню
            const category = this.dataset.category;
            displayMenuItems(category);
        });
    });
    
    // Отображение элементов меню
    function displayMenuItems(category = 'all') {
        menuGrid.innerHTML = '';
        
        let itemsToShow = [];
        
        if (category === 'all') {
            // Показываем все категории
            Object.values(menuData).forEach(categoryItems => {
                itemsToShow = itemsToShow.concat(categoryItems);
            });
        } else {
            // Показываем только выбранную категорию
            itemsToShow = menuData[category] || [];
        }
        
        // Создаем карточки для каждого блюда
        itemsToShow.forEach(item => {
            const categoryName = getCategoryName(item.id);
            const menuItem = createMenuItem(item, categoryName);
            menuGrid.appendChild(menuItem);
        });
        
        // Если нет блюд
        if (itemsToShow.length === 0) {
            menuGrid.innerHTML = `
                <div class="no-items">
                    <i class="fas fa-utensils"></i>
                    <h3>Блюда не найдены</h3>
                    <p>Попробуйте выбрать другую категорию</p>
                </div>
            `;
        }
    }
    
    // Определение категории по ID
    function getCategoryName(itemId) {
        if (itemId.includes('pizza')) return 'Пицца';
        if (itemId.includes('food')) return 'Основное блюдо';
        if (itemId.includes('salad')) return 'Салат';
        if (itemId.includes('soup')) return 'Суп';
        if (itemId.includes('dessert')) return 'Десерт';
        if (itemId.includes('drink')) return 'Напиток';
        return 'Блюдо';
    }
    
    // Создание карточки блюда
    function createMenuItem(item, category) {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.innerHTML = `
            <div class="item-image" style="background-image: url('../images/${item.image}')">
                <span class="item-category">${category}</span>
            </div>
            <div class="item-info">
                <div class="item-header">
                    <h3>${item.name}</h3>
                    <span class="item-price">${window.utils.formatPrice(item.price)}</span>
                </div>
                <p class="item-description">${item.description}</p>
                <div class="item-footer">
                    <div class="cooking-time">
                        <i class="fas fa-clock"></i>
                        <span>${item.time} мин</span>
                    </div>
                    <button class="add-to-cart-btn" data-id="${item.id}">
                        <i class="fas fa-plus"></i>
                        Добавить
                    </button>
                </div>
            </div>
        `;
        
        // Добавляем обработчик для кнопки добавления в корзину
        const addButton = div.querySelector('.add-to-cart-btn');
        addButton.addEventListener('click', function(e) {
            e.stopPropagation();
            addToCart(item);
        });
        
        // Добавляем обработчик для открытия модального окна
        div.addEventListener('click', function() {
            openItemModal(item, category);
        });
        
        return div;
    }
    
    // Автоматически выбираем категорию из URL параметров
    if (params.category && menuData[params.category]) {
        const categoryButton = document.querySelector(`.filter-btn[data-category="${params.category}"]`);
        if (categoryButton) {
            categoryButton.click();
        } else {
            displayMenuItems();
        }
    } else {
        displayMenuItems();
    }
}

// Добавление в корзину
function addToCart(item) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Проверяем, есть ли уже этот товар в корзине
    const existingItemIndex = cart.findIndex(cartItem => cartItem.id === item.id);
    
    if (existingItemIndex > -1) {
        // Увеличиваем количество
        cart[existingItemIndex].quantity += 1;
    } else {
        // Добавляем новый товар
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1,
            time: item.time,
            image: item.image
        });
    }
    
    // Сохраняем корзину
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Обновляем счетчик корзины
    window.utils.updateCartCount();
    
    // Показываем уведомление
    window.utils.showNotification(`${item.name} добавлен в корзину!`);
}

// Открытие модального окна с деталями блюда
function openItemModal(item, category) {
    const modal = document.getElementById('item-modal');
    const modalBody = document.querySelector('.modal-body');
    
    if (!modal || !modalBody) return;
    
    modalBody.innerHTML = `
        <div class="modal-item-image" style="background-image: url('../images/${item.image}')"></div>
        <div class="modal-item-info">
            <div class="modal-item-header">
                <span class="modal-item-category">${category}</span>
                <h3>${item.name}</h3>
                <span class="modal-item-price">${window.utils.formatPrice(item.price)}</span>
            </div>
            <p class="modal-item-description">${item.description}</p>
            <div class="modal-item-details">
                <div class="detail">
                    <i class="fas fa-clock"></i>
                    <span>Время приготовления: <strong>${item.time} мин</strong></span>
                </div>
                <div class="detail">
                    <i class="fas fa-fire"></i>
                    <span>Калорийность: <strong>${getRandomInt(200, 800)} ккал</strong></span>
                </div>
                <div class="detail">
                    <i class="fas fa-weight"></i>
                    <span>Вес порции: <strong>${getRandomInt(300, 600)} г</strong></span>
                </div>
            </div>
            <div class="modal-item-actions">
                <button class="modal-add-to-cart" data-id="${item.id}">
                    <i class="fas fa-cart-plus"></i>
                    Добавить в корзину
                </button>
                <button class="modal-close-btn">
                    Закрыть
                </button>
            </div>
        </div>
    `;
    
    // Обработчики для модального окна
    const addButton = modalBody.querySelector('.modal-add-to-cart');
    addButton.addEventListener('click', function() {
        addToCart(item);
        closeModal();
    });
    
    const closeButton = modalBody.querySelector('.modal-close-btn');
    closeButton.addEventListener('click', closeModal);
    
    modal.classList.remove('hidden');
    
    // Закрытие модального окна при клике вне его
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Закрытие по кнопке закрытия в шапке
    const modalCloseBtn = modal.querySelector('.modal-close');
    modalCloseBtn.addEventListener('click', closeModal);
}

function closeModal() {
    const modal = document.getElementById('item-modal');
    modal.classList.add('hidden');
}

// Вспомогательная функция
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Экспорт функций
window.loadMenu = loadMenu;