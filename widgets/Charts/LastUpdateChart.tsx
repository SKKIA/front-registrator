'use client'
import {NowBarSettings} from "@/features/ChartSettings/NowBarSettings";
import {LastUpdateChartObjectConfigsDict} from "@/config/NowBarSettings";
import {objectsStore} from "@/stores";
import {Typography} from "@/shared/ui/typography";
import {INowBarSettings} from "@/types/ChartSettings/ChartSettings";
import React, {useEffect, useState} from "react";
import {NowBar} from "@/entities/Chart";
import {GetLastUpdateDataApi} from "@/shared/api/lastUpdateChartData";
import ErrorMessage from "@/shared/message/error";


export default function LastUpdateChart({objectId}: { objectId: string }) {

	const object = objectsStore.objects.find((object) => object.id === objectId);
	if (!object || !object.data) {
		return (<Typography size={"h1"}>Объект не загружен - ошибка</Typography>)
	}

	const [settings, setSettings] = useState<INowBarSettings>(LastUpdateChartObjectConfigsDict[object.data.type].defaultSettings);
	const [columnsData, setColumnsData] = useState<number[]>([]);
	const [updateInterval, setUpdateInterval] = useState<NodeJS.Timeout>()
	const [errorMessage, setErrorMessage] = useState<string>()

	const loadData = async (_settings: INowBarSettings) => {
		if (!object.data)
			return

		const num_intervals = LastUpdateChartObjectConfigsDict[object.data.type].intervalsOptions
			.find(t => t.key == _settings.intervalsOptionsKey)!.intervalsCnt;

		const res = await GetLastUpdateDataApi(object.data, num_intervals);
		if (res.status !== "ok" || !res.data) return

		const dataWithRatio = res.data.map(t => t * object.data!.ratio)
		setColumnsData(dataWithRatio)
	}

	const UpdateAutoupdate = (_settings: INowBarSettings) => {
		if (updateInterval) {
			clearInterval(updateInterval);
		}
		if (!_settings.autoupdate.autoupdate || _settings.autoupdate.timeout < 5) {
			setErrorMessage("Автоматическое обновление не может быть меньше чем в 5 секунд")
			console.log(_settings.autoupdate.timeout)
			return
		}
		setErrorMessage(undefined)
		const newUpdateInterval = setInterval(() => loadData(settings), _settings.autoupdate.timeout * 1000);
		setUpdateInterval(newUpdateInterval)
	}

	const UpdateSettings = async (_settings: INowBarSettings) => {
		_settings = Object.assign(_settings)
		setSettings(_settings)
		UpdateAutoupdate(_settings)
		await loadData(_settings);
	}

	useEffect(() => {
		loadData(settings)
		UpdateAutoupdate(settings);
	}, [])

	const columnLabels = LastUpdateChartObjectConfigsDict[object.data.type].columnLabels != undefined
		? LastUpdateChartObjectConfigsDict[object.data.type].columnLabels![settings.intervalsOptionsKey]
		: undefined;

	return (
		<div className={"LastUpdateChart flex flex-col items-center w-full gap-7"}>
			<Typography size={"h2"}>Спектр сигнала с датчика (последнее измерение)</Typography>
			<NowBarSettings
				UpdateData={UpdateSettings}
				defaultSettings={settings}
				channelsCnt={LastUpdateChartObjectConfigsDict[object.data.type].channelsCnt}
				intervalsOptions={LastUpdateChartObjectConfigsDict[object.data.type].intervalsOptions.map(t => {
					return {value: t.key, label: t.label}
				})}
			/>
			{errorMessage && <ErrorMessage text={errorMessage}/>}
			<NowBar
				data={columnsData}
				measurementUnit={object.data.measurementUnit}
				columnLabels={columnLabels}
			/>
		</div>
	)
}