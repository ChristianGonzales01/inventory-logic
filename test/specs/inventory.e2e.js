
// Importamos el Page Object de inicio de sesión
const loginPage = require('../pageobjects/login.page');

// Importamos el Page Object del inventario
const inventoryPage = require('../pageobjects/inventory.page');

// Importamos el Page Object del carrito
const cartPage = require('../pageobjects/cart.page');

// Importamos los datos de los productos
const products = require('../data/products.data');

// Agrupamos las pruebas del inventario y carrito
describe('SauceDemo - Inventory and Cart Tests', () => {

    // Iniciamos sesión antes de cada prueba
        // Iniciamos sesión antes de cada prueba
    beforeEach(async () => {

        // Abrimos la página de SauceDemo
        await loginPage.open();

        // Iniciamos sesión utilizando el Page Object
        await loginPage.login('standard_user', 'secret_sauce');

        // Esperamos a que aparezca el inventario
        await $('.inventory_list').waitForDisplayed();

        // Limpiamos los productos que hayan quedado en el carrito
        await inventoryPage.clearCart();
    });

    // Comprobamos que los productos se ordenen por precio ascendente
    it('debe ordenar los productos de menor a mayor precio', async () => {

        // Ordenamos los productos de menor a mayor precio
        await inventoryPage.sortByPriceLowToHigh();

        // Obtenemos los precios de los productos
        const prices = await inventoryPage.getProductPrices();

        // Verificamos que cada precio sea menor o igual al siguiente
        for (let i = 0; i < prices.length - 1; i++) {
            expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
        }
    });

    // Generamos una prueba por cada conjunto de productos
    products.cartTestCases.forEach((testCase) => {

        // Utilizamos la descripción del conjunto de datos como nombre de la prueba
        it(`debe agregar y eliminar productos: ${testCase.description}`, async () => {

            // Agregamos cada producto definido en el conjunto de datos
            for (const product of testCase.products) {
                await inventoryPage.addProductToCart(product);
            }

            // Verificamos que el carrito tenga la cantidad esperada
            expect(await cartPage.getCartCount()).toBe(testCase.products.length);

            // Entramos a la página del carrito
            await $('.shopping_cart_link').click();

            // Obtenemos los nombres de los productos del carrito
            const cartProducts = await cartPage.getCartProductNames();

            // Comprobamos que los productos coincidan con los esperados
            expect(cartProducts).toEqual(testCase.products);

            // Eliminamos el primer producto del conjunto
            await cartPage.removeProduct(testCase.products[0]);

            // Verificamos que haya disminuido la cantidad de productos
            expect(await cartPage.getCartCount()).toBe(testCase.products.length - 1);

            // Obtenemos los productos que permanecen en el carrito
            const remainingProducts = await cartPage.getCartProductNames();

            // Comprobamos que permanezcan todos excepto el primero
            expect(remainingProducts).toEqual(testCase.products.slice(1));
        });
    });
});
