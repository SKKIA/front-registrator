import {test, expect} from '@playwright/test';
import ProfilePage from './ProfilePage';
import LoginPage from "@/e2e/login/LoginPage";


test.describe('Страница профиля', () => {
  let profile: ProfilePage;

  test.beforeEach(async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const validUsername = process.env.AUTH_LOGIN!;
    const validPassword = process.env.AUTH_PASSWORD!;
    await loginPage.login(validUsername, validPassword);
    await expect(loginPage.page).toHaveURL(/\/objects/);


    profile = new ProfilePage(page);
    await profile.goto();
  });

  test('Если пользователь аутентифицирован, то на странице отображается email пользователя и видны кнопки', async ({page}) => {
    // Arrange: мокаем ответ /api/user (GetUserApi -> postApi на user)
    await page.route('**/api/user', async route => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({status: 'ok', data: {email: 'test@example.com', name: 'Test', admin: false}}),
        headers: {'Content-Type': 'application/json'}
      });
    });

    // Act: повторно открываем страницу чтобы сработала инициализация
    await page.reload();

    // Assert
    await expect(page).toHaveURL(/\/profile/);
    // Ждём, пока в элементе профиля появится email (символ @)
    await expect(profile.loginText).toHaveText(/@/, { timeout: 5000 });
    await expect(profile.changePasswordButton).toBeVisible();
    await expect(profile.logoutButton).toBeVisible();
  });

  test('Если пользователь нажимает "Сменить пароль", то происходит переход на страницу смены пароля', async ({page}) => {
    // Arrange: мокаем пользовательский ответ чтобы страница была в состоянии аутентифицированного
    await page.route('**/api/user', async route => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({status: 'ok', data: {email: 'profile@user.test', name: 'P', admin: false}}),
        headers: {'Content-Type': 'application/json'}
      });
    });

    await page.reload();

    // Act
    await profile.clickChangePassword();

    // Assert — страница должна перейти на /profile/ChangePassword
    await expect(page).toHaveURL(/\/profile\/ChangePassword/);
  });

  test('Если пользователь нажимает "Выход", то вызывается API выхода и происходит редирект на /login', async ({page}) => {
    // Arrange: мокаем ответы
    await page.route('**/api/user', async route => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({status: 'ok', data: {email: 'exit@user.test', name: 'X', admin: false}}),
        headers: {'Content-Type': 'application/json'}
      });
    });

    let logoutCalled = false;
    await page.route('**/api/unauthenticated', async route => {
      logoutCalled = true;
      await route.fulfill({
        status: 200,
        body: JSON.stringify({status: 'ok'}),
        headers: {'Content-Type': 'application/json'}
      });
    });

    await page.reload();

    // Act
    await profile.clickLogout();

    // Assert
    expect(logoutCalled).toBe(true);
    await expect(page).toHaveURL(/\/login/);
  });

});
