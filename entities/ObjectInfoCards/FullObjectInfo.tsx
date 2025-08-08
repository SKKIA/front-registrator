import {Cards} from "@/shared/ui/cards";
import {IRegistratorState, RegistratorStateToString} from "@/types/registrator/state";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";

type IObjectInfoCardObject = {
	name: string,
	id: string,
	state: IRegistratorState,
	ratio: number,
	type: string,
	memoryState: string
}

export function FullObjectInfoCard({object}: { object: IObjectInfoCardObject }) {

	return (
		<Cards variant={"InfoCard"} title={`${object.name}`} params={[
			{name: "ID регистратора", value: object.id},
			{name: "Состояние", value: RegistratorStateToString(object.state)},
			{name: "Тип оборудования", value: object.type},
			{name: "Коэффициент", value: object.ratio.toString()},
			{name: "Ресурс памяти", value: object.memoryState},
		]}>
			<Link href={"/settings"}><CButton className="w-max">&#9881; Настройки графиков </CButton></Link>
		</Cards>
	);
}