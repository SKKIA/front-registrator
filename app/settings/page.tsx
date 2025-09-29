'use client'
import {Typography} from "@/shared/ui/typography";
import {Cards} from "@/shared/ui/cards";
import useUserChartSettings from "@/api/settings/user";
import React, {useEffect, useState} from "react";
import useAdminChartSettings from "@/api/settings/admin";
import {ChartSetting, ChartSettingsUnit} from "@/types/ChartSettings/ChartSettings";
import {TextInput} from "@/shared/ui/input";
import Image from 'next/image'
import {postApi} from "@/api";
import SelectInput from "@/shared/ui/input/Select";
import {userStore} from "@/stores";
import {AUTHORIZATION_SITE} from "@/config/links";
import {useRouter} from "next/navigation";
import SimpleLoader from "@/shared/ui/loader/Simple";

export default function SettingsPage() {
    const router = useRouter()

    useEffect(() => {
        if (!userStore.isLoading && (!userStore.isAuthenticated)) {
            router.replace(AUTHORIZATION_SITE);
        }
    }, [userStore.isLoading, userStore.isAuthenticated, userStore.isAdmin, router])

    if (userStore.isLoading) {
        return <SimpleLoader width={40} height={40}/>
    }

    if (!userStore.isAuthenticated) {
        return null
    }

    if (userStore.isAdmin) {
        return <main className={"flex flex-col px-10 md:px-[100px] pt-10 w-full h-full gap-10"}>
            <Typography size="h1">Настройки</Typography>
            <UserChartsSettings/>
            <AdminChartsSettings/>
        </main>
    }

    return <main className={"flex flex-col px-10 md:px-[100px] pt-10 w-full h-full gap-10"}>
        <UserChartsSettings/>
    </main>
}

function UserChartsSettings() {

    const {isLoading, data, status, text, execute} = useUserChartSettings()

    const update = async (config: ChartSetting) => {
        const configData = {
            chart: config.chart,
            settings: config.settings.filter(t => t.editable),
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
        <section className={"flex flex-col w-full h-full gap-4"}>
            <Typography size="h2">Настройки графиков</Typography>
            <Typography size={"p"}>
                Здесь вы можете переопределить настройки графиков только для себя.
                Если настройка не переопределена, используется значение по умолчанию.
            </Typography>

            {data?.map(config =>
                <ConfigCard config={config} key={config.chart} update={update}/>
            )}
        </section>
    )
}

function AdminChartsSettings() {

    const {isLoading, data, status, text, execute} = useAdminChartSettings()

    const update = async (config: ChartSetting) => {
        const configData = {
            chart: config.chart,
            settings: config.settings.filter(t => t.editable),
        };

        const res = await postApi('statistics-settings/admin/configurations', undefined, configData);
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
        <section className={"flex flex-col w-full h-full gap-4"}>
            <Typography size="h2">Настройки графиков (admin)</Typography>
            <Typography size={"p"}>
                Здесь вы можете переопределить настройки графиков для всех(значения по умолчанию).
            </Typography>

            {data?.map(config =>
                <ConfigCard config={config} key={config.chart} update={update}/>
            )}
        </section>
    )
}

const ConfigCard = ({config, update}: { config: ChartSetting, update: (config: ChartSetting) => void }) => {

    const [isEditMode, setEditMode] = useState(false);
    const [editingConfig, setEditingConfig] = useState<ChartSettingsUnit[]>(config.settings);

    const reset = () => {
        setEditMode(false);
        setEditingConfig(config.settings);
    }

    const save = () => {
        setEditMode(false);
        update({...config, settings: editingConfig});
    }

    return <Cards variant={"Card"} style={{width: 600}}>
        <div className="flex flex-col w-full h-full relative gap-3">
            <div className="absolute right-0 top-0 translate-x-10 -translate-y-1 flex flex-row gap-3">
                {isEditMode ? (
                    <>
                        <Image
                            className="cursor-pointer" src={"/icons/reset.svg"}
                            alt={"reset"} width={30} height={30}
                            onClick={reset}
                        />
                        <Image
                            className="cursor-pointer" src={"/icons/CheckSquare.svg"}
                            alt={"save"} width={30} height={30}
                            onClick={save}
                        /></>
                ) : (
                    <Image
                        className="cursor-pointer" src={"/icons/PencilSquare.svg"}
                        alt={"toEdit"} width={30} height={30}
                        onClick={() => setEditMode(true)}
                    />
                )}
            </div>
            <div className="flex flex-row w-full gap-3">
                <span className="font-bold">Изменить график:</span>
                <p>{config.chartDisplayName ?? config.chart}</p>
            </div>

            {config.settings.length > 0 && (
                config.settings.map((settingsUnit) => (
                    <SettingsUnitRow
                        isEdit={isEditMode} key={settingsUnit.id} settingsUnit={settingsUnit}
                        onEdit={unit => (setEditingConfig(prev =>
                            [
                                ...prev.filter(t => t.id !== settingsUnit.id),
                                unit
                            ]
                        ))}
                    />
                ))
            )}
        </div>

    </Cards>
}


const SettingsUnitRow = ({settingsUnit, isEdit, onEdit}: {
    settingsUnit: ChartSettingsUnit,
    isEdit: boolean,
    onEdit: (chartSetting: ChartSettingsUnit) => void
}) => {

    if (isEdit && settingsUnit.editable) {
        switch (settingsUnit.type) {
            case "number":
                return (
                    <TextInput
                        type={"number"} labelText={settingsUnit.label}
                        defaultValue={settingsUnit.value as unknown as number}
                        onChange={t => onEdit({...settingsUnit, value: parseFloat(t.target.value)})}
                    />
                )
            case "options":
                return (
                    <>
                        <label className="block mb-2 text-sm font-medium text-gray-900">
                            {settingsUnit.label}
                        </label>
                        <SelectInput
                            options={settingsUnit.possibleValues.map(t => ({value: t, label: t}))}
                            onChange={t => onEdit({...settingsUnit, value: t.value})}
                        />
                    </>
                )
            case "string":
            default:
                return (<TextInput
                    labelText={settingsUnit.label}
                    defaultValue={settingsUnit.value as unknown as string}
                    onChange={t => onEdit({...settingsUnit, value: t.target.value})}
                />)
        }
    } else {
        return <div className="flex flex-row w-full gap-3">
            <span className="font-semibold">{settingsUnit.label}</span>
            <p>{settingsUnit.value.toString()}</p>
        </div>
    }
}