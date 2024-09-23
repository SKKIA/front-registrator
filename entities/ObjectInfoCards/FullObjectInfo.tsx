import {Cards} from "@/shared/ui/cards";
import {IRegistratorState, RegistratorStateToString} from "@/types/registrator/state";

type IFullObjectInfoCardProps = {
	name: string,
	id: string,
	state: IRegistratorState,
	ratio: number,
	memoryResource: string
}

export function FullObjectInfoCard(
	{
		name,
		id,
		state,
		ratio,
		memoryResource
	}: IFullObjectInfoCardProps) {

	return (
		<Cards variant={"InfoCard"} title={`Информация о ${name}`} params={[
			{name: "ID регистратора", value: id},
			{name: "Состояние", value: RegistratorStateToString(state)},
			{name: "Тип оборудования", value: id},
			{name: "Коэффициент", value: ratio.toString()},
			{name: "Ресурс памяти", value: memoryResource},
		]}/>
	);
}