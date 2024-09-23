import {IRegistratorState} from "@/types/registrator/state";

export type IObject = {
	id: string;
	name: string;
	state: IRegistratorState;
	type: string;

	comment: string
	memoryResource: string;
	periodCollectDate: number; // seconds
	ratio: number;

	measurementUnit: string;
	graphUpdateFrequency: number; // seconds
}

export const IObjectKeyToRussianLabel: { [key in keyof IObject]: string } = {
	id: "ID регистратора",
	name: "Название",
	state: "Состояние",
	type: "Тип оборудования",

	comment: "Комментарий",
	memoryResource: "Состояние памяти",
	periodCollectDate: "Частота сбора данных, сек",
	ratio: "Коэффициент",

	measurementUnit: "Единицы измерения",
	graphUpdateFrequency: "Частота обновления графика",
};