import { Page, Locator } from "@playwright/test";

export class DashboardPage {
  readonly page: Page;
  readonly dashboardTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardTitle = page.getByTestId("titulo-dashboard");
  }

  async visitDahsboard() {
    (await this.page.goto("http://localhost:3000/dashboard"),
      await this.page.waitForLoadState("networkidle")); // espera a que la pagina cargue completamente, es decir, que no haya peticiones de red pendientes, es una buena practica para evitar errores de elementos no encontrados o interacciones fallidas por que la pagina no cargo completamente
  }
}
