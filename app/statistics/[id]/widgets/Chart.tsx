import dynamic from "next/dynamic";
import React, {useCallback, useEffect, useMemo, useRef, useState} from "react";
import {postApi} from "@/api";
import SimpleLoader from "@/shared/ui/loader/Simple";
import {Typography} from "@/shared/ui/typography";
import Select from "@/shared/ui/input/Select";
import {ChartLite} from "@/app/statistics/[id]/page";
import {DataRange} from "@/shared/ui/input";
import {convertRelativeDateToMoment} from "@/types/RelativeDate/RelativeDate";
import ErrorMessage from "@/shared/message/error";
import {NowBar} from "@/entities/Chart";

const StatisticsLineChart = dynamic(() => import("@/entities/Chart/StatisticsLine"), {
	loading: () => <p>Loading...</p>,
	ssr: false,
});

type Resolution = "auto" | "low" | "medium" | "high";

const RESOLUTION_OPTIONS: { label: string; value: Resolution }[] = [
	{label: "Авто", value: "auto"},
	{label: "Низкая детализация", value: "low"},
	{label: "Средняя детализация", value: "medium"},
	{label: "Высокая детализация", value: "high"},
];

type ChartMeta = {
	originalPoints?: number;
	returnedPoints?: number;
	maxPoints?: number;
	downsampled?: boolean;
};

type ChartConfig = {
	messageUnit?: string[];
	data?: Record<string, number>;
	meta?: ChartMeta;
};

type ChartEntry = {
	date: string;
	value: number;
};

const RESOLUTION_PRESETS: Record<Exclude<Resolution, "auto">, number> = {
	low: 600,
	medium: 1500,
	high: 3000,
};

export const Chart = ({chart, objectId}: { chart: ChartLite; objectId: string }) => {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const requestIdRef = useRef(0);

	const [chartConfig, setChartConfig] = useState<ChartConfig>();
	const [isLoading, setIsLoading] = useState(false);
	const [errorText, setErrorText] = useState<string>();
	const [containerWidth, setContainerWidth] = useState<number>(0);

	const [selectedChannel, setSelectedChannel] = useState<number>(() => chart.settings.channel[0] ?? 1);
	const [selectedInterval, setSelectedInterval] = useState<number>(0);
	const [resolution, setResolution] = useState<Resolution>("auto");
	const [dateInterval, setDateInterval] = useState<[Date | undefined, Date | undefined]>(() => [
		convertRelativeDateToMoment("one_day_ago").toDate(),
		convertRelativeDateToMoment("now").toDate(),
	]);

	useEffect(() => {
		setSelectedChannel(chart.settings.channel[0] ?? 1);
		setSelectedInterval(0);
	}, [chart.id, chart.settings.channel]);

	useEffect(() => {
		const element = containerRef.current;
		if (!element || typeof ResizeObserver === "undefined") {
			return;
		}

		const observer = new ResizeObserver((entries) => {
			const entry = entries[0];
			if (entry) {
				setContainerWidth(entry.contentRect.width);
			}
		});

		observer.observe(element);
		return () => observer.disconnect();
	}, [chart.id]);

	const resolvedMaxPoints = useMemo(() => {
		const clampPoints = (value: number) => Math.max(400, Math.min(4000, Math.round(value)));

		if (resolution === "auto") {
			const fallbackWidth = typeof window !== "undefined" ? Math.max(window.innerWidth * 0.6, 600) : 1200;
			const width = containerWidth > 0 ? containerWidth : fallbackWidth;
			return clampPoints(width * 1.2);
		}

		return clampPoints(RESOLUTION_PRESETS[resolution]);
	}, [containerWidth, resolution]);

	const channelOptionsBase = chart.settings.channel.map((value) => ({
		label: `Канал ${value}`,
		value: value.toString(),
	}));

	const intervalCount = Math.max(chart.settings.interval ?? 1, 1);
	const intervalOptionsBase = Array.from({length: intervalCount}, (_, index) => ({
		label: `Интервал ${index + 1}`,
		value: index.toString(),
	}));

	const channelOptions = channelOptionsBase.length > 0 ? channelOptionsBase : [{label: "Канал 1", value: "1"}];
	const intervalOptions = intervalOptionsBase.length > 0 ? intervalOptionsBase : [{label: "Интервал 1", value: "0"}];

	const selectedChannelOption = channelOptions.find((option) => Number(option.value) === selectedChannel) ?? channelOptions[0];
	const selectedIntervalOption = intervalOptions.find((option) => Number(option.value) === selectedInterval) ?? intervalOptions[0];
	const resolutionOption = RESOLUTION_OPTIONS.find((option) => option.value === resolution) ?? RESOLUTION_OPTIONS[0];

	const fromIso = dateInterval[0]?.toISOString();
	const toIso = dateInterval[1]?.toISOString();

	const loadChart = useCallback(async () => {
		if (!fromIso || !toIso) {
			setErrorText("Неверно задан диапазон дат");
			return;
		}

		const nextRequestId = requestIdRef.current + 1;
		requestIdRef.current = nextRequestId;

		setIsLoading(true);
		setErrorText(undefined);

		const res = await postApi<ChartConfig>(
			"user_charts/chart-data",
			undefined,
			{
				deviceId: objectId,
				chartTypeId: chart.id,
				channel: selectedChannel,
				interval: selectedInterval,
				from: fromIso,
				to: toIso,
				maxPoints: resolvedMaxPoints,
			},
		);

		if (requestIdRef.current !== nextRequestId) {
			return;
		}

		if (res.status === "ok" && res.data) {
			setChartConfig({
				data: res.data.data ?? {},
				messageUnit: Array.isArray(res.data.messageUnit) ? res.data.messageUnit : [],
				meta: res.data.meta,
			});
		} else {
			setErrorText(res.message ?? "Не удалось загрузить данные для графика");
		}

		setIsLoading(false);
	}, [chart.id, fromIso, objectId, resolvedMaxPoints, selectedChannel, selectedInterval, toIso]);

	useEffect(() => {
		if (!fromIso || !toIso) {
			return;
		}

		loadChart();
		return () => {
			requestIdRef.current += 1;
		};
	}, [fromIso, toIso, loadChart]);

	const sortedEntries = useMemo<ChartEntry[]>(() => {
		if (!chartConfig?.data) {
			return [];
		}

		return Object.entries(chartConfig.data)
			.map(([date, value]) => ({date, value}))
			.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
	}, [chartConfig?.data]);

	const lineChartData = useMemo(() => {
		return sortedEntries
			.map(({date, value}) => {
				const timestamp = new Date(date).getTime();
				return {
					utsDate: timestamp,
					value: value,
				};
			})
			.filter((point) => !Number.isNaN(point.utsDate));
	}, [sortedEntries]);

	const barValues = useMemo(() => sortedEntries.map((entry) => entry.value), [sortedEntries]);
	const columnLabels = useMemo(() => sortedEntries.map((entry) => entry.date), [sortedEntries]);

	const measurementUnit = chartConfig?.messageUnit?.[0];
	const meta = chartConfig?.meta;
	const intervalSelectDisabled = intervalOptions.length <= 1;

	if (!chart) {
		return null;
	}

	if (!chartConfig) {
		return (
			<div className="flex h-64 flex-col items-center justify-center gap-3">
				{isLoading && <SimpleLoader height={48} width={48}/>}
				<Typography size="h4" className="text-center text-gray-600">
					{chart.name}
				</Typography>
				{errorText && <ErrorMessage text={errorText}/>}
			</div>
		);
	}

	if (chart.type === "LINEAR") {
		return (
			<section ref={containerRef} className="relative flex flex-col gap-4">
				<div className="flex flex-col gap-1">
					<Typography className="text-2xl font-semibold text-gray-800">
						{chart.name}
					</Typography>
					{meta && (
						<Typography size="p" className="text-xs text-gray-500">
							{meta.downsampled
								? `Показаны ${meta.returnedPoints ?? "-"} из ${meta.originalPoints ?? "-"} точек (лимит ${meta.maxPoints ?? resolvedMaxPoints})`
								: `Всего точек: ${meta.returnedPoints ?? meta.originalPoints ?? 0}`}
						</Typography>
					)}
				</div>

				<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
					<div className="space-y-2">
						<Typography size="p" className="font-medium text-gray-700">Канал</Typography>
						<Select
							options={channelOptions}
							initValue={selectedChannelOption}
							onChange={(option) => setSelectedChannel(parseInt(option.value, 10))}
							className="w-full"
						/>
					</div>

					<div className="space-y-2">
						<Typography size="p" className="font-medium text-gray-700">Интервал</Typography>
						<Select
							options={intervalOptions}
							initValue={selectedIntervalOption}
							onChange={(option) => setSelectedInterval(parseInt(option.value, 10))}
							className={`w-full ${intervalSelectDisabled ? "pointer-events-none opacity-60" : ""}`}
						/>
					</div>

					<div className="space-y-2">
						<Typography size="p" className="font-medium text-gray-700">Диапазон дат</Typography>
						<DataRange
							setRange={setDateInterval}
							defaultValue={[dateInterval[0], dateInterval[1]]}
						/>
					</div>

					<div className="space-y-2">
						<Typography size="p" className="font-medium text-gray-700">Количество точек</Typography>
						<Select
							options={RESOLUTION_OPTIONS}
							initValue={resolutionOption}
							onChange={(option) => setResolution(option.value as Resolution)}
							className="w-full"
						/>
					</div>
				</div>

				{errorText && <ErrorMessage text={errorText}/>}

				<div className="relative">
					{isLoading && (
						<div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white/60">
							<SimpleLoader height={36} width={36}/>
						</div>
					)}
					<StatisticsLineChart
						measurementUnit={measurementUnit}
						inputData={lineChartData}
					/>
				</div>
			</section>
		);
	}

	if (chart.type === "BAR") {
		return (
			<section ref={containerRef} className="relative flex flex-col gap-4">
				<div className="flex flex-col gap-1">
					<Typography className="text-2xl font-semibold text-gray-800">
						{chart.name}
					</Typography>
					{meta && (
						<Typography size="p" className="text-xs text-gray-500">
							{`Всего интервалов: ${meta.returnedPoints ?? meta.originalPoints ?? barValues.length}`}
						</Typography>
					)}
				</div>

				<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
					<div className="space-y-2">
						<Typography size="p" className="font-medium text-gray-700">Канал</Typography>
						<Select
							options={channelOptions}
							initValue={selectedChannelOption}
							onChange={(option) => setSelectedChannel(parseInt(option.value, 10))}
							className="w-full"
						/>
					</div>

					<div className="space-y-2">
						<Typography size="p" className="font-medium text-gray-700">Интервал</Typography>
						<Select
							options={intervalOptions}
							initValue={selectedIntervalOption}
							onChange={(option) => setSelectedInterval(parseInt(option.value, 10))}
							className={`w-full ${intervalSelectDisabled ? "pointer-events-none opacity-60" : ""}`}
						/>
					</div>

					<div className="space-y-2">
						<Typography size="p" className="font-medium text-gray-700">Диапазон дат</Typography>
						<DataRange
							setRange={setDateInterval}
							defaultValue={[dateInterval[0], dateInterval[1]]}
						/>
					</div>
				</div>

				{errorText && <ErrorMessage text={errorText}/>}

				<div className="relative">
					{isLoading && (
						<div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white/60">
							<SimpleLoader height={36} width={36}/>
						</div>
					)}
					<NowBar
						measurementUnit={measurementUnit ?? ""}
						data={barValues}
						columnLabels={columnLabels}
					/>
				</div>
			</section>
		);
	}

	return null;
};
