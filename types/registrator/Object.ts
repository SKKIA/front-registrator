import {IRegistratorState} from "@/types/registrator/state";

export type IObject = {
	id: string;
	name: string;
	state: IRegistratorState;
	type: string;

	comment: string;
	address: string;
	memoryState: string;
	periodCollectDate: number; // seconds
	ratio: number;

	measurementUnit: string;
	graphUpdateFrequency: number; // seconds
	channelCount: number;
	intervalCount: number;
}

export const IObjectKeyToRussianLabel: { [key in keyof IObject]: string } = {
	id: "ID регистратора",
	name: "Название",
	state: "Состояние",
	type: "Тип оборудования",

	comment: "Комментарий",
	address: "Адрес",
	memoryState: "Состояние памяти",
	periodCollectDate: "Частота сбора данных, сек",
	ratio: "Коэффициент",

	measurementUnit: "Единицы измерения",
	graphUpdateFrequency: "Частота обновления графика",
	channelCount: "Количество каналов",
	intervalCount: "Количество интервалов",
};