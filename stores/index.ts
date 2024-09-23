'use client'

import UserStore from "@/stores/userStore";
import ObjectsStore from "@/stores/objectsStore";

export const userStore = new UserStore();
export const objectsStore = new ObjectsStore(userStore)

