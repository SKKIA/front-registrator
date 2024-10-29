import {Cards} from "@/shared/ui/cards";
import {IRegistratorState, RegistratorStateToString} from "@/types/registrator/state";

type IObjectInfoCardObject = {
	name: string,
	id: string,
	state: IRegistratorState,
	ratio: number,
	type: string,
	memoryResource: string
}

export function FullObjectInfoCard({object}: { object: IObjectInfoCardObject }) {

	return (
		<Cards variant={"InfoCard"} title={`Информация о ${object.name}`} params={[
			{name: "ID регистратора", value: object.id},
			{name: "Состояние", value: RegistratorStateToString(object.state)},
			{name: "Тип оборудования", value: object.type},
			{name: "Коэффициент", value: object.ratio.toString()},
			{name: "Ресурс памяти", value: object.memoryResource},
		]}/>
	);
}