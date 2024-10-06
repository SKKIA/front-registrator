'use client'
import {Typography} from "@/shared/ui/typography";
import {ObjectSelectWithStatisticsLink} from "@/features/ObjectSelect/ObjectSelectWithStatisticsLink";
import {objectsStore} from "@/stores";
import {useEffect, useState} from "react";
import {DeviceParameters} from "@/entities/ObjectInfoCards/DeviceParameters";
import {IObject} from "@/types/registrator/Object";
import {redirect} from "next/navigation";
import {AUTHORIZATION_SITE} from "@/config/links";
import Image from "next/image";

export default function Page() {

	const [objectIds, setObjectIds] = useState<string[]>([]);
	const [selectedId, setSelectedId] = useState<string>();
	const [selectedObject, setSelectedObject] = useState<IObject>();
	const [toLogin, setToLogin] = useState(false);

	const loadObjects = async () => {
		const res = await objectsStore.loadObjects();
		if (res == "Not authenticated" || res == "unlogin") {
			setToLogin(true);
			return
		}
		setObjectIds(objectsStore.objects.map(t => t.id));
		setSelectedId(objectsStore.objects[0].id)
	}

	const loadObject = async () => {
		if (!selectedId)
			return
		const res = await objectsStore.loadObject(selectedId);
		if (res == "Not authenticated" || res == "unlogin") {
			setToLogin(true);
			return
		}
		setSelectedObject(objectsStore.objects.find(t => t.id == selectedId)?.data);
	}

	const updateObject = async (object: IObject) => {
		setSelectedObject(object);
		console.log(object);
		const res = await objectsStore.updateObject(object);
		if (res == "Not authenticated" || res == "unlogin") {
			setToLogin(true);
			return
		}
	}

	useEffect(() => {
		loadObjects()
	}, [])

	useEffect(() => {
		loadObject()
	}, [selectedId])

	if (toLogin) {
		return redirect(AUTHORIZATION_SITE)
	}
	if (objectIds.length === 0) {
		return "loading"
	}


	return <main className={"flex row justify-between px-10 md:px-[150px] w-full h-full"}>
		<div>
			<div className="mt-10 text-center sm:text-left">
				<Typography size="h1">Объекты</Typography>
			</div>
			<div className="mt-5">
				<ObjectSelectWithStatisticsLink
					objects={objectIds}
					onSelect={setSelectedId}
				/>
			</div>
			{selectedObject &&
          <div className="mt-10">
              <DeviceParameters
                  object={selectedObject}
                  setObject={updateObject}
              />
          </div>
			}
		</div>
		<div className={'image self-center invisible w-0 sm:visible sm:w-auto'}>
			<Image src="/noute.svg" alt="image placeholder" width={800} height={5000}/>
		</div>
	</main>
}