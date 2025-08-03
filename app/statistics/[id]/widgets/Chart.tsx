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
            <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
                <div className="flex flex-col items-center justify-center h-64">
                    <SimpleLoader height={50} width={50}/>
                    <Typography size="h4" className="mt-4 text-gray-600">{chart.name}</Typography>
                </div>
            </div>
        );
    }

    // Common controls component
    const renderControls = () => (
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
    );

    // Render chart based on type
    const renderChart = () => {
        switch (chart.type) {
            case "LINEAR":
                return (
                    <StatisticsLineChart
                        measurementUnit={chartConfig.messageUnit[0]}
                        inputData={Object.entries(chartConfig.data).map(([key, value]) => ({
                            utsDate: new Date(key).getTime(), value: value
                        }))}
                    />
                );
            
            case "BAR":
                return (
                    <NowBar
                        data={Object.values(chartConfig.data)}
                        measurementUnit={chartConfig.messageUnit[0]}
                        columnLabels={Object.keys(chartConfig.data).map(key => 
                            new Date(key).toLocaleDateString()
                        )}
                    />
                );
            
            case "PIE":
                // For PIE charts, we'll use a simple text representation for now
                // In a real implementation, you'd want to add a proper PieChart component
                return (
                    <div className="w-full h-[450px] flex flex-col items-center justify-center bg-gray-50 rounded-lg">
                        <Typography size="h3" className="mb-4">Круговая диаграмма</Typography>
                        <div className="space-y-2">
                            {Object.entries(chartConfig.data).map(([key, value]) => (
                                <div key={key} className="flex justify-between items-center min-w-[300px]">
                                    <span>{new Date(key).toLocaleDateString()}</span>
                                    <span className="font-semibold">{value} {chartConfig.messageUnit[0]}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            
            case "AREA":
                // For AREA charts, we'll reuse the line chart for now
                // In a real implementation, you'd want to add a proper AreaChart component
                return (
                    <div className="relative">
                        <div className="absolute top-2 right-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                            Диаграмма с областями
                        </div>
                        <StatisticsLineChart
                            measurementUnit={chartConfig.messageUnit[0]}
                            inputData={Object.entries(chartConfig.data).map(([key, value]) => ({
                                utsDate: new Date(key).getTime(), value: value
                            }))}
                        />
                    </div>
                );
            
            case "SCATTER":
                // For SCATTER charts, we'll reuse the line chart for now
                // In a real implementation, you'd want to add a proper ScatterChart component
                return (
                    <div className="relative">
                        <div className="absolute top-2 right-2 bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                            Точечная диаграмма
                        </div>
                        <StatisticsLineChart
                            measurementUnit={chartConfig.messageUnit[0]}
                            inputData={Object.entries(chartConfig.data).map(([key, value]) => ({
                                utsDate: new Date(key).getTime(), value: value
                            }))}
                        />
                    </div>
                );
            
            default:
                return (
                    <div className="w-full h-[450px] flex items-center justify-center bg-gray-50 rounded-lg">
                        <Typography size="h3" className="text-gray-500">
                            Неподдерживаемый тип графика: {chart.type}
                        </Typography>
                    </div>
                );
        }
    };

    return (
        <section className="flex flex-col gap-2">
            <Typography className="text-2xl font-semibold text-gray-800">
                {chart.name}
            </Typography>
            
            {/* Управляющие элементы */}
            {renderControls()}
            
            {errorText && <ErrorMessage text={errorText}/>}
            
            {/* Отображение графика */}
            {renderChart()}
        </section>
    )
}