'use client'
import {Typography} from "@/shared/ui/typography";
import {ObjectSelectWithStatisticsLink} from "@/features/ObjectSelect/ObjectSelectWithStatisticsLink";
import {objectsStore} from "@/stores";
import {useEffect, useState} from "react";
import {DeviceParameters} from "@/entities/ObjectInfoCards/DeviceParameters";
import {IObject} from "@/types/registrator/Object";
import {useRouter} from "next/navigation";
import {AUTHORIZATION_SITE} from "@/config/links";
import Image from "next/image";
import useObjects from "@/helpers/hooks/useObject";

export default function Page() {

	const [isLoadingObjects, toLogin1, objectIds] = useObjects();
	const [selectedId, setSelectedId] = useState<string>();
	const [selectedObject, setSelectedObject] = useState<IObject>();
	const [toLogin, setToLogin] = useState(false);
	const router = useRouter();

	const loadObject = async () => {
		if (!selectedId)
			return
		const res = await objectsStore.loadObject(selectedId);
		if (res == "unlogin") {
			setToLogin(true);
			return
		}
		setSelectedObject(objectsStore.objects.find(t => t.id == selectedId)?.data);
	}

	const updateObject = async (object: IObject) => {
		setSelectedObject(object);
		const res = await objectsStore.updateObject(object);
		if (res == "unlogin") {
			setToLogin(true);
			return
		}
	}

	useEffect(() => {
		if (objectIds) setSelectedId(objectIds[0]);
	}, [objectIds]);

	useEffect(() => {
		loadObject()
	}, [selectedId])

	if (toLogin || toLogin1) {
		console.log("Redirecting to login page from profile page");
		console.log(`toLogin: ${toLogin}, toLogin1: ${toLogin1}`);
		router.push(AUTHORIZATION_SITE)
	}

	if (isLoadingObjects || objectIds.length == 0) return "loading objects"
	return <main data-testid="objects-page" className={"flex row justify-between px-10 md:px-[100px] w-full h-full"}>
		<div className="w-max">
			<div className="mt-10 text-center sm:text-left">
				<Typography data-testid="objects-title" size="h1">Объекты</Typography>
			</div>
			<div className="mt-5" data-testid="object-select">
				<ObjectSelectWithStatisticsLink
					objects={objectIds}
					onSelect={setSelectedId}
				/>
			</div>
			{selectedObject &&
          <div className="mt-10" data-testid="device-parameters">
              <DeviceParameters
                  object={selectedObject}
                  setObject={updateObject}
              />
          </div>
			}
		</div>
		<div className={'relative image flex self-center invisible w-full min-w-[500px] min-h-[500px] md:visible'}>
			<Image src="/noute.svg" alt="image placeholder" fill/>
		</div>
	</main>
}