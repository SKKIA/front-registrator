import {Cards} from "../shared/ui/cards";
import {Meta, StoryObj} from "@storybook/react";

const meta = {
	title: "Example/Cards",
	component: Cards
} satisfies Meta<typeof Cards>;

export default meta;

type Story = StoryObj<typeof meta>;

export const InfoCardStory: Story = {
	name: "InfoCard",
	args: {
		variant: 'InfoCard', title: "Информация о ${name}",
		params: [
			{name: '1 имя', value: '1 значение'},
			{name: '2 имя', value: '2 значение'},
			{name: '3 имя длинное', value: '3 значение подлиннее'},
		]
	}
};

export const CardStory: Story = {
	name: "Card",
	args: {
		variant: 'Card',
		children: <p>Красивый блок с текстом</p>
	}
};

export const SimpleInfoCardStory: Story = {
	name: "SimpleInfoCardStory",
	args: {
		variant: 'SimpleInfoCard',
		params: [
			{name: '1 имя', value: '1 значение'},
			{name: '2 имя', value: '2 значение'},
			{name: '3 имя длинное', value: '3 значение подлиннее'},
		]
	}
};
