const pizzas = [
    {
        id: 1,
        name: 'Маргарита',
        description: 'Томатный соус, моцарелла, базилик',
        price: 2500,
        categories: ['vegetarian'],
        weight: 400,
       image: 'https://images.pexels.com/photos/31450849/pexels-photo-31450849.jpeg?auto=compress&cs=tinysrgb&w=700&fm=webp'
    },
    {
        id: 2,
        name: 'Пепперони',
        description: 'Пепперони, моцарелла, томатный соус',
        price: 2900,
        categories: ['meat', 'spicy'],
        weight: 450,
        image: 'https://images.pexels.com/photos/6488932/pexels-photo-6488932.jpeg?auto=compress&cs=tinysrgb&w=700&fm=webp'
    },
{
        id: 3,
        name: 'Сырная',
        description: 'Моцарелла, чеддер, пармезан',
        price: 2800,
        categories: ['vegetarian'],
        weight: 430,
       image: 'https://images.pexels.com/photos/33592983/pexels-photo-33592983.jpeg?auto=compress&cs=tinysrgb&w=700&fm=webp'
    },
    {
    id: 4,
    name: 'Барбекю',
    description: 'Курица, бекон, моцарелла, соус барбекю',
    price: 3200,
    categories: ['meat'],
    weight: 480,
    image: 'https://images.pexels.com/photos/15832883/pexels-photo-15832883.jpeg?auto=compress&cs=tinysrgb&w=700&fm=webp'
},
{
    id: 5,
    name: 'Диабло',
    description: 'Острая салями, халапеньо, моцарелла, томатный соус',
    price: 3400,
    categories: ['meat', 'spicy'],
    weight: 470,
    image: 'https://images.pexels.com/photos/27582711/pexels-photo-27582711.jpeg?auto=compress&cs=tinysrgb&w=700&fm=webp'
},
{
    id: 6,
    name: 'Грибная',
    description: 'Шампиньоны, моцарелла, сливочный соус',
    price: 2700,
    categories: ['vegetarian'],
    weight: 440,
    image: 'https://images.pexels.com/photos/20117304/pexels-photo-20117304.jpeg?auto=compress&cs=tinysrgb&w=700&fm=webp'
}
];
function getPizzaPrice(pizza, size) {
    return pizza.price + (size - 25) * 100;
}