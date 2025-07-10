import {IObjectSelectProps, ObjectSelect} from "@/features/ObjectSelect/ObjectSelect";
import {useState} from "react";
import {StatisticsLinkButton} from "@/features/ObjectSelect/StatisticsLinkButton";
import {NewChartLinkButton} from "@/features/ObjectSelect/NewChartLinkButton";

/**
 * The ObjectSelectWithStatisticsLink component combines the ObjectSelect component and link buttons to the statistics and new chart pages.
 * It allows users to select an object from a dropdown menu and provides buttons that redirect to the statistics page and new chart page for the selected object.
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
			className={"flex flex-wrap flex-col sm:flex-row justify-items-start sm:justify-items-center items-center"}>
			<ObjectSelect defaultObjectId={defaultObjectId} objects={objects} onSelect={o => {
				setSelectedObject(o);
				onSelect(o);
			}}/>
			<div className="flex flex-col space-y-2">
				<StatisticsLinkButton object={selectedObject}/>
				<NewChartLinkButton object={selectedObject}/>
			</div>
		</div>
	);
}
