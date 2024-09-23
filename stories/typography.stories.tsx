import {Typography} from "../shared/ui/typography";
import {Meta, StoryObj} from "@storybook/react";

const meta = {
	title: "Example/Typography",
	component: Typography
} satisfies Meta<typeof Typography>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultStory: Story = {
	name: "Default",
	args: {children:"Обычный текст"}
};

export const H1Story: Story = {
	name: "Заголовок",
	args: {children:"Заголовок (бла бла бла)", size:'h1'}
};
