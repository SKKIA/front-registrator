# API Документация Front-Registrator

## Содержание

1. [Введение](#введение)
2. [Базовые типы и функции](#базовые-типы-и-функции)
3. [Аутентификация](#аутентификация)
4. [Профиль пользователя](#профиль-пользователя)
5. [Управление объектами](#управление-объектами)
6. [Состояние объектов](#состояние-объектов)
7. [Данные для графиков](#данные-для-графиков)
8. [Административные API](#административные-api)
   - [Конфигурации](#конфигурации)
   - [Объекты](#объекты-администратора)
   - [Пользователи](#пользователи)
9. [Обработка ошибок](#обработка-ошибок)

## Введение

Данная документация описывает API методы, используемые в проекте Front-Registrator для взаимодействия с серверной частью. Все API методы возвращают стандартизированный ответ, содержащий статус выполнения запроса, опциональное сообщение и данные (если применимо).

## Базовые типы и функции

### Типы ответов API

```typescript
// Статус ответа API
export type IApiResponseStatus = 'ok' | 'unlogin' | 'error';

// Сообщение ответа API
export type IApiResponseMessage = string | undefined;

// Результат запроса API
type IResult<T> = {
  data: T | undefined,
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
}
```

### Базовые функции API

#### getApi

```typescript
async function getApi<ApiResult>(
  address: string,
  queue?: { [key: string]: string } | undefined,
  body?: Object | undefined,
): Promise<IResult<ApiResult>>
```

**Описание**: Выполняет GET-запрос к указанному эндпоинту API.

**Параметры**:
- `address` - Адрес эндпоинта API (без базового URL)
- `queue` - Опциональные параметры запроса в виде объекта
- `body` - Опциональное тело запроса

**Возвращает**: Promise с результатом запроса, содержащий статус, сообщение и данные.

**Пример использования**:
```typescript
const response = await getApi<string[]>("objects");
if (response.status === 'ok') {
  console.log(response.data); // массив идентификаторов объектов
}
```

#### postApi

```typescript
async function postApi<ApiResult>(
  address: string,
  queue?: { [key: string]: string } | undefined,
  body?: Object | undefined,
): Promise<IResult<ApiResult>>
```

**Описание**: Выполняет POST-запрос к указанному эндпоинту API.

**Параметры**:
- `address` - Адрес эндпоинта API (без базового URL)
- `queue` - Опциональные параметры запроса в виде объекта
- `body` - Опциональное тело запроса

**Возвращает**: Promise с результатом запроса, содержащий статус, сообщение и данные.

**Пример использования**:
```typescript
const response = await postApi<null>(
  "login",
  undefined,
  {username: "user", password: "password"}
);
if (response.status === 'ok') {
  console.log("Авторизация успешна");
}
```

#### putApi

```typescript
async function putApi<ApiResult>(
  address: string,
  queue?: { [key: string]: string } | undefined,
  body?: Object | undefined,
): Promise<IResult<ApiResult>>
```

**Описание**: Выполняет PUT-запрос к указанному эндпоинту API.

**Параметры**:
- `address` - Адрес эндпоинта API (без базового URL)
- `queue` - Опциональные параметры запроса в виде объекта
- `body` - Опциональное тело запроса

**Возвращает**: Promise с результатом запроса, содержащий статус, сообщение и данные.

**Пример использования**:
```typescript
const response = await putApi<null>(
  `object/${objectId}`,
  undefined,
  {name: "Новое имя объекта"}
);
if (response.status === 'ok') {
  console.log("Объект успешно обновлен");
}
```

## Аутентификация

### LoginApi

```typescript
async function LoginApi(
  login: string, 
  password: string
): Promise<{ 
  status: IApiResponseStatus, 
  message?: IApiResponseMessage 
}>
```

**Описание**: Выполняет аутентификацию пользователя с указанными учетными данными.

**Параметры**:
- `login` - Имя пользователя
- `password` - Пароль пользователя

**Возвращает**: Promise с результатом операции, содержащий статус и опциональное сообщение.

**Пример использования**:
```typescript
const response = await LoginApi("user@example.com", "password123");
if (response.status === 'ok') {
  console.log("Авторизация успешна");
} else {
  console.error("Ошибка авторизации:", response.message);
}
```

### RegisterApi

```typescript
async function RegisterApi(
  login: string, 
  password: string
): Promise<{ 
  status: IApiResponseStatus, 
  message?: IApiResponseMessage 
}>
```

**Описание**: Регистрирует нового пользователя с указанными учетными данными.

**Параметры**:
- `login` - Имя пользователя
- `password` - Пароль пользователя

**Возвращает**: Promise с результатом операции, содержащий статус и опциональное сообщение.

**Пример использования**:
```typescript
const response = await RegisterApi("newuser@example.com", "securepassword");
if (response.status === 'ok') {
  console.log("Регистрация успешна");
} else {
  console.error("Ошибка регистрации:", response.message);
}
```

### LogOutApi

```typescript
async function LogOutApi(): Promise<{ 
  status: IApiResponseStatus, 
  message?: IApiResponseMessage 
}>
```

**Описание**: Выполняет выход пользователя из системы.

**Возвращает**: Promise с результатом операции, содержащий статус и опциональное сообщение.

**Пример использования**:
```typescript
const response = await LogOutApi();
if (response.status === 'ok') {
  console.log("Выход выполнен успешно");
} else {
  console.error("Ошибка при выходе:", response.message);
}
```

## Профиль пользователя

### GetUserApi

```typescript
async function GetUserApi(): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  data?: { email: string, name: string, admin: boolean }
}>
```

**Описание**: Получает информацию о текущем авторизованном пользователе.

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и данные пользователя.

**Пример использования**:
```typescript
const response = await GetUserApi();
if (response.status === 'ok' && response.data) {
  console.log("Информация о пользователе:", response.data);
  console.log("Email:", response.data.email);
  console.log("Имя:", response.data.name);
  console.log("Администратор:", response.data.admin ? "Да" : "Нет");
} else {
  console.error("Ошибка получения данных пользователя:", response.message);
}
```

### ChangePasswordApi

```typescript
async function ChangePasswordApi(
  oldPassword: string, 
  newPassword: string
): Promise<{ 
  status: IApiResponseStatus, 
  message?: IApiResponseMessage 
}>
```

**Описание**: Изменяет пароль текущего авторизованного пользователя.

**Параметры**:
- `oldPassword` - Текущий пароль пользователя
- `newPassword` - Новый пароль пользователя

**Возвращает**: Promise с результатом операции, содержащий статус и опциональное сообщение.

**Пример использования**:
```typescript
const response = await ChangePasswordApi("oldpassword", "newpassword");
if (response.status === 'ok') {
  console.log("Пароль успешно изменен");
} else {
  console.error("Ошибка изменения пароля:", response.message);
}
```

## Управление объектами

### GetAllObjectsApi

```typescript
async function GetAllObjectsApi(): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  objects?: string[]
}>
```

**Описание**: Получает список идентификаторов всех доступных объектов.

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и массив идентификаторов объектов.

**Пример использования**:
```typescript
const response = await GetAllObjectsApi();
if (response.status === 'ok' && response.objects) {
  console.log("Список объектов:", response.objects);
} else {
  console.error("Ошибка получения списка объектов:", response.message);
}
```

### GetObjectApi

```typescript
async function GetObjectApi(id: string): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  object?: IObject
}>
```

**Описание**: Получает детальную информацию об объекте по его идентификатору.

**Параметры**:
- `id` - Идентификатор объекта

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и данные объекта.

**Пример использования**:
```typescript
const response = await GetObjectApi("12345");
if (response.status === 'ok' && response.object) {
  console.log("Информация об объекте:", response.object);
  console.log("Имя:", response.object.name);
  console.log("Статус онлайн:", response.object.state.isOnline ? "Да" : "Нет");
} else {
  console.error("Ошибка получения информации об объекте:", response.message);
}
```

### UpdateObjectApi

```typescript
async function UpdateObjectApi(object: IObject): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage
}>
```

**Описание**: Обновляет информацию об объекте.

**Параметры**:
- `object` - Объект с обновленными данными

**Возвращает**: Promise с результатом операции, содержащий статус и опциональное сообщение.

**Пример использования**:
```typescript
const objectToUpdate = {
  id: "12345",
  name: "Новое имя объекта",
  comment: "Новый комментарий",
  address: "Новый адрес",
  periodCollectDate: 60,
  ratio: 10,
  measurementUnit: "Вт",
  graphUpdateFrequency: 30,
  // другие необходимые поля
};

const response = await UpdateObjectApi(objectToUpdate);
if (response.status === 'ok') {
  console.log("Объект успешно обновлен");
} else {
  console.error("Ошибка обновления объекта:", response.message);
}
```

### NewObjectApi

```typescript
async function NewObjectApi(id: string): Promise<{ 
  status: IApiResponseStatus, 
  message?: IApiResponseMessage 
}>
```

**Описание**: Аутентифицирует новый объект с указанным идентификатором.

**Параметры**:
- `id` - Идентификатор нового объекта

**Возвращает**: Promise с результатом операции, содержащий статус и опциональное сообщение.

**Пример использования**:
```typescript
const response = await NewObjectApi("new-object-id");
if (response.status === 'ok') {
  console.log("Новый объект успешно аутентифицирован");
} else {
  console.error("Ошибка аутентификации нового объекта:", response.message);
}
```

## Состояние объектов

### get_checker_state

```typescript
async function get_checker_state(id: string): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  state?: string
}>
```

**Описание**: Получает состояние объекта для нейросетевого анализа.

**Параметры**:
- `id` - Идентификатор объекта

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и состояние объекта.

**Пример использования**:
```typescript
const response = await get_checker_state("12345");
if (response.status === 'ok' && response.state) {
  console.log("Состояние объекта:", response.state);
} else {
  console.error("Ошибка получения состояния объекта:", response.message);
}
```

## Данные для графиков

### GetLastUpdateDataApi

```typescript
async function GetLastUpdateDataApi(
  object: IObject, 
  segment: string, 
  channel: number
): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  data?: number[]
}>
```

**Описание**: Получает последние данные спектра сенсора для указанного объекта, сегмента и канала.

**Параметры**:
- `object` - Объект, содержащий идентификатор для запроса
- `segment` - Сегмент типа значения для фильтрации результатов
- `channel` - Номер канала для получения данных

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и массив числовых значений.

**Пример использования**:
```typescript
const response = await GetLastUpdateDataApi(object, "temperature", 1);
if (response.status === 'ok' && response.data) {
  console.log("Данные спектра:", response.data);
} else {
  console.error("Ошибка получения данных спектра:", response.message);
}
```

### GetStatisticsLineDataApi

```typescript
async function GetStatisticsLineDataApi(
  object: IObject, 
  intervalsCategoryOptionsKey: string, 
  intervalsOptionsKey: string, 
  channel: number, 
  dateInterval: [moment.Moment, moment.Moment]
): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  data?: { date: string, value: number }[]
}>
```

**Описание**: Получает статистические данные для линейных графиков на основе объекта, категории интервала, опции интервала, канала и диапазона дат.

**Параметры**:
- `object` - Объект, содержащий идентификатор для запроса
- `intervalsCategoryOptionsKey` - Ключ категории интервалов
- `intervalsOptionsKey` - Ключ опции интервалов
- `channel` - Номер канала
- `dateInterval` - Диапазон дат в формате [начало, конец]

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и массив данных с датой и значением.

**Пример использования**:
```typescript
const startDate = moment().subtract(7, 'days');
const endDate = moment();
const response = await GetStatisticsLineDataApi(
  object, 
  "temperature", 
  "hourly", 
  1, 
  [startDate, endDate]
);
if (response.status === 'ok' && response.data) {
  console.log("Статистические данные:", response.data);
} else {
  console.error("Ошибка получения статистических данных:", response.message);
}
```

## Административные API

### Конфигурации

#### GetAllConfigsApi

```typescript
async function GetAllConfigsApi(): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  data?: string[]
}>
```

**Описание**: Получает все доступные типы конфигураций из API администратора.

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и массив строк с типами конфигураций.

**Пример использования**:
```typescript
const response = await GetAllConfigsApi();
if (response.status === 'ok' && response.data) {
  console.log("Доступные типы конфигураций:", response.data);
} else {
  console.error("Ошибка получения типов конфигураций:", response.message);
}
```

#### GetConfigApi

```typescript
async function GetConfigApi(name: string): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  data?: string
}>
```

**Описание**: Получает данные конфигурации по её названию из API администратора.

**Параметры**:
- `name` - Название типа конфигурации

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и конфигурационные данные.

**Пример использования**:
```typescript
const response = await GetConfigApi("system");
if (response.status === 'ok' && response.data) {
  console.log("Конфигурация:", response.data);
} else {
  console.error("Ошибка получения конфигурации:", response.message);
}
```

#### SetConfigApi

```typescript
async function SetConfigApi(
  name: string, 
  config: string
): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage
}>
```

**Описание**: Сохраняет или обновляет конфигурацию для указанного типа через API администратора.

**Параметры**:
- `name` - Название типа конфигурации
- `config` - Конфигурация в формате строки

**Возвращает**: Promise с результатом операции, содержащий статус и опциональное сообщение.

**Пример использования**:
```typescript
const configData = JSON.stringify({
  setting1: "value1",
  setting2: 42,
  setting3: true
});
const response = await SetConfigApi("system", configData);
if (response.status === 'ok') {
  console.log("Конфигурация успешно сохранена");
} else {
  console.error("Ошибка сохранения конфигурации:", response.message);
}
```

### Объекты администратора

#### GetAllObjectsApi (Admin)

```typescript
async function GetAllObjectsApi(): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  data?: string[]
}>
```

**Описание**: Получает список идентификаторов всех объектов (административный доступ).

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и массив идентификаторов объектов.

**Пример использования**:
```typescript
const response = await GetAllObjectsApi();
if (response.status === 'ok' && response.data) {
  console.log("Список объектов (админ):", response.data);
} else {
  console.error("Ошибка получения списка объектов:", response.message);
}
```

#### GetObjectAdminApi

```typescript
async function GetObjectAdminApi(id: string): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  object?: AdminObject
}>
```

**Описание**: Получает детальную информацию об объекте по его идентификатору (административный доступ).

**Параметры**:
- `id` - Идентификатор объекта

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и административные данные объекта.

**Пример использования**:
```typescript
const response = await GetObjectAdminApi("12345");
if (response.status === 'ok' && response.object) {
  console.log("Информация об объекте (админ):", response.object);
  console.log("MAC-адрес:", response.object.mac);
  console.log("Тип:", response.object.type);
  console.log("Пользователь:", response.object.user);
  console.log("Онлайн:", response.object.isOnlineStatus ? "Да" : "Нет");
} else {
  console.error("Ошибка получения информации об объекте:", response.message);
}
```

### Пользователи

#### GetAllUserApi

```typescript
async function GetAllUserApi(): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  data?: { name: string }[]
}>
```

**Описание**: Получает базовую информацию о всех пользователях (только имена).

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и массив объектов с именами пользователей.

**Пример использования**:
```typescript
const response = await GetAllUserApi();
if (response.status === 'ok' && response.data) {
  console.log("Список пользователей:");
  response.data.forEach(user => {
    console.log(`- ${user.name}`);
  });
} else {
  console.error("Ошибка получения списка пользователей:", response.message);
}
```

#### GetAllUserInfoApi

```typescript
async function GetAllUserInfoApi(): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  data?: { id: string, login: string, email: string }[]
}>
```

**Описание**: Получает более детальную информацию о всех пользователях (id, логин, email).

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и массив объектов с детальной информацией о пользователях.

**Пример использования**:
```typescript
const response = await GetAllUserInfoApi();
if (response.status === 'ok' && response.data) {
  console.log("Детальная информация о пользователях:");
  response.data.forEach(user => {
    console.log(`ID: ${user.id}, Логин: ${user.login}, Email: ${user.email}`);
  });
} else {
  console.error("Ошибка получения информации о пользователях:", response.message);
}
```

#### GetUserObjectsApi

```typescript
async function GetUserObjectsApi(name: string): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  data?: string[]
}>
```

**Описание**: Получает идентификаторы объектов, связанных с указанным пользователем.

**Параметры**:
- `name` - Имя пользователя

**Возвращает**: Promise с результатом операции, содержащий статус, опциональное сообщение и массив идентификаторов объектов.

**Пример использования**:
```typescript
const response = await GetUserObjectsApi("username");
if (response.status === 'ok' && response.data) {
  console.log("Объекты пользователя:", response.data);
} else {
  console.error("Ошибка получения объектов пользователя:", response.message);
}
```

#### BanUserApi

```typescript
async function BanUserApi(
  name: string, 
  reason?: string
): Promise<{
  status: IApiResponseStatus,
  message?: IApiResponseMessage
}>
```

**Описание**: Блокирует пользователя с указанным именем и опциональной причиной.

**Параметры**:
- `name` - Имя пользователя для блокировки
- `reason` - Опциональная причина блокировки (по умолчанию "Not implement")

**Возвращает**: Promise с результатом операции, содержащий статус и опциональное сообщение.

**Пример использования**:
```typescript
const response = await BanUserApi("username", "Нарушение правил использования");
if (response.status === 'ok') {
  console.log("Пользователь успешно заблокирован");
} else {
  console.error("Ошибка блокировки пользователя:", response.message);
}
```

## Обработка ошибок

Все API методы возвращают объект с полем `status`, которое может принимать одно из следующих значений:
- `'ok'` - запрос выполнен успешно
- `'unlogin'` - пользователь не авторизован (код 401)
- `'error'` - произошла ошибка при выполнении запроса

В случае ошибки, поле `message` содержит описание ошибки, которое можно отобразить пользователю или использовать для отладки.

**Пример обработки ошибок**:
```typescript
const response = await GetObjectApi("12345");
switch (response.status) {
  case 'ok':
    if (response.object) {
      console.log("Объект получен успешно:", response.object);
    } else {
      console.warn("Объект не найден");
    }
    break;
  case 'unlogin':
    console.error("Требуется авторизация");
    // Перенаправление на страницу входа
    break;
  case 'error':
    console.error("Произошла ошибка:", response.message);
    // Отображение сообщения об ошибке
    break;
}
```