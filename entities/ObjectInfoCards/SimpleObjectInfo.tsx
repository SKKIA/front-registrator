import {Cards} from "@/shared/ui/cards";
import {IObject} from "@/types/registrator/Object";
import {RegistratorStateToString} from "@/types/registrator/state";

export function SimpleObjectInfo({object}: { object: IObject }) {
	return (
		<Cards variant="InfoCard" title={"asdf"} params={[
			{name: "Название", value: object.name},
			{name: "Состояние", value: RegistratorStateToString(object.state)},
			{name: "ID регистратора", value: object.id},
			{name: "Тип оборудования", value: object.type},
			{name: "Периодичность сбора данных, сек", value: object.periodCollectDate.toString()},
			{name: "Коэффициент", value: object.ratio.toString()},
			{name: "Ресурс памяти", value: object.memoryResource},
			{name: "Единицы измерения", value: object.measurementUnit},
		]}/>
	);
}