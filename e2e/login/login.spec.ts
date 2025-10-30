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

  test('Если вводятся неверные данные, показывается ошибка и остаемся на странице логина', async () => {
    // Arrange
    const invalidUsername = 'invalid_user_xyz';
    const invalidPassword = 'wrong_password_xyz';

    // Act
    await loginPage.login(invalidUsername, invalidPassword);

    // Assert
    await expect(loginPage.page).toHaveURL(/\/login/);
    const err = await loginPage.getErrorMessage();
    expect(err).toBeTruthy(); // проверяем, что сообщение об ошибке присутствует
  });

  test('Ссылка на регистрацию ведет на страницу регистрации', async () => {
    // Act
    await loginPage.toRegistrationLink.click();

    // Assert
    await expect(loginPage.page).toHaveURL(/\/register/);
  });

  // Добавленные тесты
  test('Форма содержит поля username, password и кнопку отправки', async () => {
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();
  });

  test('Нельзя войти с пустыми полями — показывается ошибка и остаёмся на /login', async () => {
    // Act
    await loginPage.submitButton.click();

    // Assert
    await expect(loginPage.page).toHaveURL(/\/login/);
    const err = await loginPage.getErrorMessage();
    expect(err).toBeTruthy();
  });

  test('Нельзя войти без пароля — показывается ошибка и остаёмся на /login', async () => {
    // Arrange
    const validUsername = process.env.AUTH_LOGIN!;

    // Act
    await loginPage.usernameInput.fill(validUsername);
    await loginPage.passwordInput.fill(''); // пустой пароль
    await loginPage.submitButton.click();

    // Assert
    await expect(loginPage.page).toHaveURL(/\/login/);
    const err = await loginPage.getErrorMessage();
    expect(err).toBeTruthy();
  });

})