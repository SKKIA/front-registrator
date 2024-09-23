'use client'

import {InlineNavigation} from "@/features/Navigation/Inline";

export default function Home() {

	return (
		<>
			<InlineNavigation links={[
				{title: "Данные", src: "statistics"},
				{title: "Профиль", src: "profile"},
				{title: "Профakasjkafsиль", src: "profile"},
				{title: "1", src: "asf"}]}
			/>
		</>
	)
}
