import {
	ISimpleObjectEditParams,
	ISimpleObjectEditProps,
	SimpleObjectEdit
} from "@/entities/ObjectInfoCards/SimpleObjectEdit";
import {useState} from "react";
import {SimpleObjectInfo} from "@/entities/ObjectInfoCards/SimpleObjectInfo";
import {CButton} from "@/shared/ui/button";
import {IObject} from "@/types/registrator/Object";

type ISimpleObjectCardProps = IObject & ISimpleObjectEditProps

export function SimpleObjectCard({setValue, ...other}: ISimpleObjectCardProps) {

	const [tempValues, setTempValues] = useState<ISimpleObjectEditParams>(other)

	const [isEditMode, setIsEditMode] = useState(false);
	if (!isEditMode) return (
		<div className="SimpleObjectCard w-full sm:w-max flex flex-col">
			{/*todo <SimpleObjectInfo {...other}/>*/}
			<CButton size="sm" className="w-[300px] mx-5" onClick={() => setIsEditMode(true)}>Изменить</CButton>
		</div>
	)
	else return (
		<div className="SimpleObjectCard w-full sm:w-max">
			<SimpleObjectEdit {...other} setValue={setTempValues}/>
			<CButton size="sm" className="w-[250px] ml-auto mr-3 sm:mr-0 mt-3"
							 onClick={() => {
								 setIsEditMode(false);
								 setValue(tempValues)
							 }}>Сохранить</CButton>
		</div>
	)
}