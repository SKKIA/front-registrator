import dynamic from "next/dynamic";
import React, {useEffect, useState} from "react";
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

type ChartConfig = {
    messageUnit: string[];
    data: { [key: string]: number };
}

export const Chart = ({chart, objectId}: { chart: ChartLite, objectId: string }) => {

    const [chartConfig, setChartConfig] = useState<ChartConfig>();
    const [settings, setSettings] = useState<{ [key: string]: number }>({
        channel: chart.settings.channel[0],
        interval: 0,
    });
    const [dateInterval, setDateInterval] = useState<[Date | undefined, Date | undefined]>([
        convertRelativeDateToMoment("one_day_ago").toDate(),
        convertRelativeDateToMoment("now").toDate()
    ])
    const [errorText, setErrorText] = useState<string>();

    const loadChart = async () => {
        if (!dateInterval || !dateInterval[0] || !dateInterval[1]) {
            setErrorText("Invalid date interval");
            return;
        }
        const res = await postApi<ChartConfig>(
            `user_charts/chart-data`,
            undefined,
            {
                "deviceId": objectId,
                "chartTypeId": chart.id,
                "channel": settings.channel,
                "interval": settings.interval,
                "from": dateInterval[0].toISOString(),
                "to": dateInterval[1]!.toISOString()
            }
        );
        if (res.status === "ok") {
            setChartConfig(res.data!)
        } else {
            console.error(`user_chart/${objectId}/${chart.id}: ` + res.message)
        }
    }

    useEffect(() => {
        loadChart();
    }, [objectId, chart.id, settings, dateInterval[0], dateInterval[1]]);

    if (!chart) return null;

    if (!chartConfig) {
        return (
            <div className="flex flex-col items-center justify-center h-64">
                <SimpleLoader height={50} width={50}/>
                <Typography size="h4" className="mt-4 text-gray-600">{chart.name}</Typography>
            </div>
        );
    }

    if (chart.type === "LINEAR") {
        return (
            <section className="flex flex-col gap-2">
                <Typography className="text-2xl font-semibold text-gray-800">
                    {chart.name}
                </Typography>
                {/* Управляющие элементы */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <Typography size="p" className="font-medium text-gray-700">Канал</Typography>
                        <Select
                            onChange={t => {
                                const newSettings = {...settings};
                                newSettings.channel = parseInt(t.value);
                                setSettings(newSettings);
                            }}
                            options={chart.settings.channel.map(t => ({
                                label: `Канал ${t}`,
                                value: t.toString()
                            }))}
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-2">
                        <Typography size="p" className="font-medium text-gray-700">Интервал</Typography>
                        <Select
                            onChange={t => {
                                const newSettings = {...settings};
                                newSettings.interval = parseInt(t.value);
                                setSettings(newSettings);
                            }}
                            options={Array.from({length: chart.settings.interval}, (_, i) => i + 1).map(t => ({
                                label: `Интервал ${t}`,
                                value: (t - 1).toString()
                            }))}
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-2">
                        <Typography size="p" className="font-medium text-gray-700">Диапазон дат</Typography>
                        <DataRange
                            setRange={setDateInterval}
                            defaultValue={[new Date(), new Date()]}
                        />
                    </div>
                </div>

                {errorText && <ErrorMessage text={errorText}/>}

                <StatisticsLineChart
                    measurementUnit={chartConfig.messageUnit[0]}
                    inputData={Object.entries(chartConfig.data).map(([key, value]) => ({
                        utsDate: new Date(key).getTime(), value: value
                    }))}
                />
            </section>
        )
    } else if (chart.type === "BAR") {
        return (
            <section className="flex flex-col gap-2">
                <Typography className="text-2xl font-semibold text-gray-800">
                    {chart.name}
                </Typography>
                {/* Управляющие элементы */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <Typography size="p" className="font-medium text-gray-700">Канал</Typography>
                        <Select
                            onChange={t => {
                                const newSettings = {...settings};
                                newSettings.channel = parseInt(t.value);
                                setSettings(newSettings);
                            }}
                            options={chart.settings.channel.map(t => ({
                                label: `Канал ${t}`,
                                value: t.toString()
                            }))}
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-2">
                        <Typography size="p" className="font-medium text-gray-700">Интервал</Typography>
                        <Select
                            onChange={t => {
                                const newSettings = {...settings};
                                newSettings.interval = parseInt(t.value);
                                setSettings(newSettings);
                            }}
                            options={Array.from({length: chart.settings.interval}, (_, i) => i + 1).map(t => ({
                                label: `Интервал ${t}`,
                                value: (t - 1).toString()
                            }))}
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-2">
                        <Typography size="p" className="font-medium text-gray-700">Диапазон дат</Typography>
                        <DataRange
                            setRange={setDateInterval}
                            defaultValue={[new Date(), new Date()]}
                        />
                    </div>
                </div>

                {errorText && <ErrorMessage text={errorText}/>}

                <NowBar
                    measurementUnit={chartConfig.messageUnit[0]}
                    data={Object.entries(chartConfig.data).map(t => t[1])}
                    columnLabels={Object.entries(chartConfig.data).map(t => t[0])}
                />
            </section>
        )
    }
    return null
}