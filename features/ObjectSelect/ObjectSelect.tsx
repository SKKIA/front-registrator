import SelectInput from "@/shared/ui/input/Select";
import {IIdsArray} from "@/types/registrator/idsArray";

export type IObjectSelectProps = {
	objects: IIdsArray,
	onSelect: (object: string) => void;
}

const getOptions = (objects: IIdsArray) => {
	return objects.map(o => {
		return {value: o, label: `Регистратор: ${o}`}
	})
}

/**
 * The ObjectSelect component renders a dropdown menu for selecting a registrator object.
 * It utilizes the SelectInput component and provides options based on the given objects array.
 *
 * @param objects - An array of strings representing the IDs of registrator objects.
 * @param onSelect - Callback function that is triggered when an option is selected.
 *                              The selected object's ID is passed as a string.
 * @constructor
 */
export function ObjectSelect({objects, onSelect}: IObjectSelectProps) {
	return (
		<SelectInput
			className={"max-w-[270px]"}
			autoSetOnSelect
			autoCloseInSelect
			options={getOptions(objects)}
			onChange={o => onSelect(o.value)}
		/>
	);
}