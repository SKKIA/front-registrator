'use client'

import {makeAutoObservable} from "mobx";
import {IObject} from "@/types/registrator/Object";
import UserStore from "@/stores/userStore";
import {GetAllObjectsApi, GetObjectApi, UpdateObjectApi} from "@/api/objects";


class ObjectsStore {
	loaded: boolean = false
	_objects: { id: string, loaded: boolean, data: IObject | undefined }[] = [];
	private userStore: UserStore;

	constructor(userStore: UserStore) {
		this.userStore = userStore;
		makeAutoObservable(this, {}, {autoBind: true});
	}

	loadObjects = async () => {
		// Wait for userStore to finish initializing before checking authentication
		// This prevents false "Not authenticated" on page reload
		let attempts = 0;
		const maxAttempts = 100; // 5 seconds max wait
		while (this.userStore.isLoading && attempts < maxAttempts) {
			await new Promise(resolve => setTimeout(resolve, 50));
			attempts++;
		}
		
		if (!this.userStore.isAuthenticated)
			return "Not authenticated"
		const res = await GetAllObjectsApi();

		if (res.status == "ok" && res.objects && Array.isArray(res.objects)) {
			this._objects = res.objects.map(o => {
				return {id: o.toString(), loaded: false, data: undefined}
			});
			this.userStore.updateLastCheck()
			this.loaded = true;
		}
		return res.status;
	}

	updateObject = async (object: IObject) => {
		// Wait for userStore to finish initializing before checking authentication
		let attempts = 0;
		const maxAttempts = 100; // 5 seconds max wait
		while (this.userStore.isLoading && attempts < maxAttempts) {
			await new Promise(resolve => setTimeout(resolve, 50));
			attempts++;
		}
		
		if (!this.userStore.isAuthenticated)
			return "unlogin"
		const res = await UpdateObjectApi(object);
		if (res.status != "ok") {
			return res.status;
		}
		return await this.loadObjects();
	}

	loadObject = async (id: string) => {
		// Wait for userStore to finish initializing before checking authentication
		let attempts = 0;
		const maxAttempts = 100; // 5 seconds max wait
		while (this.userStore.isLoading && attempts < maxAttempts) {
			await new Promise(resolve => setTimeout(resolve, 50));
			attempts++;
		}
		
		if (!this.userStore.isAuthenticated)
			return "unlogin"

		const res = await GetObjectApi(id);
		if (res.status == "ok" && res.object) {
			this._objects = [...this._objects.filter(o => o.id != id), {id: id, loaded: true, data: res.object}];
			this.userStore.updateLastCheck()
		}
		return res.status;
	}

	get objects() {
		let objs = this._objects.slice();
		objs.sort((a, b) => parseInt(a.id) > parseInt(b.id) ? 1 : -1);
		return objs;
	};

}

export default ObjectsStore;
