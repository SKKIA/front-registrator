'use client'
/**
 * UserStore управляет аутентификацией и сессиями пользователя с использованием MobX.
 * Он сохраняет данные авторизованного пользователя в localStorage и проверяет валидность сессии.
 */

const CacheUserTime = 60 * 1000; // 1 минута

import {makeAutoObservable} from "mobx";
import {LoginApi} from "@/api/login";
import moment from "moment";
import {GetUserApi} from "@/api/profile";

interface ISaveUser {
	login: string;
	lastCheck: moment.Moment;
	isAuthenticated: boolean;
}

class UserStore {
	// Авторизованный пользователь или null, если пользователь не авторизован
	user: ISaveUser | null = null;

	/**
	 * Инициализирует UserStore, делает его наблюдаемым,
	 * загружает данные пользователя из localStorage и проверяет,
	 * является ли кешированная сессия пользователя всё ещё валидной.
	 */
	constructor() {
		makeAutoObservable(this);
		this.initializeStore();
	}

	private async initializeStore() {

		if (typeof window !== 'undefined') {
			this.loadUserFromLocalStorage();
		}

		// Проверяем валидность сессии через API при инициализации
		if (!this.user || moment().diff(this.user?.lastCheck) > CacheUserTime) {
			GetUserApi().then(res => {
				if (res.status === 'ok') {
					this.setUser({login: res.email!, lastCheck: moment(), isAuthenticated: true})
					this.updateLastCheck();
				} else {
					this.setUser({...this.user as ISaveUser, isAuthenticated: false});
				}
			}).catch(() => {
				this.setUser({...this.user as ISaveUser, isAuthenticated: false});
			});
		}
	}

	/**
	 * Загружает данные пользователя из localStorage и парсит их в объект ISaveUser.
	 */
	private loadUserFromLocalStorage() {
		if (typeof window === 'undefined') return;
		const userData = localStorage.getItem('user');
		if (userData) {
			const parsedUser = JSON.parse(userData);
			this.user = {
				...parsedUser,
				lastCheck: moment(parsedUser.lastCheck),
			};
		}
	}

	/**
	 * Аутентифицирует пользователя с использованием LoginApi.
	 * При успешной аутентификации обновляет данные пользователя и сохраняет их в localStorage.
	 * @param login - Имя пользователя.
	 * @param password - Пароль.
	 * @returns Ответ от LoginApi.
	 */
	async loadUser(login: string, password: string) {
		const res = await LoginApi(login, password);
		if (res.status === "ok") {
			this.setUser({login: login, lastCheck: moment(), isAuthenticated: true});
		}
		return res;
	}

	/**
	 * Обновляет данные пользователя и сохраняет их в localStorage.
	 * @param user - Данные пользователя для сохранения.
	 */
	setUser(user: ISaveUser) {
		if (typeof window === 'undefined') return;
		this.user = user;
		localStorage.setItem('user', JSON.stringify(user));
	}

	get isAuthenticated() {
		if (this.user == undefined) {
			return false;
		}
		return this.user.isAuthenticated;
	}

	updateLastCheck() {
		if (this.user) {
			this.setUser({...this.user, lastCheck: moment()})
		}
	}
}

export default UserStore;
