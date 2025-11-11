'use client'

import {getStoredToken} from "@/api/base";
import {makeAutoObservable, runInAction} from "mobx";
import {LoginApi} from "@/api/login";
import {GetUserApi} from "@/api/profile";

interface ISaveUser {
  login: string;
  isAdmin: boolean;
}

class UserStore {
  user: ISaveUser | null = null;
  isLoading: boolean = true;
  isAuthenticated: boolean = false;

  constructor() {
    makeAutoObservable(this);
    // Only initialize if we have a token (user might be logged in from previous session)
    if (typeof window !== 'undefined' && getStoredToken()) {
      this.initializeStore();
    } else {
      runInAction(() => {
        this.isLoading = false;
        this.clearUser();
      });
    }
  }

  reloadUser = this.initializeStore;

  private async initializeStore() {
    try {
      const res = await GetUserApi();

      runInAction(() => {
        if (res.status === 'ok' && res.data) {
          this.user = {
            login: res.data.email,
            isAdmin: res.data.admin
          };
          this.isAuthenticated = true;
        } else {
          // Only clear user if we got unlogin status (token was invalid)
          // Don't clear on error if token might still be valid
          if (res.status === 'unlogin') {
            this.clearUser();
          }
        }
      });
    } catch (error) {
      runInAction(() => {
        // On error, check if token still exists
        if (typeof window !== 'undefined' && !getStoredToken()) {
          this.clearUser();
        }
      });
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  async loadUser(login: string, password: string) {
    const res = await LoginApi(login, password);
    if (res.status === "ok") {
      // Verify token was saved before making authenticated request
      if (typeof window !== 'undefined') {
        const token = getStoredToken();
        if (!token) {
          console.error("Token was not saved after login!");
          return { status: 'error', message: 'Token was not saved after login' } as any;
        }
        console.log(`Token verified in localStorage before initializeStore (key: ${token.key})`);
      }
      await this.initializeStore();
    }
    return res;
  }

  private clearUser() {
    this.user = null;
    this.isAuthenticated = false;
  }

  get isAdmin() {
    return this.user?.isAdmin || false;
  }

  updateLastCheck() {
    // Более правильный способ форсировать обновление
    if (this.user) {
      this.user = {...this.user};
    }
  }
}

export default UserStore;