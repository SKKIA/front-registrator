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
    // Arrange
    // Act

    // Assert
    await expect(page).toHaveURL(/\/profile/);
    // Ждём, пока в элементе профиля появится email (символ @)
    await expect(profile.loginText).toHaveText(/@/, { timeout: 5000 });
    await expect(profile.changePasswordButton).toBeVisible();
    await expect(profile.logoutButton).toBeVisible();
  });

  test('Если пользователь нажимает "Сменить пароль", то происходит переход на страницу смены пароля', async ({page}) => {
    // Arrange
    // Act
    await profile.clickChangePassword();

    // Assert — страница должна перейти на /profile/ChangePassword
    await expect(page).toHaveURL(/\/profile\/ChangePassword/);
  });

  test('Если пользователь нажимает "Выход", то вызывается API выхода и происходит редирект на /login', async ({page}) => {
    // Arrange
    // Act
    await profile.clickLogout();

    // Assert
    await expect(page).toHaveURL(/\/login/);
  });

});
