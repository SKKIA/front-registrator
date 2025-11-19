import {objectsStore} from "@/stores";
import {Typography} from "@/shared/ui/typography";
import React, {useEffect, useMemo, useState} from "react";
import {
	getPartitionLabelsForStatisticsLine,
	StatisticsLineChartObjectConfigsDict,
} from "@/config/StatisticsDataSettings";
import {IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";
import {ILineDataItem} from "@/shared/ui/chart";
import {GetStatisticsLineDataApi} from "@/api/statisticLineChartData";
import {StatisticsLineSettings} from "@/features/ChartSettings/StatisticsLineSettings";
import ErrorMessage from "@/shared/message/error";
import SimpleLoader from "@/shared/ui/loader/Simple";
import "moment-timezone";
import dynamic from "next/dynamic";
import {debounce} from "lodash";

const StatisticsLineChart = dynamic(() => import("@/entities/Chart/StatisticsLine"), {
	loading: () => <p>Loading...</p>,
	ssr: false,
});

export default function StatisticsDataChart({objectId}: { objectId: string }) {
	const object = objectsStore.objects.find((object) => object.id === objectId);

	if (!object || !object.data) {
		return <Typography size={"h1"}>Объект не загружен - ошибка</Typography>;
	}

	if (!(object.data.type in StatisticsLineChartObjectConfigsDict)) {
		return (
			<Typography size={"h1"}>
				Тип объекта - {object.data.type} - не найден в конфигурации
			</Typography>
		);
	}

	const defaultSettings = StatisticsLineChartObjectConfigsDict[object.data.type].defaultSettings;
	const [settings, setSettings] = useState<IStatisticsLineSettings>(defaultSettings);
	const [chartData, setChartData] = useState<ILineDataItem[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [loadingErrorMessage, setLoadingErrorMessage] = useState<string>();

	const loadData = async (_settings: IStatisticsLineSettings) => {
		if (!object.data) return;

		setChartData([]);
		setIsLoading(true);

		const dateInterval = _settings.getDateInterval();
		const res = await GetStatisticsLineDataApi(
			object.data,
			_settings.intervalsCategoryOptionsKey,
			_settings.intervalsOptionsKey,
			_settings.chanel,
			[dateInterval[0], dateInterval[1]],
			_settings.disableCompression ?? false
		);

		if (res.status !== "ok" || !res.data) {
			setIsLoading(false);
			setLoadingErrorMessage(`произошла ошибка - status=${res.status}, message=${res.message}`);
			return;
		}

		setLoadingErrorMessage(undefined);

		let data = res.data.map((t) => ({
			date: new Date(t.date).getTime(),
			value: t.value * object.data!.ratio,
		})); // with ratio and timezone

		setIsLoading(false);
		setChartData(data
			.map((d) => ({utsDate: d.date, value: d.value}))
			.sort((a, b) => a.utsDate - b.utsDate));
	};

	// Дебаунс обёртка для loadData
	const debouncedLoadData = useMemo(() =>
			debounce((settings) => loadData(settings), 300),
		[]);

	const UpdateSettings = async (_settings: IStatisticsLineSettings) => {
		_settings = {..._settings}; // Создаем копию настроек
		if (
			_settings.getDateInterval === settings.getDateInterval &&
			_settings.chanel === settings.chanel &&
			_settings.intervalsCategoryOptionsKey === settings.intervalsCategoryOptionsKey &&
			_settings.intervalsOptionsKey === settings.intervalsOptionsKey &&
			_settings.disableCompression === settings.disableCompression
		) {
			return;
		}
		setSettings(_settings);
		debouncedLoadData(_settings);
	};

	const intervalsCategoryOptions = StatisticsLineChartObjectConfigsDict[object.data.type].intervalsOptions.map(
		(t) => ({value: t.key, label: t.label})
	);
	const intervalsOptions = getPartitionLabelsForStatisticsLine(
		object.data.type,
		settings.intervalsCategoryOptionsKey
	).map((t) => ({value: t.key, label: t.label}));

	useEffect(() => {
		return () => debouncedLoadData.cancel(); // Отмена дебаунса при размонтировании
	}, [debouncedLoadData]);

	useEffect(() => {
		debouncedLoadData(settings); // Выполняем при монтировании компонента
	}, [settings]);

	return (
		<div className={`StatisticsDataChart flex flex-col items-center w-full gap-7`}>
			{isLoading && (
				<div className={"absolute h-[800px] w-full z-10 cursor-wait flex items-center justify-center"}>
					<SimpleLoader width={50} height={50}/>
				</div>
			)}
			<Typography size={"h2"}>Статистические данные с датчика</Typography>
			<StatisticsLineSettings
				UpdateData={UpdateSettings}
				defaultSettings={defaultSettings}
				channelsCnt={StatisticsLineChartObjectConfigsDict[object.data.type].channelsCnt}
				intervalsCategoryOptions={intervalsCategoryOptions}
				intervalsOptions={intervalsOptions}
			/>
			{loadingErrorMessage && <ErrorMessage text={loadingErrorMessage}/>}
			{chartData && <StatisticsLineChart measurementUnit={object.data.measurementUnit} inputData={chartData}/>}
		</div>
	);
}
