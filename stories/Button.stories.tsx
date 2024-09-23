import {CButton} from "../shared/ui/button/";
import {Meta, StoryObj} from "@storybook/react";

const meta = {
	title: "Example/Button",
	component: CButton,
	argTypes: {onClick: {action: 'clicked'}},
} satisfies Meta<typeof CButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ButtonDefault: Story = {
	name: "Main",
	args: {children: 'Кнопка'},
};

export const ButtonStyle: Story = {
	name: "Custom width",
	args: {children: 'Широкая кнопка', style: {"width": "300px"}}
};
