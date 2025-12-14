import {expect, test} from '@playwright/test';
import ObjectsPage from './ObjectsPage';
import LoginPage from '../login/LoginPage';

test.describe('Страница объектов (e2e)', () => {
  let objectsPage: ObjectsPage;

  test.beforeEach(async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const validUsername = process.env.AUTH_LOGIN!;
    const validPassword = process.env.AUTH_PASSWORD!;
    await loginPage.login(validUsername, validPassword);
    await expect(loginPage.page).toHaveURL(/\/objects/);

    objectsPage = new ObjectsPage(page);
    await objectsPage.goto();
  });

  test('Страница отображает заголовок и селектор объектов', async ({page}) => {

    await objectsPage.waitForLoaded();
    await expect(objectsPage.title).toHaveText(/Объекты/);
    await expect(objectsPage.select).toBeVisible();
    // Параметры устройства должны появиться после загрузки объекта
    await expect(objectsPage.deviceParameters).toBeVisible({timeout: 5000});
  });

  test('Проверка редиректа на страницу авторизации при отсутствии авторизации', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Не вводим данные для входа и проверяем редирект
    await expect(page).toHaveURL(/\/auth/);
  });

  test('Проверка отображения параметров устройства при выборе объекта', async ({page}) => {
    await objectsPage.waitForLoaded();

    // Выбираем первый объект из списка
    await objectsPage.selectObjectByIndex(0);

    // Проверяем, что параметры устройства отображаются
    await expect(objectsPage.deviceParameters).toBeVisible();
  });

});
