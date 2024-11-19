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
import useInterval from "@/shared/useHook/useInterval";


export default function LastUpdateChart({objectId}: { objectId: string }) {

	const object = objectsStore.objects.find((object) => object.id === objectId);
	if (!object || !object.data) {
		return (<Typography size={"h1"}>Объект не загружен - ошибка</Typography>)
	}
	if (!(object.data.type in LastUpdateChartObjectConfigsDict)) {
		return (<Typography size={"h1"}>Тип объекта - {object.data.type} - не найден в конфигурации</Typography>)
	}

	const defaultSettings = LastUpdateChartObjectConfigsDict[object.data.type].defaultSettings;
	const [settings, setSettings] = useState<INowBarSettings>(defaultSettings);
	const [columnsData, setColumnsData] = useState<number[]>([]);
	const [errorMessage, setErrorMessage] = useState<string>()
	const stopIntervalAutoupdate = useInterval(
		() => loadData(settings),
		settings.autoupdate.timeout * 1000
	);

	const loadData = async (_settings: INowBarSettings) => {
		if (!object.data) return;

		const num_intervals = LastUpdateChartObjectConfigsDict[object.data.type].intervalsOptions
			.find(t => t.key === _settings.intervalsCategoryOptionsKey)!.intervalsCnt;

		const res = await GetLastUpdateDataApi(object.data, num_intervals, _settings.chanel);
		if (res.status !== "ok" || !res.data) return;

		let data = res.data.map(t => t * object.data!.ratio); // with ratio
		if (_settings.showIntervals)
			data = data.slice(_settings.showIntervals[0], _settings.showIntervals[1]); // with showIntervals slice
		setColumnsData(data);
	};


	const UpdateAutoupdate = (_settings: INowBarSettings) => {
		setErrorMessage(undefined)
		if (!_settings.autoupdate.autoupdate) {
			stopIntervalAutoupdate()
			return
		}
		if (_settings.autoupdate.timeout < 5) {
			stopIntervalAutoupdate()
			setErrorMessage("Автоматическое обновление не может быть меньше чем в 5 секунд")
			return
		}
	}

	const UpdateSettings = async (_settings: INowBarSettings) => {
		_settings = Object.assign(_settings)
		setSettings(_settings)
		UpdateAutoupdate(_settings)
		await loadData(_settings);
	}

	useEffect(() => {
		UpdateAutoupdate(settings);
		return () => stopIntervalAutoupdate();
	}, [])

	const columnLabels = LastUpdateChartObjectConfigsDict[object.data.type].columnLabels != undefined
		? settings.showIntervals
			? LastUpdateChartObjectConfigsDict[object.data.type].columnLabels![settings.intervalsCategoryOptionsKey]
				.slice(settings.showIntervals[0], settings.showIntervals[1])
			: LastUpdateChartObjectConfigsDict[object.data.type].columnLabels![settings.intervalsCategoryOptionsKey]
		: undefined;

	return (
		<div className={"LastUpdateChart flex flex-col items-center w-full gap-7"}>
			<Typography size={"h2"}>Спектр сигнала с датчика (последнее измерение)</Typography>
			<NowBarSettings
				UpdateData={UpdateSettings}
				defaultSettings={settings}
				channelsCnt={LastUpdateChartObjectConfigsDict[object.data.type].channelsCnt}
				intervalsCategoryOptions={LastUpdateChartObjectConfigsDict[object.data.type].intervalsOptions.map(t => {
					return {value: t.key, label: t.label}
				})}
				intervalsCategoryOptionsKeyToShowIntervals={LastUpdateChartObjectConfigsDict[object.data.type].IntervalsCategoryOptionsKeyToShowIntervals}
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