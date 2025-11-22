'use client'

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
    this.initializeStore();
  }

  async loadUser() {

    try {
      runInAction(() => {
        this.isLoading = true;
        this.clearUser();
      })
      const res = await GetUserApi();

      runInAction(() => {
        if (res.status === 'ok' && res.data) {
          this.user = {
            login: res.data.email,
            isAdmin: res.data.admin
          };
          this.isAuthenticated = true;
        } else {
          this.clearUser();
        }
      });
    } catch (error) {
      runInAction(() => this.clearUser());
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  private async initializeStore() {
    this.loadUser();
  }

  async loginUser(login: string, password: string) {
    const res = await LoginApi(login, password);
    if (res.status === "ok") {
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