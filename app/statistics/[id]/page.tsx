'use client'

import {Typography} from "@/shared/ui/typography";
import {ObjectSelectWithStatisticsLink} from "@/features/ObjectSelect/ObjectSelectWithStatisticsLink";
import {useEffect, useState} from "react";
import {objectsStore} from "@/stores";
import {redirect, useParams} from "next/navigation";
import {AUTHORIZATION_SITE} from "@/config/links";
import {FullObjectInfoCard} from "@/entities/ObjectInfoCards";
import {IObject} from "@/types/registrator/Object";
import {ObjectStateForm} from "@/entities/ObjectStateForm/ObjectStateForm";
import {get_checker_state, update_checker_state} from "@/shared/api/object_state";
import LastUpdateChart from "@/widgets/Charts/LastUpdateChart";
import StatisticsDataChart from "@/widgets/Charts/StatisticsDataChart";

export default function Page() {

	const urlParams = useParams()
	const objectId = urlParams.id as string;

	const [objectIds, setObjectIds] = useState<string[]>([]);
	const [toLogin, setToLogin] = useState(false);
	const [object, setObject] = useState<IObject>();
	const [objectState, setObjectState] = useState<string>();

	useEffect(() => {
		loadObjects().then(() => {
			loadObject();
			loadState();
		});
	}, [])

	const loadObjects = async () => {
		const res = await objectsStore.loadObjects();
		if (res == "Not authenticated" || res == "unlogin") {
			setToLogin(true);
			return
		}
		setObjectIds(objectsStore.objects.map(t => t.id));
	}

	const loadObject = async () => {
		const res = await objectsStore.loadObject(objectId);
		if (res == "Not authenticated" || res == "unlogin") {
			setToLogin(true);
			return
		}
		setObject(objectsStore.objects.find(t => t.id == objectId)?.data);
	}

	const loadState = async () => {
		const res = await get_checker_state(objectId);
		if (res.status == "unlogin") {
			setToLogin(true);
			return
		}
		setObjectState(res.state.title);
	}
	const updateState = async (newSate: string) => {
		setObjectState(newSate);
		const res = await update_checker_state(objectId, {title: newSate});
		if (res.status == "unlogin") {
			setToLogin(true);
			return
		}
	}

	if (toLogin) {
		return redirect(AUTHORIZATION_SITE)
	}
	if (objectIds.length === 0) {
		return "loading"
	}

	return (
		<main className="flex flex-col w-full h-full">
			<section
				className="top-section flex flex-row justify-between items-end border-b border-main/30 pb-12 px-10 md:px-[150px]">
				<div className="flex flex-col">
					<div className="mt-12 text-center sm:text-left">
						<Typography size="h1">Данные</Typography>
					</div>
					<div className="mt-14 w-[550px]">
						<ObjectSelectWithStatisticsLink objects={objectIds} onSelect={() => void 0}/>
					</div>
					{objectState &&
              <ObjectStateForm state={objectState} ObjectStateFormSubmit={updateState}/>
					}
				</div>
				<div>
					{object && <FullObjectInfoCard
              id={object.id}
              name={object.name}
              state={object.state}
              ratio={object.ratio}
              memoryResource={object.memoryResource}
          />}
				</div>
			</section>
			<section className="pt-20 w-full px-10 md:px-[150px]">
				<LastUpdateChart objectId={objectId}/>
			</section>
			<section className="pt-20 w-full px-10 md:px-[150px]">
				<StatisticsDataChart objectId={objectId}/>
			</section>
		</main>
	)
}