import {IObjectSelectProps, ObjectSelect} from "@/features/ObjectSelect/ObjectSelect";
import {useState} from "react";
import {StatisticsLinkButton} from "@/features/ObjectSelect/StatisticsLinkButton";

/**
 * The ObjectSelectWithStatisticsLink component combines the ObjectSelect component and a link button to the statistics page.
 * It allows users to select an object from a dropdown menu and provides a button that redirects to the statistics page for the selected object.
 *
 * @param objects - An array of strings representing the IDs of registrator objects. Must contain at least one object.
 * @param onSelect - Callback function triggered when an object is selected from the dropdown. The selected object's ID is passed as a string.
 * @param [defaultObjectId] - Optional ID of the object to be pre-selected.
 *
 * @throws {Error} If the objects array is empty.
 */
export function ObjectSelectWithStatisticsLink({objects, onSelect, defaultObjectId}: IObjectSelectProps) {


	if (objects.length === 0) throw new Error("ObjectSelectWithStatisticsLink requires more than zero objects");

	const [selectedObject, setSelectedObject] = useState(objects[0])
	return (
		<div
			className={"gap-3 xl:gap-0 xl:w-[600px] flex flex-wrap flex-col sm:flex-row justify-items-start sm:justify-items-center items-center"}>
			<ObjectSelect defaultObjectId={defaultObjectId} objects={objects} onSelect={o => {
				setSelectedObject(o);
				onSelect(o);
			}}/>
			<StatisticsLinkButton object={selectedObject}/>
		</div>
	);
}