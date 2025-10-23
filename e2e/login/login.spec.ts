import { test, expect } from '@playwright/test';
import LoginPage from './LoginPage';


test.describe('Страница авторизации', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Если пользователь вводит валидные данные, то происходит успешная авторизация и редирект на страницу objects', async () => {
    // Arrange
    const validUsername = process.env.AUTH_LOGIN!;
    const validPassword = process.env.AUTH_PASSWORD!;

    // Act
    await loginPage.login(validUsername, validPassword);

    // Assert
    await expect(loginPage.page).toHaveURL(/\/objects/);
    expect(loginPage.isLoggedIn()).toBe(true);
  });

})