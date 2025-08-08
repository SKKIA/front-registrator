'use client'
import {Typography} from "@/shared/ui/typography";
import {Cards} from "@/shared/ui/cards";
import useUserChartSettings from "@/api/settings/user";
import React, {useEffect, useState} from "react";
import useAdminChartSettings from "@/api/settings/admin";
import {ChartSetting} from "@/types/ChartSettings/ChartSettings";
import {TextInput} from "@/shared/ui/input";
import Image from 'next/image'
import {postApi, putApi} from "@/api";

export default function SettingsPage() {
    return <main className={"flex flex-col px-10 md:px-[100px] pt-10 w-full h-full gap-10"}>
        <Typography size="h1">Настройки</Typography>
        <UserChartsSettings/>
        <AdminChartsSettings/>
    </main>
}

function UserChartsSettings() {

    const {isLoading, data, status, text, execute} = useUserChartSettings()

    const update = async (config: ChartSetting) => {
        const configData = {
            chartType: config.valDeviceType,
            deviceId: null, // Global user setting
            configurationJson: JSON.stringify({
                chartName: config.chartName,
                chartType: config.chartType,
                xAxisLabel: config.xaxisLabel,
                yAxisLabel: config.yaxisLabel,
                measurementUnit: config.measurementUnit
            })
        };

        const res = await postApi('statistics-settings/user/configurations', undefined, configData);
        await execute();
    }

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
                        <ConfigCard config={config} key={config.id} update={update}/>
                    )
                })}
            </Cards>
        </section>
    )
}

function AdminChartsSettings() {

    const {isLoading, data, status, text, execute} = useAdminChartSettings()

    const update = async (config: ChartSetting) => {
        const res = await putApi(
            `statistics-settings/admin/configurations/${config.valDeviceType}`,
            undefined,
            {
                chartName: config.chartName,
                chartType: config.chartType,
                xAxisLabel: config.xaxisLabel,
                yAxisLabel: config.yaxisLabel,
                measurementUnit: config.measurementUnit
            }
        );
        await execute();
    }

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
                        <ConfigCard config={config} key={config.id} update={update}/>
                    )
                })}
            </Cards>
        </section>
    )
}

const ConfigCard = ({config, update}: { config: ChartSetting, update: (config: ChartSetting) => void }) => {

    const [isEditMode, setEditMode] = useState(false);
    const [editingConfig, setEditingConfig] = useState<ChartSetting>(config);

    const reset = () => {
        setEditMode(false);
        setEditingConfig(config);
    }

    const save = () => {
        setEditMode(false);
        update(editingConfig)
    }

    if (isEditMode) {
        return <Cards variant={"Card"} style={{width: 600}}>
            <div className="flex flex-col w-full h-full relative gap-3">
                <div className="absolute right-0 top-0 translate-x-10 -translate-y-1 flex flex-row gap-3">
                    <Image
                        className="cursor-pointer" src={"/icons/reset.svg"}
                        alt={"reset"} width={30} height={30}
                        onClick={reset}
                    />
                    <Image
                        className="cursor-pointer" src={"/icons/CheckSquare.svg"}
                        alt={"save"} width={30} height={30}
                        onClick={save}
                    />
                </div>
                <div className="flex flex-row w-full gap-3">
                    <span className="font-bold">Ихменить график:</span>
                    <p>{config.chartName}</p>
                </div>
                <TextInput
                    labelText={"Новое название графика"}
                    value={editingConfig.chartName || ''}
                    onChange={(e) => setEditingConfig({
                        ...editingConfig,
                        chartName: e.target.value
                    })}
                />
                <TextInput
                    labelText={"Ось X"}
                    value={editingConfig.xaxisLabel || ''}
                    onChange={(e) => setEditingConfig({
                        ...editingConfig,
                        xaxisLabel: e.target.value
                    })}
                />
                <TextInput
                    labelText={"Ось Y"}
                    value={editingConfig.yaxisLabel || ''}
                    onChange={(e) => setEditingConfig({
                        ...editingConfig,
                        yaxisLabel: e.target.value
                    })}
                />
                <TextInput
                    labelText={"Единица измерения"}
                    value={editingConfig.measurementUnit || ''}
                    onChange={(e) => setEditingConfig({
                        ...editingConfig,
                        measurementUnit: e.target.value
                    })}
                />
            </div>

        </Cards>
    }

    return <Cards variant={"Card"} style={{width: 600}}>
        <div className="flex flex-col w-full h-full relative">
            <div className="absolute right-0 top-0 translate-x-10 -translate-y-1">
                <Image
                    className="cursor-pointer" src={"/icons/PencilSquare.svg"}
                    alt={"toEdit"} width={30} height={30}
                    onClick={() => setEditMode(true)}
                />
            </div>
            <div className="flex flex-row w-full gap-3">
                <span className="font-bold">Название:</span>
                <p>{config.chartName}</p>
            </div>
            <div className="flex flex-row w-full gap-3 mt-3">
                <span className="font-semibold">Тип:</span>
                <p>{config.chartType}</p>
            </div>
            <div className="flex flex-row w-full gap-3">
                <span className="font-semibold">Ось X:</span>
                <p>{config.xaxisLabel}</p>
            </div>
            <div className="flex flex-row w-full gap-3">
                <span className="font-semibold">Ось Y:</span>
                <p>{config.yaxisLabel}</p>
            </div>
            <div className="flex flex-row w-full gap-3">
                <span className="font-semibold">Единица измерения:</span>
                <p>{config.measurementUnit}</p>
            </div>
        </div>
    </Cards>
}