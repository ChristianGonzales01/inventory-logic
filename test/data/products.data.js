
// Centralizamos los datos utilizados en las pruebas
const products = {

    // Producto utilizado para las pruebas de ordenamiento
    sortTestProduct: 'Sauce Labs Backpack',

    // Productos utilizados para probar el carrito
    cartProducts: [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
    ],

    // Diferentes combinaciones de productos para las pruebas
    cartTestCases: [
        {
            // Nombre del caso de prueba
            description: 'Agregar Backpack y Bike Light',

            // Productos que se agregarán al carrito
            products: [
                'Sauce Labs Backpack',
                'Sauce Labs Bike Light'
            ]
        },
        {
            // Nombre del caso de prueba
            description: 'Agregar Backpack y Bolt T-Shirt',

            // Productos que se agregarán al carrito
            products: [
                'Sauce Labs Backpack',
                'Sauce Labs Bolt T-Shirt'
            ]
        }
    ]
};

// Exportamos los datos para utilizarlos en las pruebas
module.exports = products;
