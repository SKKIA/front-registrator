import {objectsStore} from "@/stores";
import {Typography} from "@/shared/ui/typography";
import React from "react";
export default function StatisticsDataChart({objectId}: { objectId: string }) {
	const object = objectsStore.objects.find((object) => object.id === objectId);
	if (!object || !object.data) {
		return (<Typography size={"h1"}>Объект не загружен - ошибка</Typography>)
	}
	return  (
		<div className={"LastUpdateChart flex flex-col items-center w-full gap-7"}>
			<Typography size={"h2"}>Статистические данные с датчика</Typography>
		</div>
	)
}