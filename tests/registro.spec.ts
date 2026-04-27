import { test, expect } from "@playwright/test";
import { RegisterPage } from "../Pages/RegisterPage";
import TestData from "../Data/testData.json"; //importa los datos de prueba

let registerPage: RegisterPage; // declara una variable de tipo RegisterPage

test.beforeEach(async ({ page }) => {
  //hook que se ejecuta antes de cada test
  registerPage = new RegisterPage(page); // crea una instancia de la clase RegisterPage
  await registerPage.visitarPaginaRegistro(); //navega a la pagina de registro
});

test("TC01 verificacion de elementos visuales en pagina de registro", async ({
  page,
}) => {
  await expect(registerPage.firstNameInput).toBeVisible(); //verifica que el elemento sea visible
  await expect(registerPage.lastNameInput).toBeVisible();
  await expect(registerPage.emailInput).toBeVisible();
  await expect(registerPage.passwordInput).toBeVisible();
  await expect(registerPage.registerButton).toBeVisible();
  await page.waitForTimeout(5000); // espera 5 segundos
});

test("TC02 Verificar boton de registro deshabilitado", async ({ page }) => {
  await expect(registerPage.registerButton).toBeDisabled();
});

test("TC03 Verificar boton se habilita", async ({ page }) => {
  await registerPage.completarFormularioRegistro(TestData.UsuarioValido); // completa el formulario de registro con los datos del json
  await expect(registerPage.registerButton).toBeEnabled();
});

test("TC04 Verificar redireccionamiento a pagina de inicio de sesion", async ({
  page,
}) => {
  await registerPage.hacerClickEnElBotonDeLogin();
  await expect(page).toHaveURL("http://localhost:3000/login");
  await page.waitForTimeout(5000);
});

test("TC05 Verificar registro exitoso con datos validos", async ({ page }) => {
  await registerPage.completarYHacerClickEnElBotonDeRegistro(
    "Jonh",
    "Doe",
    "prueba" + Date.now().toString() + "@mail.com",
    "Welcome1234",
  );
  await expect(registerPage.successMessage).toBeVisible();
  //await expect (page).toHaveURL("http://localhost:3000/login");
});

test("TC06 Verificar que un usuario no pueda registrarse con un correo electronico ya existente", async ({
  page,
}) => {
  const email = "prueba" + Date.now().toString() + "@mail.com"; //genera un correo electronico unico para cada test
  await registerPage.completarYHacerClickEnElBotonDeRegistro(
    "Jonh",
    "Doe",
    email,
    "Welcome1234",
  );
  await expect(page.getByText("Registro exitoso")).toBeVisible();
  await registerPage.visitarPaginaRegistro();
  await registerPage.completarYHacerClickEnElBotonDeRegistro(
    "Jonh",
    "Doe",
    email,
    "Welcome1234",
  );
  await expect(page.getByText("Email already in use")).toBeVisible();
  await expect(page.getByText("Registro exitoso")).not.toBeVisible();
  //await expect (page).toHaveURL("http://localhost:3000/login");
});
