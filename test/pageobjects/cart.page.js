
class CartPage {

    // Localizamos todos los productos que aparecen dentro del carrito
    get cartItems() {
        return $$('.cart_item');
    }

    // Localizamos los nombres de los productos del carrito
    get cartItemNames() {
        return $$('.inventory_item_name');
    }

    // Localizamos el indicador de cantidad de productos
    get cartBadge() {
        return $('.shopping_cart_badge');
    }

    // Localizamos los botones para eliminar productos
    get removeButtons() {
        return $$('button.cart_button');
    }

    // Obtenemos los nombres de todos los productos del carrito
    async getCartProductNames() {

        // Obtenemos todos los productos disponibles en el carrito
        const products = await this.cartItems;

        // Creamos un arreglo vacío para guardar los nombres
        const productNames = [];

        // Recorremos cada producto del carrito
        for (const product of products) {

            // Obtenemos el nombre del producto actual
            const name = await product.$('.inventory_item_name').getText();

            // Guardamos el nombre en el arreglo
            productNames.push(name);
        }

        // Devolvemos los nombres encontrados
        return productNames;
    }

    // Obtenemos la cantidad de productos indicada en el carrito
    async getCartCount() {

        // Comprobamos si existe el indicador de cantidad
        const badgeExists = await this.cartBadge.isExisting();

        // Si no existe, significa que el carrito está vacío
        if (!badgeExists) {
            return 0;
        }

        // Obtenemos el texto del indicador
        const count = await this.cartBadge.getText();

        // Convertimos el texto a un número entero
        return parseInt(count, 10);
    }

   
        // Eliminamos un producto del carrito utilizando XPath
    async removeProduct(productName) {

        // Buscamos el producto por su nombre dentro del carrito
        const product = await $(
            `//div[@data-test="inventory-item"][.//*[@data-test="inventory-item-name" and normalize-space(.)="${productName}"]]`
        );

        // Verificamos que el producto exista
        if (!(await product.isExisting())) {
            throw new Error(`No se encontró el producto en el carrito: ${productName}`);
        }

        // Localizamos el botón Remove dentro del producto
        const removeButton = await product.$(
            './/button[normalize-space(.)="Remove"]'
        );

        // Eliminamos el producto
        await removeButton.click();
    }
}

// Exportamos una instancia para utilizarla en las pruebas
module.exports = new CartPage();
