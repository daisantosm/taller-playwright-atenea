import { test, expect } from "@playwright/test";

test("TC01 verificacion de elementos visuales en pagina de registro", async ({
  page,
}) => {
  await page.goto("http://localhost:3000/");
  await expect(page.locator('input[name="firstName"]')).toBeVisible();
  await expect(page.locator('input[name="lastName"]')).toBeVisible();
  await expect(page.locator('input[name="email"]')).toBeVisible();
  await expect(page.locator('input[name="password"]')).toBeVisible();
  await expect(page.getByTestId("boton-registrarse")).toBeVisible();
  await page.waitForTimeout(5000); // espera 5 segundos
});

test("TC02 Verificar boton de registro deshabilitado", async ({ page }) => {
  await page.goto("http://localhost:3000/");
  await expect(page.getByTestId("boton-registrarse")).toBeDisabled();
});

test("TC03 Verificar boton se habilita", async ({ page }) => {
  await page.goto("http://localhost:3000/");
  await page.fill('input[name="firstName"]', "John");
  await page.fill('input[name="lastName"]', "Doe");
  await page.fill('input[name="email"]', "prueba@mail.com");
  await page.fill('input[name="password"]', "Welcome1234");
  await expect(page.getByTestId("boton-registrarse")).toBeEnabled();
});

test("TC04 Verificar redireccionamiento a pagina de inicio de sesion", async ({
  page,
}) => {
  await page.goto("http://localhost:3000/");
  await page.getByTestId("boton-login-header-signup").click();
  await expect(page).toHaveURL("http://localhost:3000/login");
  await page.waitForTimeout(5000);
});

test("TC05 Verificar registro exitoso con datos validos", async ({ page }) => {
  await page.goto("http://localhost:3000/");
  await page.locator('input[name="firstName"]').fill("John");
  await page.locator('input[name="lastName"]').fill("Doe");
  await page
    .locator('input[name="email"]')
    .fill("prueba" + Date.now().toString() + "@mail.com"); //el mail es aleatrotio para evitar conflictos
  await page.locator('input[name="password"]').fill("Welcome1234");
  await page.getByTestId("boton-registrarse").click();
  await expect(page.getByText("Registro exitoso")).toBeVisible();
  //await expect (page).toHaveURL("http://localhost:3000/login");
});

test("TC06 Verificar que un usuario no pueda registrarse con un correo electronico ya existente", async ({
  page,
}) => {
  const email = "prueba" + Date.now().toString() + "@mail.com";
  await page.goto("http://localhost:3000/");
  await page.locator('input[name="firstName"]').fill("John");
  await page.locator('input[name="lastName"]').fill("Doe");
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill("Welcome1234");
  await page.getByTestId("boton-registrarse").click();
  await expect(page.getByText("Registro exitoso")).toBeVisible();
  await page.goto("http://localhost:3000/");
  await page.locator('input[name="firstName"]').fill("John");
  await page.locator('input[name="lastName"]').fill("Doe");
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill("Welcome1234");
  await page.getByTestId("boton-registrarse").click();
  await expect(page.getByText("Email already in use")).toBeVisible();
  await expect(page.getByText("Registro exitoso")).not.toBeVisible();
  //await expect (page).toHaveURL("http://localhost:3000/login");
});
