import SelectInput, {ISelectOption} from "../../shared/ui/input/Select";
import {Meta, StoryObj} from "@storybook/react";

const meta = {
	title: "Example/Inputs/SelectInput",
	component: SelectInput
} satisfies Meta<typeof SelectInput>;

export default meta;

type Story = StoryObj<typeof meta>;

const selectOpinions = [
	{label: "Первый элемент", value: "first"},
	{label: "Второй элемент", value: "second"},
	{label: "Последний элемент", value: "last"}
] as ISelectOption[]

const selectOpinionsMany = [] as ISelectOption[];

for (let i = 0; i < 100; i++) {
	selectOpinionsMany.push({label: `${i} элемент`, value: i.toString()});
}

export const SelectInputDefault: Story = {
	name: "Default",
	args: {
		options: selectOpinions, onChange: (val: any) => {
			console.log(val)
		}
	}
};

export const SelectInputAutoSetOnSelectFalse: Story = {
	name: "autoSetOnSelectFalse",
	args: {
		options: selectOpinions, onChange: (val: any) => {
			console.log(val)
		},
		autoSetOnSelect: false,
	}
};

export const SelectOpinionsMany: Story = {
	name: "selectInputMuchData",
	args: {
		options: selectOpinionsMany, onChange: (val: any) => {
			console.log(val)
		},
		autoSetOnSelect: false,
	}
};