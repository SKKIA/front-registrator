'use client'
import {NowBarSettings} from "@/features/ChartSettings/NowBarSettings";
import {LastUpdateChartObjectConfigsDict} from "@/config/NowBarSettings";
import {objectsStore} from "@/stores";
import {Typography} from "@/shared/ui/typography";
import {INowBarSettings} from "@/types/ChartSettings/ChartSettings";
import React, {useEffect, useState} from "react";
import {NowBar} from "@/entities/Chart";
import {GetLastUpdateDataApi} from "@/shared/api/lastUpdateChartData";

const typesConfig = LastUpdateChartObjectConfigsDict;

export default function LastUpdateChart({objectId}: { objectId: string }) {

	const object = objectsStore.objects.find((object) => object.id === objectId);
	if (!object || !object.data) {
		return (<Typography size={"h1"}>Объект не загружен - ошибка</Typography>)
	}

	const [settings, setSettings] = useState<INowBarSettings>(typesConfig[object.data.type].defaultSettings);

	const loadData = async () => {
		if (!object.data)
			return

		const num_intervals = typesConfig[object.data.type].intervalsOptions
			.find(t => t.key = settings.intervalsOptionsKey)!.intervalsCnt;

		const res = await GetLastUpdateDataApi(object.data, num_intervals);
	}

	const UpdateData = async (_settings: INowBarSettings) => {
		console.log(_settings)
		setSettings(_settings)
	}

	useEffect(() => {
		loadData()
	}, [settings])

	return (
		<div className={"LastUpdateChart flex flex-col items-center w-full gap-7"}>
			<Typography size={"h2"}>Спектр сигнала с датчика (последнее измерение)</Typography>
			<NowBarSettings
				UpdateData={UpdateData}
				defaultSettings={settings}
				channelsCnt={typesConfig[object.data.type].channelsCnt}
				intervalsOptions={typesConfig[object.data.type].intervalsOptions.map(t => {
					return {value: t.key, label: t.label}
				})}
			/>
			<NowBar data={[123, 123]} measurementUnit={object.data.measurementUnit}/>
		</div>
	)
}