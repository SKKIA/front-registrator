import SelectInput from "@/shared/ui/input/Select";
import {IIdsArray} from "@/types/registrator/idsArray";

/**
 * Represents the properties for the ObjectSelect component.
 *
 * @property {IIdsArray} objects - An array of object IDs available for selection.
 * @property {(object: string) => void} onSelect - Callback function triggered when an object is selected.
 * @property {string} [defaultObjectId] - Optional ID of the object to be selected by default.
 */
export type IObjectSelectProps = {
	objects: IIdsArray,
	onSelect: (object: string) => void;
	defaultObjectId?: string;
}

const getOption = (object: string) =>
	({value: object, label: `Регистратор: ${object}`});

const getOptions = (objects: IIdsArray) =>
	objects.map(o => getOption(o));

/**
 * The ObjectSelect component renders a dropdown menu for selecting a registrator object.
 * It utilizes the SelectInput component and provides options based on the given objects array.
 *
 * @param objects - An array of strings representing the IDs of registrator objects.
 * @param onSelect - Callback function that is triggered when an option is selected.
 *                              The selected object's ID is passed as a string.
 * @param [defaultObjectId] - Optional ID of the object to be pre-selected.
 */
export function ObjectSelect({objects, onSelect, defaultObjectId}: IObjectSelectProps) {

	return (
		<SelectInput
			className={"max-w-[300px] m-1"}
			initValue={defaultObjectId ? getOption(defaultObjectId) : undefined}
			autoSetOnSelect
			autoCloseInSelect
			options={getOptions(objects)}
			onChange={o => onSelect(o.value)}
		/>
	);
}