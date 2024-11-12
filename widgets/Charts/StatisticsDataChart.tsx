import {objectsStore} from "@/stores";
import {Typography} from "@/shared/ui/typography";
import React, {useState} from "react";
import {
	getPartitionLabelsForStatisticsLine,
	StatisticsLineChartObjectConfigsDict
} from "@/config/StatisticsDataSettings";
import {IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";
import {IColumn} from "@/shared/ui/chart";
import {GetStatisticsLineDataApi} from "@/shared/api/statisticLineChartData";
import {StatisticsLineSettings} from "@/features/ChartSettings/StatisticsLineSettings";
import {StatisticsLine} from "@/entities/Chart/StatisticsLine";

export default function StatisticsDataChart({objectId}: { objectId: string }) {

	const object = objectsStore.objects.find((object) => object.id === objectId);
	if (!object || !object.data) {
		return (<Typography size={"h1"}>Объект не загружен - ошибка</Typography>)
	}
	if (!(object.data.type in StatisticsLineChartObjectConfigsDict)) {
		return (<Typography size={"h1"}>Тип объекта - {object.data.type} - не найден в конфигурации</Typography>)
	}
	const defaultSettings = StatisticsLineChartObjectConfigsDict[object.data.type].defaultSettings;
	const [settings, setSettings] = useState<IStatisticsLineSettings>(defaultSettings);
	const [chartData, setChartData] = useState<IColumn[]>([]);

	const loadData = async (_settings: IStatisticsLineSettings) => {
		if (!object.data) return;
		const dateInterval = _settings.getDateInterval();
		const res = await GetStatisticsLineDataApi(
			object.data,
			_settings.intervalsCategoryOptionsKey, _settings.intervalsOptionsKey,
			_settings.chanel, [dateInterval[0], dateInterval[1]])
		if (res.status !== "ok" || !res.data) return;

		let data = res.data.map(t => ({...t, value: t.value * object.data!.ratio})); // with ratio
		setChartData(data.map(d => ({name: d.date, values: {main: d.value}})));
	}

	const UpdateSettings = async (_settings: IStatisticsLineSettings) => {
		_settings = Object.assign(_settings)
		if (
			_settings.getDateInterval == settings.getDateInterval &&
			_settings.chanel == settings.chanel &&
			_settings.intervalsCategoryOptionsKey && settings.intervalsCategoryOptionsKey &&
			_settings.intervalsOptionsKey && settings.intervalsOptionsKey
		) return
		setSettings(_settings);
		loadData(_settings);
	}

	const intervalsCategoryOptions = StatisticsLineChartObjectConfigsDict[object.data.type]
		.intervalsOptions.map(t => ({value: t.key, label: t.label}))
	const intervalsOptions = getPartitionLabelsForStatisticsLine(object.data.type, settings.intervalsCategoryOptionsKey)
		.map(t => ({value: t.key, label: t.label}))

	return (
		<div className={"StatisticsDataChart flex flex-col items-center w-full gap-7"}>
			<Typography size={"h2"}>Статистические данные с датчика</Typography>
			<StatisticsLineSettings
				UpdateData={UpdateSettings}
				defaultSettings={defaultSettings}
				channelsCnt={StatisticsLineChartObjectConfigsDict[object.data.type].channelsCnt}
				intervalsCategoryOptions={intervalsCategoryOptions}
				intervalsOptions={intervalsOptions}
			/>
			{chartData && <StatisticsLine measurementUnit={object.data.measurementUnit} inputData={chartData}/>}
		</div>
	)
}