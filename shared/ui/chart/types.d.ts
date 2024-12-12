export type IColumn = {
	name: string;
	values: { [keys: string]: number };
}

export type ILineDataItem = {
	utsDate: number;
	value: number;
}

type IColumnsConfig = { key: string, name?: string, color?: string }