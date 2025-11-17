export const INFO_SITE = "https://skkia.ru/predictor.php"
export const pay_site = "https://skkia.ru/"
const DEFAULT_BACK_API = 'http://localhost:8080/api/';

const normalizeBaseUrl = (url: string) => url.endsWith('/') ? url : `${url}/`;

export const BACK_API_SITE = normalizeBaseUrl(
	process.env.NEXT_PUBLIC_API_BASE_URL ?? DEFAULT_BACK_API
);

export const PROFILE_SITE = "/profile"
export const LANDING_PAGE = "/land/1"
export const OBJECTS_SITE = "/objects"
export const STATISTICS_SITE = "/statistics"

export const ADMIN_MAIN_PAGE = "/admin"
export const ADMIN_USERS_PAGE = "/admin/users"
export const ADMIN_USERS_ALL_PAGE = "/admin/users/all"
export const GET_ADMIN_USER_INFO_PAGE = (username: string) => `/admin/users/${username}`;

export const ADMIN_OBJECTS_PAGE = "/admin/objects"
export const GET_ADMIN_OBJECT_INFO_PAGE = (id: string) => `/admin/objects/${id}`;
export const ADMIN_OBJECTS_ALL_PAGE = "/admin/objects/all"
export const ADMIN_OBJECTS_ADD_PAGE = "/admin/objects/add"

export const ADMIN_CONFIGS_PAGE = "/admin/configs"
export const GET_ADMIN_CONFIG_INFO_PAGE = (configName: string) => `/admin/configs/${configName}`

export const ADMIN_LOGS_PAGE = "/admin/logs"

export const AUTHORIZATION_SITE = "/login"
export const REGISTRATION_SITE = "/register"
export const FROM_AUTH_REDIRECT = OBJECTS_SITE