const pizzaTable = document.querySelector('#pizza-table');

const categoryNames = {
    meat: 'Мясная',
    vegetarian: 'Вегетарианская',
    spicy: 'Острая'
};

function renderPizzaTable() {
    pizzaTable.innerHTML = '';

    pizzas.forEach(function(pizza) {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td><img src="${pizza.image}" alt=""></td>
            <td></td>
            <td>${pizza.price.toLocaleString('ru-RU')} ₸</td>
            <td></td>
            <td>
                <button class="edit-button" data-id="${pizza.id}">
                    Изменить
                </button>
                <button class="delete-button" data-id="${pizza.id}">
                    Удалить
                </button>
            </td>
        `;

        row.cells[1].textContent = pizza.name;
        row.cells[3].textContent = pizza.categories.map(function(category) {
            return categoryNames[category] || category;
        }).join(', ');

        pizzaTable.appendChild(row);
    });
}

async function initAdmin() {
    pizzaTable.innerHTML = '<tr><td colspan="5">Загрузка...</td></tr>';

    try {
        await loadPizzas();
        renderPizzaTable();
    } catch (error) {
        pizzaTable.innerHTML = '<tr><td colspan="5">Не удалось загрузить меню</td></tr>';
        console.error(error);
    }
}

initAdmin();
function savePizzas() {
    localStorage.setItem('pizzas', JSON.stringify(pizzas));
}

pizzaTable.addEventListener('click', function(event) {
    const button = event.target.closest('.delete-button');

    if (!button) return;

    const id = Number(button.dataset.id);

    const pizza = pizzas.find(function(pizza) {
        return pizza.id === id;
    });

    if (!pizza) return;

    if (!confirm(`Удалить пиццу «${pizza.name}»?`)) return;

    pizzas = pizzas.filter(function(pizza) {
        return pizza.id !== id;
    });

    savePizzas();
    renderPizzaTable();
});
const resetButton = document.querySelector('#reset-pizzas');

resetButton.addEventListener('click', async function() {
    if (!confirm('Восстановить исходное меню? Все изменения будут удалены.')) return;

    try {
        localStorage.removeItem('pizzas');
        await loadPizzas();
        renderPizzaTable();
        resetPizzaForm();
    } catch (error) {
        alert('Не удалось восстановить меню');
        console.error(error);
    }
});
const pizzaForm = document.querySelector('#pizza-form');
const nameInput = document.querySelector('#pizza-name');
const descriptionInput = document.querySelector('#pizza-description');
const priceInput = document.querySelector('#pizza-price');
const weightInput = document.querySelector('#pizza-weight');
const imageInput = document.querySelector('#pizza-image');
const imagePreview = document.querySelector('#image-preview');
const categoryInputs = document.querySelectorAll('input[name="category"]');
imageInput.addEventListener('input', function() {
    const url = imageInput.value.trim();

    imagePreview.hidden = true;

    if (url) {
        imagePreview.src = url;
    } else {
        imagePreview.removeAttribute('src');
    }
});

imagePreview.addEventListener('load', function() {
    imagePreview.hidden = false;
});

imagePreview.addEventListener('error', function() {
    imagePreview.hidden = true;
});
function clearErrors() {
    document.querySelectorAll('.field-error').forEach(function(error) {
        error.textContent = '';
    });
}

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

function validatePizzaForm() {
    clearErrors();

    let isValid = true;

    if (!nameInput.value.trim()) {
        showError('name-error', 'Введите название пиццы');
        isValid = false;
    }

    if (!descriptionInput.value.trim()) {
        showError('description-error', 'Введите описание');
        isValid = false;
    }

    if (!priceInput.value || !Number.isFinite(Number(priceInput.value)) || Number(priceInput.value) <= 0) {
        showError('price-error', 'Цена должна быть больше нуля');
        isValid = false;
    }

    if (!weightInput.value || !Number.isFinite(Number(weightInput.value)) || Number(weightInput.value) <= 0) {
        showError('weight-error', 'Вес должен быть больше нуля');
        isValid = false;
    }

    if (!imageInput.value.trim() || imagePreview.hidden) {
        showError('image-error', 'Укажите ссылку на доступное изображение');
        isValid = false;
    }

    const selectedCategories = Array.from(categoryInputs).filter(function(input) {
        return input.checked;
    });

    if (selectedCategories.length === 0) {
        showError('categories-error', 'Выберите хотя бы одну категорию');
        isValid = false;
    }

    return isValid;
}

pizzaForm.addEventListener('submit', function(event) {
    event.preventDefault();

    if (!validatePizzaForm()) return;

    const pizzaData = {
        id: editingId === null ? generatePizzaId() : editingId,
        name: nameInput.value.trim(),
        description: descriptionInput.value.trim(),
        price: Number(priceInput.value),
        weight: Number(weightInput.value),
        image: imageInput.value.trim(),
        categories: Array.from(categoryInputs)
            .filter(input => input.checked)
            .map(input => input.value)
    };

    if (editingId === null) {
        pizzas.push(pizzaData);
    } else {
        pizzas = pizzas.map(function(pizza) {
            return pizza.id === editingId
                ? { ...pizza, ...pizzaData }
                : pizza;
        });
    }

    savePizzas();
    renderPizzaTable();
    if (editingId === id) {
    resetPizzaForm();
}
    resetPizzaForm();
});
function generatePizzaId() {
    const maxId = Math.max(0, ...pizzas.map(pizza => pizza.id));
    const lastId = Number(localStorage.getItem('lastPizzaId')) || 0;
    const newId = Math.max(maxId, lastId) + 1;

    localStorage.setItem('lastPizzaId', String(newId));

    return newId;
}
let editingId = null;

const formTitle = document.querySelector('#form-title');
const submitButton = document.querySelector('#submit-pizza');
const cancelButton = document.querySelector('#cancel-edit');

pizzaTable.addEventListener('click', function(event) {
    const button = event.target.closest('.edit-button');

    if (!button) return;

    const id = Number(button.dataset.id);
    const pizza = pizzas.find(pizza => pizza.id === id);

    if (!pizza) return;

    editingId = id;

    nameInput.value = pizza.name;
    descriptionInput.value = pizza.description;
    priceInput.value = pizza.price;
    weightInput.value = pizza.weight;
    imageInput.value = pizza.image;

    imagePreview.hidden = true;
    imagePreview.src = pizza.image;

    categoryInputs.forEach(function(input) {
        input.checked = pizza.categories.includes(input.value);
    });

    formTitle.textContent = 'Редактировать пиццу';
    submitButton.textContent = 'Сохранить изменения';
    cancelButton.hidden = false;

    clearErrors();

    pizzaForm.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
});
function resetPizzaForm() {
    editingId = null;

    pizzaForm.reset();

    imagePreview.hidden = true;
    imagePreview.removeAttribute('src');

    formTitle.textContent = 'Добавить пиццу';
    submitButton.textContent = 'Добавить';
    cancelButton.hidden = true;

    clearErrors();
}

cancelButton.addEventListener('click', resetPizzaForm);
const ordersList = document.querySelector('#orders-list');

function loadOrders() {
    return JSON.parse(localStorage.getItem('orders') || '[]');
}

let currentFilter = 'all';

function renderOrders() {
    const orders = loadOrders().filter(function(order) {
        return currentFilter === 'all' || order.status === currentFilter;
    });

    ordersList.innerHTML = '';

    if (orders.length === 0) {
        ordersList.textContent = 'Заказов пока нет';
        return;
    }

    orders.sort(function(a, b) {
        return new Date(b.date) - new Date(a.date);
    });

    orders.forEach(function(order) {
        const card = document.createElement('div');
        card.className = 'order-card';

        const heading = document.createElement('h3');
        heading.textContent = 'Заказ №' + order.id.slice(0, 8);

        const customer = document.createElement('p');
        customer.textContent = 'Клиент: ' + order.name;

        const phone = document.createElement('p');
        phone.textContent = 'Телефон: ' + order.phone;

        const date = document.createElement('p');
        date.textContent = new Date(order.date).toLocaleString('ru-RU');

        const items = document.createElement('ul');

        order.items.forEach(function(item) {
            const li = document.createElement('li');

            li.textContent = `${item.name} — ${item.size} см × ${item.quantity} шт. — ${(item.price * item.quantity).toLocaleString('ru-RU')} ₸`;

            items.appendChild(li);
        });

        const total = document.createElement('h3');
        total.textContent = 'Итого: ' + order.total.toLocaleString('ru-RU') + ' ₸';

        const status = document.createElement('select');

['Новый', 'Готовится', 'Доставлен'].forEach(function(value) {
    const option = document.createElement('option');

    option.value = value;
    option.textContent = value;
    option.selected = order.status === value;

    status.appendChild(option);
});

status.addEventListener('change', function() {
    const updatedOrders = loadOrders();

    const currentOrder = updatedOrders.find(function(item) {
        return item.id === order.id;
    });

    if (!currentOrder) return;

    currentOrder.status = status.value;

    localStorage.setItem('orders', JSON.stringify(updatedOrders));

    renderOrders();
});

        card.append(heading, customer, phone, date, items, total, status);

        ordersList.appendChild(card);
    });
}

renderOrders();
const filterButtons = document.querySelectorAll('.order-filters button');

filterButtons.forEach(function(button) {
    button.classList.toggle('active', button.dataset.status === currentFilter);

    button.addEventListener('click', function() {
        currentFilter = button.dataset.status;

        filterButtons.forEach(function(item) {
            item.classList.toggle('active', item === button);
        });

        renderOrders();
    });
});