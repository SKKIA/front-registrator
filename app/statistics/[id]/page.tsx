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
import {get_checker_state, update_checker_state} from "@/api/object_state";
import LastUpdateChart from "@/widgets/Charts/LastUpdateChart";
import StatisticsDataChart from "@/widgets/Charts/StatisticsDataChart";
import useObjects from "@/helpers/hooks/useObject";

export default function Page() {

	const urlParams = useParams()
	const objectId = urlParams.id as string;

	const [isLoadingObjects, toLogin1, objectIds] = useObjects();
	const [toLogin, setToLogin] = useState(false);
	const [object, setObject] = useState<IObject>();
	const [objectState, setObjectState] = useState<string>();

	useEffect(() => {
		loadObject();
		loadState();
	}, [objectIds])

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

	if (toLogin || toLogin1) return redirect(AUTHORIZATION_SITE)
	if (isLoadingObjects || objectIds.length === 0) return "loading objects";
	return (
		<main className="flex flex-col w-full">
			<div className="block px-5 lg:mt-12  xl:hidden text-center  sm:text-left">
						<Typography className="md:text-center font-bold text-4xl sm:text-3xl" >Данные</Typography>
					</div>
			<section
				className="mt-12   sm:justify-between md:justify-center  
				top-section flex flex-wrap-reverse xl:flex-wrap flex-row  lg:justify-around
				items-end border-b border-main/30 pb-12 px-5 md:px-[150px]">
				<div className="flex flex-col w-max ">
					<div className="hidden lg:mt-12  xl:block text-center  sm:text-left">
						<Typography className="font-bold text-4xl sm:text-3xl" >Данные</Typography>
					</div>
					<div className="mt-14 max-w-[550px]">
						<ObjectSelectWithStatisticsLink
							objects={objectIds}
							onSelect={() => void 0}
							defaultObjectId={objectId}
						/>
					</div>
					{objectState &&
              <ObjectStateForm state={objectState} ObjectStateFormSubmit={updateState}/>
					}
				</div>
				<div className="w-full lg:w-auto">
					{object && <FullObjectInfoCard object={object}/>}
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