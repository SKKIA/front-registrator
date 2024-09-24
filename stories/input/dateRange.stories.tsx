import {Meta, StoryObj} from "@storybook/react";
import {DataRange} from "../../shared/ui/input";

const meta = {
	title: "Example/Inputs/DateRange",
	component: DataRange
} satisfies Meta<typeof DataRange>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Story: Story = {
	name: "Default",
	args: {setRange: e => console.log(e), defaultValue: [undefined, undefined]}
};
