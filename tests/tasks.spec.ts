import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import { TasksPage } from '../pages/taskspage';
import { tasks_data } from '../test-data/tasks.data';

test.describe('Task Management Module', () => {
  let loginPage: LoginPage;
  let tasksPage: TasksPage;

  test.beforeEach(async ({ page, request }) => {
    // Reset the dummy application's data before each test.
    await request.post('/api/reset');
    loginPage = new LoginPage(page);
    tasksPage = new TasksPage(page);
    await loginPage.goto();
    await loginPage.login();
  });

  // ---------------------------------------------------------------------------
  // TASK.MODULE-001 - Verify default tasks are displayed
  // ---------------------------------------------------------------------------
  test('TASK.MODULE-001 - Verify default tasks are displayed', async ({ page }) => {
    await tasksPage.verifyTaskVisible('Review test cases');
    await tasksPage.verifyTaskVisible('Update documentation');
    await expect(page.locator('#task-table-body tr')).toHaveCount(2);
  });

  // ---------------------------------------------------------------------------
  // TASK.MODULE-002 - Add a new task
  // ---------------------------------------------------------------------------
  test('TASK.MODULE-002 - Add a new task', async () => {
    await tasksPage.addTask(
      tasks_data.newTask.title,
      tasks_data.newTask.description
    );

    await tasksPage.verifyTaskVisible(tasks_data.newTask.title);
  });

  // ---------------------------------------------------------------------------
  // TASK.MODULE-003 - Search for an existing task
  // ---------------------------------------------------------------------------
  test('TASK.MODULE-003 - Search for an existing task', async () => {
    await tasksPage.searchTask(tasks_data.search.existingTask);

    await tasksPage.verifyTaskVisible(tasks_data.search.existingTask);
    await expect(await tasksPage.getTaskRow('Update documentation')).toHaveCount(0);
  });

  // ---------------------------------------------------------------------------
  // TASK.MODULE-004 - Verify empty state for an unmatched search
  // ---------------------------------------------------------------------------
  test('TASK.MODULE-004 - Verify empty state for an unmatched search', async ({ page }) => {
    await tasksPage.searchTask(tasks_data.search.missingTask);

    await expect(page.locator('#empty-state')).toBeVisible();
    await expect(page.locator('#task-table-body tr')).toHaveCount(0);
  });

  // ---------------------------------------------------------------------------
  // TASK.MODULE-005 - Filter tasks by status
  // ---------------------------------------------------------------------------
  test('TASK.MODULE-005 - Filter tasks by status', async ({ page }) => {
    await tasksPage.filterByStatus('Completed');

    await tasksPage.verifyTaskVisible('Update documentation');
    await expect(await tasksPage.getTaskRow('Review test cases')).toHaveCount(0);
    await expect(page.locator('#task-table-body tr')).toHaveCount(1);
  });

  // ---------------------------------------------------------------------------
  // TASK.MODULE-006 - Complete a pending task
  // ---------------------------------------------------------------------------
  test('TASK.MODULE-006 - Complete a pending task', async () => {
    const taskRow = await tasksPage.getTaskRow('Review test cases');
    await taskRow.getByRole('button', { name: 'Complete' }).click();
    await expect(taskRow.locator('.status')).toHaveText('Completed');
  });

  // ---------------------------------------------------------------------------
  // TASK.MODULE-007 - Delete a task
  // ---------------------------------------------------------------------------
  test('TASK.MODULE-007 - Delete a task', async ({ page }) => {
    const taskRow = await tasksPage.getTaskRow('Review test cases');
    await taskRow.getByRole('button', { name: 'Delete' }).click();

    await expect(await tasksPage.getTaskRow('Review test cases')).toHaveCount(0);
    await expect(page.locator('#task-table-body tr')).toHaveCount(1);
  });
});