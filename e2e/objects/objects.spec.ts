import {expect, test} from '@playwright/test';
import ObjectsPage from './ObjectsPage';
import LoginPage from '../login/LoginPage';

test.describe('Страница объектов (e2e)', () => {
  let objectsPage: ObjectsPage;

  test.beforeEach(async ({page}) => {
    const login = new LoginPage(page);
    await login.goto();
    const validUsername = process.env.AUTH_LOGIN!;
    const validPassword = process.env.AUTH_PASSWORD!;
    await login.login(validUsername, validPassword);

    objectsPage = new ObjectsPage(page);
    await objectsPage.goto();
  });

  test('Страница отображает заголовок и селектор объектов', async ({page}) => {
    // Мокаем список объектов API
    await page.route('**/api/objects', async route => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({status: 'ok', data: ['1', '2', '3']}),
        headers: {'Content-Type': 'application/json'}
      });
    });

    // Мокаем ответ GetObject для выбранного объекта
    await page.route('**/api/object/1', async route => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({status: 'ok',
          object: {
            id: '1',
            name: 'Object 1',
            onlineState: {online: true, howLong: 0},
            type: 'type',
            comment: '',
            address: '',
            memoryState: {},
            periodCollectDate: 0,
            ratio: 1,
            measurementUnit: 'unit',
            graphUpdateFrequency: 0
          }
        }),
        headers: {'Content-Type': 'application/json'}
      });
    });

    await page.reload();

    await objectsPage.waitForLoaded();
    await expect(objectsPage.title).toHaveText(/Объекты/);
    await expect(objectsPage.select).toBeVisible();
    // Параметры устройства должны появиться после загрузки объекта
    await expect(objectsPage.deviceParameters).toBeVisible({timeout: 5000});
  });

  test('Выбор объекта обновляет параметры (имитация)', async ({page}) => {
    // Мокаем список объектов
    await page.route('**/api/objects', async route => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({status: 'ok', data: ['10']}),
        headers: {'Content-Type': 'application/json'}
      });
    });

    // Мокаем GetObject для id=10
    await page.route('**/api/object/10', async route => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({status: 'ok',
          object: {
            id: '10',
            name: 'Object 10',
            onlineState: {online: true, howLong: 0},
            type: 'type',
            comment: '',
            address: '',
            memoryState: {},
            periodCollectDate: 0,
            ratio: 1,
            measurementUnit: 'unit',
            graphUpdateFrequency: 0
          }
        }),
        headers: {'Content-Type': 'application/json'}
      });
    });

    await page.reload();
    await objectsPage.waitForLoaded();

    await expect(objectsPage.deviceParameters).toBeVisible({timeout: 5000});
  });

});

