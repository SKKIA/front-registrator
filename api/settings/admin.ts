import useApi from "@/api/useApi";
import {useEffect} from "react";
import {ChartSettings} from "@/types/ChartSettings/ChartSettings";

const fakeData: ChartSettings = [{
    chart: "chart 1",
    owner: "admin",
    settings: [
        {
            id: "23tdf",
            label: "Ось Y",
            type: "string",
            value: "Гц",
            editable: true
        },
        {
            id: "13dg1345",
            label: "Id не изменяемо",
            type: "string",
            value:"1234fg",
            editable: false
        }
    ]
}]


export default function useAdminChartSettings() {
    // const api = useApi<ChartSettings>(
    //     'statistics-settings/admin/configurations',
    //     'GET',
    //     'json',
    //     undefined,
    // );
    //
    // useEffect(() => {
    //     api.execute();
    //     return api.cancel
    // }, []);
    //
    // return api;

    return {
        status: 200,
        text: "",
        data: fakeData,
        cancel: () => "",
        isLoading: false,
        execute: () => Promise<void>,
    }
}