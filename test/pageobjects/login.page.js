
class LoginPage {

    // Localizamos el campo de usuario
    get usernameInput() {
        return $('[data-test="username"]');
    }

    // Localizamos el campo de contraseña
    get passwordInput() {
        return $('[data-test="password"]');
    }

    // Localizamos el botón de inicio de sesión
    get loginButton() {
        return $('[data-test="login-button"]');
    }

    // Abrimos la página de SauceDemo
    async open() {
        await browser.url('https://www.saucedemo.com/');
    }

    // Iniciamos sesión con las credenciales recibidas
    async login(username, password) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }
}

// Exportamos una instancia para utilizarla en los archivos de pruebas
module.exports = new LoginPage();
