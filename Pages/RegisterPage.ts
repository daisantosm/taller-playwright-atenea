import { Page, Locator } from "@playwright/test";

export class RegisterPage {
  //generamos la clase RegisterPage yluego generar una instancia del objeto page.
  // El page es el control hacia el navegador, es la referencia para interactuar con los elementos de la pagina.
  // Luego generamos los localizadores de los elementos de la pagina, para poder interactuar con ellos en los test.
  // Luego generamos los metodos para interactuar con los elementos de la pagina, como completar el formulario de registro, hacer click en el boton de registro, etc.
  readonly page: Page; // page en minuscula es una variable de tipo Page, es la referencia para interactuar con los elementos de la pagina, es el control hacia el navegador
  readonly firstNameInput: Locator; // los localizadores de los elementos de la pagina, para poder interactuar con ellos en los test, es la referencia a los elementos de la pagina
  readonly lastNameInput: Locator; // el localizador del input de apellido, es la referencia al elemento de la pagina
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly registerButton: Locator;
  readonly loginButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    //inicializa los elementos, sin eso la clase no es nada, es una caja vacia
    this.page = page; // cuando incializamos la clase le pasamos el page, es el control hacia el navegador
    this.firstNameInput = page.locator('input[name="firstName"]'); // localizadores de los elementos
    this.lastNameInput = page.locator('input[name="lastName"]'); // la referencia this es la mira, hace referencia a los elementos en la clase
    this.emailInput = page.locator('input[name="email"]'); //el page.locator es el localizador de playwright
    this.passwordInput = page.locator('input[name="password"]');
    this.registerButton = page.getByTestId("boton-registrarse");
    this.loginButton = page.getByTestId("boton-login-header-signup");
    this.successMessage = page.getByText("Registro exitoso");
  }
  async visitarPaginaRegistro() {
    // metodo para visitar la pagina de registro, es un metodo asincrono porque tiene que esperar a que la pagina cargue completamente
    await this.page.goto("http://localhost:3000/"); //visita la pagina de registro
    await this.page.waitForLoadState("networkidle"); //espera a que la pagina cargue completamente
  }

  async visitarPaginaLogin() {
    await this.page.goto("http://localhost:3000/login"); //visita la pagina de login
    await this.page.waitForLoadState("networkidle"); //espera a que la pagina cargue completamente
  }

  async completarFormularioRegistro(usuario: {
    nombre: string;
    apellido: string;
    email: string;
    password: string;
  }) {
    await this.firstNameInput.fill(usuario.nombre); // completa el input de nombre con el valor del json
    await this.lastNameInput.fill(usuario.apellido); // completa el input de apellido con el valor del json
    await this.emailInput.fill(usuario.email); // completa el input de email con el valor del json
    await this.passwordInput.fill(usuario.password); // completa el input de password con el valor del json
  }

  async hacerClickEnElBotonDeRegistro() {
    await this.registerButton.click();
  }

  async hacerClickEnElBotonDeLogin() {
    await this.loginButton.click();
  }
  async completarYHacerClickEnElBotonDeRegistro(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
  ) {
    await this.completarFormularioRegistro({
      nombre: firstName,
      apellido: lastName,
      email: email,
      password: password,
    });
    await this.hacerClickEnElBotonDeRegistro();
  }
}

// hook - before each -- bloque de codigos que se ejcuta antes de cada test
