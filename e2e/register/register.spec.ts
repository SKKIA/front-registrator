import { test, expect } from '@playwright/test';
import RegisterPage from './RegisterPage';

// Тесты страницы регистрации с моками сетевых запросов

test.describe('Страница регистрации', () => {
  let registerPage: RegisterPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await registerPage.goto();
  });

  test('Если поль��ователь вводит корректные данные, то происходит успешная регистрация и редирект на /login', async ({ page }) => {
    // Arrange
    await page.route('**/api/register', async route => {
      const request = route.request();
      const post = await request.postDataJSON();
      // Простая проверка тела
      if (post && post.username && post.password) {
        await route.fulfill({ status: 200, body: JSON.stringify({}), headers: { 'Content-Type': 'application/json' } });
      } else {
        await route.fulfill({ status: 400, body: 'bad', headers: { 'Content-Type': 'text/plain' } });
      }
    });

    await page.route('**/api/login', async route => {
      const request = route.request();
      const post = await request.postDataJSON();
      if (post && post.username && post.password) {
        await route.fulfill({ status: 200, body: JSON.stringify({}), headers: { 'Content-Type': 'application/json' } });
      } else {
        await route.fulfill({ status: 401, body: 'unauthorized', headers: { 'Content-Type': 'text/plain' } });
      }
    });

    const username = 'new_user_xyz';
    const password = 'strong_password_xyz';

    // Act
    await registerPage.usernameInput.fill(username);
    await registerPage.passwordInput.fill(password);
    await registerPage.passwordRepeatInput.fill(password);
    await registerPage.submitButton.click();

    // Assert — RegisterWidget делает redirect на /login после успешной регистрации
    await expect(page).toHaveURL(/\/login/);
    expect(registerPage.isRegistered()).toBe(true);
  });

  test('Если сервер отвечает ошибкой при регистрации, то отображается сообщение об ошибке и остаёмся на /register', async ({ page }) => {
    // Arrange
    await page.route('**/api/register', async route => {
      await route.fulfill({ status: 400, body: 'creation of a new user failed', headers: { 'Content-Type': 'text/plain' } });
    });

    const username = 'existing_user';
    const password = 'pwd';

    // Act
    await registerPage.usernameInput.fill(username);
    await registerPage.passwordInput.fill(password);
    await registerPage.passwordRepeatInput.fill(password);
    await registerPage.submitButton.click();

    // Assert
    await expect(page).toHaveURL(/\/register/);
    const err = await registerPage.getErrorMessage();
    expect(err).toBeTruthy();
  });

  test('Если пароли не совпадают, то сетевой запрос не отправляется и показывается сообщение об ошибке', async ({ page }) => {
    // Arrange
    let registerCalled = false;
    await page.route('**/api/register', async route => {
      registerCalled = true;
      await route.fulfill({ status: 200, body: JSON.stringify({}), headers: { 'Content-Type': 'application/json' } });
    });

    // Act
    await registerPage.usernameInput.fill('any');
    await registerPage.passwordInput.fill('a');
    await registerPage.passwordRepeatInput.fill('b');
    await registerPage.submitButton.click();

    // Assert
    await expect(page).toHaveURL(/\/register/);
    const err = await registerPage.getErrorMessage();
    expect(err).toBeTruthy();
    expect(registerCalled).toBe(false);
  });

});
