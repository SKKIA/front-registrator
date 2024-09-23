import {TextInput} from "../../shared/ui/input";
import {Meta, StoryObj} from "@storybook/react";

const meta = {
	title: "Example/Inputs/TextInput",
	component: TextInput
} satisfies Meta<typeof TextInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TextInputDefault: Story = {
	name: "Default",
	args: {}
};

export const TextInputStyledWithLabel: Story = {
	name: "Custom width",
	args: {style: {"width": "300px"}, labelText:"Текст для ввода текста"}
};
