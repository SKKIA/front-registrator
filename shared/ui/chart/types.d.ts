export type IColumn = {
	name: string;
	values: { [keys: string]: number };
}
type IColumnsConfig = { key: string, name?: string, color?: string }