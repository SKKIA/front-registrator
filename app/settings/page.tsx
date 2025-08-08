'use client'
import {Typography} from "@/shared/ui/typography";
import {Cards} from "@/shared/ui/cards";
import useUserChartSettings from "@/api/settings/user";
import React, {useEffect} from "react";
import useAdminChartSettings from "@/api/settings/admin";
import {ChartSetting} from "@/types/ChartSettings/ChartSettings";

export default function SettingsPage() {
    return <main className={"flex flex-col px-10 md:px-[100px] pt-10 w-full h-full gap-10"}>
        <Typography size="h1">Настройки</Typography>
        <UserChartsSettings/>
        <AdminChartsSettings/>
    </main>
}

function UserChartsSettings() {

    const {isLoading, data, status, text} = useUserChartSettings()

    useEffect(() => {
        console.log(data)
    }, [data]);

    if (isLoading) {
        return <Typography size={"h1"}>Загрузка ...</Typography>;
    }

    if (status !== 200) {
        return (
            <Typography size={"h1"}>
                Что то погло не так в useUserChartSettings - {text}
            </Typography>
        );
    }

    return (
        <section className={"flex flex-col w-full h-full"}>
            <Typography size="h2">Настройки графиков</Typography>
            <Typography size={"p"}>
                Здесь вы можете переопределить настройки графиков только для себя.
                Если настройка не переопределена, используется значение по умолчанию.
            </Typography>

            <Cards variant={"Card"}>
                {data?.map(config => {
                    if (!config.active)
                        return null
                    return (
                        <Cards variant={"Card"}>
                            {config.id}
                        </Cards>
                    )
                })}
            </Cards>
        </section>
    )
}

function AdminChartsSettings() {

    const {isLoading, data, status, text} = useAdminChartSettings()

    useEffect(() => {
        console.log(data)
    }, [data]);

    if (isLoading) {
        return <Typography size={"h1"}>Загрузка ...</Typography>;
    }

    if (status !== 200) {
        return (
            <Typography size={"h1"}>
                Что то погло не так в useAdminChartSettings - {text}
            </Typography>
        );
    }

    return (
        <section className={"flex flex-col w-full h-full"}>
            <Typography size="h2">Настройки графиков (admin)</Typography>
            <Typography size={"p"}>
                Здесь вы можете переопределить настройки графиков для всех(значения по умолчанию).
            </Typography>

            <Cards variant={"Card"} style={{width: "100%"}}>
                {data?.map(config => {
                    if (!config.active)
                        return null
                    return (
                        <ConfigCard config={config} key={config.id}/>
                    )
                })}
            </Cards>
        </section>
    )
}

const ConfigCard = ({config}: { config: ChartSetting }) => {
    return <Cards variant={"Card"} style={{width: "100%"}}>
        <div className="flex flex-col w-full h-full">
            <div className="flex flex-row w-full justify-between">
                <span className="font-bold">Название:</span>
                <p>{config.chartName}</p>
            </div>
            <div className="flex flex-row w-full justify-between">
                <span className="font-semibold">Тип:</span>
                <p>{config.chartType}</p>
            </div>
            <div className="flex flex-row w-full justify-between">
                <span className="font-semibold">Ось X:</span>
                <p>{config.xaxisLabel}</p>
            </div>
            <div className="flex flex-row w-full justify-between">
                <span className="font-semibold">Ось Y:</span>
                <p>{config.yaxisLabel}</p>
            </div>
            <div className="flex flex-row w-full justify-between">
                <span className="font-semibold">Единица измерения:</span>
                <p>{config.measurementUnit}</p>
            </div>
        </div>
    </Cards>
}