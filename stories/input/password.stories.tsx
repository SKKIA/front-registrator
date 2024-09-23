import {PasswordInput} from "../../shared/ui/input";
import {Meta, StoryObj} from "@storybook/react";

const meta = {
	title: "Example/Inputs/PasswordInput",
	component: PasswordInput
} satisfies Meta<typeof PasswordInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const PasswordInputDefault: Story = {
	name: "Default",
	args: {}
};

export const PasswordInputStyledWithLabel: Story = {
	name: "Custom width",
	args: {style: {"width": "300px"}, labelText:"Текст для ввода пароля"}
};
