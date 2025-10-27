import { Page} from "@playwright/test";

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(url: string) {
    await this.page.goto(url);
  }

  async waitForElement(selector: string) {
    await this.page.waitForSelector(selector, { state: "visible" });
  }

  async getTitle() {
    return this.page.title();
  }
}
