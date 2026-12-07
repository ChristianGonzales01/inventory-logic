
class InventoryPage {

    // Localizamos el selector para ordenar los productos
    get sortDropdown() {
        return $('.product_sort_container');
    }

    // Localizamos todos los productos del inventario
    get inventoryItems() {
        return $$('.inventory_item');
    }

    // Localizamos los precios de todos los productos
    get productPrices() {
        return $$('.inventory_item_price');
    }

    // Ordenamos los productos por precio de menor a mayor
    async sortByPriceLowToHigh() {
        await this.sortDropdown.selectByAttribute('value', 'lohi');
    }

    // Obtenemos los precios de todos los productos
    async getProductPrices() {

        // Obtenemos todos los elementos que contienen precios
        const prices = await this.productPrices;

        // Creamos un arreglo vacío para guardar los precios
        const numericPrices = [];

        // Recorremos cada precio del inventario
        for (const price of prices) {

            // Obtenemos el precio como texto
            const text = await price.getText();

            // Eliminamos el símbolo de dólar y convertimos a número
            numericPrices.push(parseFloat(text.replace('$', '')));
        }

        // Devolvemos los precios convertidos a números
        return numericPrices;
    }

          // Agregamos un producto al carrito utilizando XPath
    async addProductToCart(productName) {

        // Buscamos el producto mediante su atributo data-test
        const product = await $(
            `//div[@data-test="inventory-item"][.//*[@data-test="inventory-item-name" and normalize-space(.)="${productName}"]]`
        );

        // Verificamos que el producto exista
        if (!(await product.isExisting())) {
            throw new Error(`No se encontró el producto: ${productName}`);
        }

        // Localizamos el botón Add to cart dentro del producto
        const addButton = await product.$(
            './/button[normalize-space(.)="Add to cart"]'
        );

        // Agregamos el producto al carrito
        await addButton.click();
    }

    // Obtenemos los nombres de todos los productos
    async getProductNames() {

        // Obtenemos los productos disponibles
        const products = await this.inventoryItems;

        // Creamos un arreglo vacío para guardar los nombres
        const productNames = [];

        // Recorremos cada producto del inventario
        for (const product of products) {

            // Obtenemos el nombre del producto actual
            const name = await product.$('.inventory_item_name').getText();

            // Guardamos el nombre en el arreglo
            productNames.push(name);
        }

        // Devolvemos los nombres encontrados
        return productNames;
    }
        // Eliminamos los productos que ya estén en el carrito
    async clearCart() {

        // Obtenemos todos los productos del inventario
        const products = await this.inventoryItems;

        // Recorremos cada producto
        for (const product of products) {

            // Localizamos el botón del producto
            const button = await product.$('button.btn_inventory');

            // Obtenemos el texto del botón
            const buttonText = await button.getText();

            // Si dice Remove, significa que ya está agregado
            if (buttonText === 'Remove') {

                // Eliminamos el producto del carrito
                await button.click();
            }
        }
    }
}

// Exportamos una instancia para reutilizarla en las pruebas
module.exports = new InventoryPage();
