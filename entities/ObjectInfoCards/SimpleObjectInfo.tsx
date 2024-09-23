import {Cards} from "@/shared/ui/cards";
import {IObject} from "@/types/registrator/Object";
import {RegistratorStateToString} from "@/types/registrator/state";

export function SimpleObjectInfo(
	{name, id, type, state, periodCollectDate, ratio, memoryResource, measurementUnit}
		: IObject) {
	return (
		<Cards variant="InfoCard" title={"asdf"} params={[
			{name: "Название", value: name},
			{name: "Состояние", value: RegistratorStateToString(state)},
			{name: "ID регистратора", value: id},
			{name: "Тип оборудования", value: type},
			{name: "Периодичность сбора данных, сек", value: periodCollectDate.toString()},
			{name: "Коэффициент", value: ratio.toString()},
			{name: "Ресурс памяти", value: memoryResource},
			{name: "Единицы измерения", value: measurementUnit},
		]}/>
	);
}