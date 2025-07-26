import dynamic from "next/dynamic";
import React, {useEffect, useState} from "react";
import {postApi} from "@/api";
import SimpleLoader from "@/shared/ui/loader/Simple";
import {Typography} from "@/shared/ui/typography";
import Select from "@/shared/ui/input/Select";
import {ChartLite} from "@/app/statistics/[id]/page";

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

    const loadChart = async () => {
        const res = await postApi<ChartConfig>(
            `user_charts/chart-data`,
            undefined,
            {
                "deviceId": objectId,
                "chartTypeId": chart.id,
                "channel": settings.channel,
                "interval": settings.interval,
                "from": "2025-07-11T01:01:00.001Z",
                "to": "2025-07-11T23:00:00.000Z"
            }
        );
        if (res.status === "ok") {
            setChartConfig(res.data!)
        } else {
            console.log(`user_chart/${objectId}/${chart.id}: ` + res.message)
        }
    }

    useEffect(() => {
        loadChart();
    }, [objectId, chart.id, settings]);

    if (!chart) return null;
    if (!chartConfig) {
        return <SimpleLoader height={50} width={50}/>
    }

    if (chart.type === "LINEAR") {
        return (
            <section className="flex flex-col gap-2">
                <Typography size="h4" style={{padding: 10}}> {chart.name} </Typography>
                <div className="flex flex-col gap-1">
                    <Typography size="p" bold style={{paddingLeft: 10}}> Канал </Typography>
                    <Select
                        onChange={t => {
                            const newSettings = {...settings};
                            newSettings.channel = parseInt(t.value);
                            setSettings(newSettings)
                        }}
                        options={chart.settings.channel.map(t => ({label: `${t} канал`, value: t.toString()}))}/>
                </div>
                <div className="flex flex-col gap-1">
                    <Typography size="p" bold style={{paddingLeft: 10}}> Интервал </Typography>
                    <Select
                        onChange={t => {
                            const newSettings = {...settings};
                            newSettings.interval = parseInt(t.value);
                            setSettings(newSettings)
                        }}
                        options={Array.from({length: chart.settings.interval}, (_, i) => i + 1).map(t => ({
                            label: `${t} интервал`,
                            value: (t - 1).toString()
                        }))}/>
                </div>

                <StatisticsLineChart
                    measurementUnit={chartConfig.messageUnit[0]}
                    inputData={Object.entries(chartConfig.data).map(([key, value]) => ({
                        utsDate: new Date(key).getTime(), value: value
                    }))}
                />
            </section>
        )
    }
    return null
}