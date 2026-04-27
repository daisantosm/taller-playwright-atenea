import { Page, Locator } from "@playwright/test";

export class LoginPage {
  //generamos la clase RegisterPage yluego generar una instancia del objeto page.
  // El page es el control hacia el navegador, es la referencia para interactuar con los elementos de la pagina.
  // Luego generamos los localizadores de los elementos de la pagina, para poder interactuar con ellos en los test.
  // Luego generamos los metodos para interactuar con los elementos de la pagina, como completar el formulario de registro, hacer click en el boton de registro, etc.
  readonly page: Page; // page en minuscula es una variable de tipo Page, es la referencia para interactuar con los elementos de la pagina, es el control hacia el navegador
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly linkRegistrarseLogin: Locator;
  readonly crearCuentaHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('input[name="email"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByTestId("boton-login");
    this.linkRegistrarseLogin = page.getByRole("link", { name: "Registrarse" });
    this.crearCuentaHeader = page.getByTestId("boton-signup-header");
  }

  async visitarPaginaLogin() {
    (await this.page.goto("http://localhost:3000/login"),
      await this.page.waitForLoadState("networkidle")); // espera a que la pagina cargue completamente, es decir, que no haya peticiones de red pendientes, es una buena practica para evitar errores de elementos no encontrados o interacciones fallidas por que la pagina no cargo completamente
  }

  async completarFormularioLogin(usuario: { email: string; password: string }) {
    await this.emailInput.fill(usuario.email); // completa el input de email con el valor del json
    await this.passwordInput.fill(usuario.password); // completa el input de password con el valor del json
  }

  async hacerClickEnElBotonDeLogin() {
    await this.loginButton.click();
  }
  async completarYHacerClickEnElBotonDeLogin(usuario: {
    email: string;
    password: string;
  }) {
    await this.completarFormularioLogin(usuario);
    await this.hacerClickEnElBotonDeLogin();
  }
}
