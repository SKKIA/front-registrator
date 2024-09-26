'use client'
import {useEffect, useState} from "react";
import {IObject} from "@/types/registrator/Object";
import {DeviceParameters} from "@/entities/ObjectInfoCards/DeviceParameters";
import {objectsStore} from "@/stores";


export default function Home() {

	const [object, setObject] = useState<IObject>();

	useEffect(() => {
		objectsStore.loadObjects().then(async r => {
			if (r == "Not authenticated") {
				alert("Not authenticated");
				return
			}

			await objectsStore.loadObject(objectsStore.objects[0].id);
			const object = objectsStore.objects[0].data;
			setObject(object);
		})
	}, [])

	async function Update(object: IObject) {
		setObject(object)
		await objectsStore.updateObject(object);
	}

	if (object) {
		return (
			<DeviceParameters object={object} setObject={Update}/>
		)
	}
	return "undefined may - Not authenticated"
}
