import {CLink} from "../shared/ui/link/Link";
import {Meta, StoryObj} from "@storybook/react";

const meta = {
	title: "Example/CLink",
	component: CLink
} satisfies Meta<typeof CLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CLinkStory: Story = {
	name: "Default",
	args: {href:'/123', children: 'Ссылка'}
};
