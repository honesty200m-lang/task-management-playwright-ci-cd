import { Page, expect } from '@playwright/test';
import { tasks_locators } from '../locators/tasks.locators';

export class TasksPage {
  constructor(private page: Page) {}

  async addTask(title: string, description: string) {
    await this.page.locator(tasks_locators.task_title).fill(title);
    await this.page.locator(tasks_locators.task_description).fill(description);
    await this.page.locator(tasks_locators.add_task_button).click();
  }

  async searchTask(value: string) {
    await this.page.locator(tasks_locators.search_bar).fill(value);
  }

  async filterByStatus(status: string) {
    await this.page.locator(tasks_locators.status_filter).selectOption(status);
  }

  async getTaskRow(title: string) {
    return this.page.locator(tasks_locators.task_rows).filter({ hasText: title });
  }

  async verifyTaskVisible(title: string) {
    await expect(await this.getTaskRow(title)).toBeVisible();
  }
}