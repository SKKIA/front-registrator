import {Typography} from "@/shared/ui/typography";
import {IObject, IObjectKeyToRussianLabel} from "@/types/registrator/Object";
import {RegistratorStateToString} from "@/types/registrator/state";
import DataRowRead from "@/shared/ui/dataRow/DataRowRead";
import DataRowEdit from "@/shared/ui/dataRow/DataRowEdit";

const HeaderStyle = {marginTop: "8px"}

export function DeviceParameters({object, setObject}: {
	object: IObject,
	setObject: (object: IObject) => Promise<void>
}) {

	async function updateParameters(label: keyof IObject, value: any) {
		const newObject: any = {};
		Object.assign(newObject, object);
		newObject[label] = value;
		await setObject(newObject);
	}

	return (
		<div className="DeviceParameters flex flex-col gap-2">

			<Typography size={"h3"} style={HeaderStyle}>Основное</Typography>
			<DataRowRead
				label={IObjectKeyToRussianLabel.id}
				value={object.id}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.name}
				value={object.name}
				setNewValueCallback={v => updateParameters("name", v)}/>
			<DataRowRead
				label={IObjectKeyToRussianLabel.type}
				value={object.type}/>

			<Typography size={"h3"} style={HeaderStyle}>Состояние</Typography>
			<DataRowRead
				label={IObjectKeyToRussianLabel.state}
				value={RegistratorStateToString(object.state)}/>
			<DataRowRead
				label={IObjectKeyToRussianLabel.memoryState}
				value={object.memoryState}/>

			<Typography size={"h3"} style={HeaderStyle}>Дополнительное</Typography>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.comment}
				value={object.comment}
				setNewValueCallback={v => updateParameters("comment", v)}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.address}
				value={object.address}
				setNewValueCallback={v => updateParameters("address", v)}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.periodCollectDate}
				value={object.periodCollectDate.toString()}
				setNewValueCallback={v => updateParameters("periodCollectDate", parseInt(v))}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.ratio}
				value={object.ratio.toString()}
				setNewValueCallback={v => updateParameters("ratio", parseInt(v))}/>

			<Typography size={"h3"} style={HeaderStyle}>Настройка графика</Typography>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.measurementUnit}
				value={object.measurementUnit}
				setNewValueCallback={v => updateParameters("measurementUnit", v)}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.graphUpdateFrequency}
				value={object.graphUpdateFrequency.toString()}
				setNewValueCallback={v => updateParameters("graphUpdateFrequency", parseInt(v))}/>

			<Typography size={"h3"} style={HeaderStyle}>Аппаратные параметры</Typography>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.channelCount}
				value={object.channelCount.toString()}
				setNewValueCallback={v => updateParameters("channelCount", parseInt(v))}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.intervalCount}
				value={object.intervalCount.toString()}
				setNewValueCallback={v => updateParameters("intervalCount", parseInt(v))}/>
		</div>
	)
}