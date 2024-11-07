import {objectsStore} from "@/stores";
import {Typography} from "@/shared/ui/typography";
import React, {useState} from "react";
import {StatisticsLineSettings} from "@/features/ChartSettings/StatisticsLineSettings";
import {LastUpdateChartObjectConfigsDict} from "@/config/StatisticsDataSettings";
import {IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";

export default function StatisticsDataChart({objectId}: { objectId: string }) {

	const object = objectsStore.objects.find((object) => object.id === objectId);
	if (!object || !object.data) {
		return (<Typography size={"h1"}>Объект не загружен - ошибка</Typography>)
	}
	if (!(object.data.type in LastUpdateChartObjectConfigsDict)) {
		return (<Typography size={"h1"}>Тип объекта - {object.data.type} - не найден в конфигурации</Typography>)
	}
	const defaultSettings = LastUpdateChartObjectConfigsDict[object.data.type].defaultSettings;
	const [settings, setSettings] = useState<IStatisticsLineSettings>(defaultSettings);

	const loadData = async (_settings: IStatisticsLineSettings) => {
		if (!object.data) return;

	}

	const UpdateSettings = async (_settings: IStatisticsLineSettings) => {
		_settings = Object.assign(_settings)
		if (
			_settings.dateInterval == settings.dateInterval &&
			_settings.chanel == settings.chanel &&
			_settings.intervalsOptionsKey && settings.intervalsOptionsKey
		) return
		setSettings(_settings);
	}

	return (
		<div className={"LastUpdateChart flex flex-col items-center w-full gap-7"}>
			<Typography size={"h2"}>Статистические данные с датчика</Typography>
			<StatisticsLineSettings
				UpdateData={UpdateSettings}
				defaultSettings={defaultSettings}
				channelsCnt={LastUpdateChartObjectConfigsDict[object.data.type].channelsCnt}
				intervalsOptions={LastUpdateChartObjectConfigsDict[object.data.type].intervalsOptions.map(t => {
					return {value: t.key, label: t.label}
				})}
			/>
		</div>
	)
}