import { test, expect } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import TestData from "../Data/loginData.json"; //importa los datos de prueba
import { DashboardPage } from "../Pages/DashboardPage";

let loginPage: LoginPage; //creamos una variable global para la clase LoginPage, para poder usarla en los test, es la referencia a la clase LoginPage
let dashboardPage: DashboardPage; //creamos una variable global para la clase DashboardPage, para poder usarla en los test, es la referencia a la clase DashboardPage

test.beforeEach(async ({ page }) => {
  //la inicializamos antes de cada test, para que cada test tenga una instancia nueva de la clase LoginPage, y no se compartan los datos entre los test, es un hook que se ejecuta antes de cada test
  loginPage = new LoginPage(page);
  dashboardPage = new DashboardPage(page);
  await loginPage.visitarPaginaLogin();
});

test("TC07 Verificar elementos visuales en pagina de login", async ({
  page,
}) => {
  await expect(loginPage.emailInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
  await expect(loginPage.linkRegistrarseLogin).toBeVisible();
  await expect(loginPage.crearCuentaHeader).toBeVisible();
  await page.waitForTimeout(5000);
});

test("TC08 Login con credenciales validas", async ({ page }) => {
  await loginPage.completarYHacerClickEnElBotonDeLogin(TestData.Usuario2);
  await expect(dashboardPage.dashboardTitle).toBeVisible();
  await page.waitForTimeout(5000);
});
