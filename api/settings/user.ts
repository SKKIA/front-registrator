import useApi from "@/api/useApi";
import {useEffect} from "react";
import {ChartSettings} from "@/types/ChartSettings/ChartSettings";

const fakeData: ChartSettings = [{
    chart: "chart 1",
    owner: "admin",
    settings: [
        {
            id: "b890109",
            label: "Ось X",
            type: "number",
            value: 123,
            editable: true
        },
        {
            id: "asdf1234",
            label: "Выбор",
            type: "options",
            value: "1 вариант",
            editable: true,
            possibleValues: ["1 вариант", "2 вариант", "3 вариант"]
        }
    ]
}]

export default function useUserChartSettings() {
    // const api = useApi<ChartSettings>(
    //     'statistics-settings/user/configurations',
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

export function resetToDefault() {
    //reset to admin settings
}