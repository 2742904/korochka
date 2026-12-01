let pizzas = [];

async function loadPizzas() {
    const savedPizzas = localStorage.getItem('pizzas');

    if (savedPizzas !== null) {
        pizzas = JSON.parse(savedPizzas);
        return pizzas;
    }

    const response = await fetch('pizzas.json');

    if (!response.ok) {
        throw new Error('Не удалось загрузить меню');
    }

    pizzas = await response.json();

    return pizzas;
}

function getPizzaPrice(pizza, size) {
    return pizza.price + (size - 25) * 100;
}